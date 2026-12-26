/**
 * Rust Admin — backend entry.
 *
 * Transport: Rust WebRCON over WebSocket (persistent per-server connection,
 * live console/chat capture, validated commands with real responses).
 * Every mutation requires the per-server opt-in and one of
 * console.write / server.write / admin.write; reads require a matching read
 * (or write) permission. RCON secrets are write-only and never returned.
 */

import {
  buildBan,
  buildCvar,
  buildEnvTime,
  buildKick,
  buildMute,
  buildOxideGrant,
  buildOxideGroup,
  buildOxideLoad,
  buildOxideReload,
  buildOxideShow,
  buildOxideUnload,
  buildOxideUserGroup,
  buildProgressTime,
  buildRestart,
  buildSave,
  buildSay,
  buildUnban,
  buildWeather,
  buildWriteCfg,
  firstToken,
  normalizeBoolean,
  normalizeDays,
  normalizeOxideTarget,
  normalizePluginName,
  normalizeRestartSeconds,
  normalizeSteamId,
  validateCommand,
} from './commands.js';
import { parseOxidePluginsResponse, parseOxideShow, parseOxideVersion, parsePlayerList, parseServerInfo, parseBanList, isNotFound } from './parsers.js';
import { resolveRconTarget, sourceLabel } from './detect.js';
import { createRconManager, probeRcon } from './rcon.js';
import { createIdleTracker } from './idle.js';
import {
  GEO_NULL_TTL_MS,
  GEO_OK_TTL_MS,
  createGeoClient,
  extractIp,
  isPublicIp,
} from './geo.js';
import { BANLIST_TTL_MS, createBanListClient } from './banlist.js';
import {
  OXIDEMOD_CACHE_VERSION,
  OXIDEMOD_REFRESH_MS,
  buildUpdateEntry,
  createOxideClient,
  findMatchingResource,
  oxidePluginKey,
  resourcePageUrl,
} from './oxidemod.js';
import {
  MAX_AUDIT_PER_SERVER,
  actionsToCsv,
  applyActionFilters,
  distinctActors,
  overRetentionOldestFirst,
  paginateActions,
} from './audit.js';

const CFG_CACHE_TTL_MS = 10_000;
const MAX_OUTPUT_CHARS = 60_000;
const JSON_COMMANDS = new Set(['serverinfo', 'playerlist']);
const MAX_ACTION_HISTORY = 1000;
// Live console lines are collected per server and flushed to the panel
// WebSocket in batches: one broadcast per 300 ms instead of one per line.
const CONSOLE_BATCH_MS = 300;
const CONSOLE_BATCH_MAX = 200;
// Minimum effective idle timeout when auto-disconnect is enabled: the
// frontend polls every 15 s, so anything below a minute would flap.
const MIN_IDLE_SECONDS = 60;

// Module-level state (one plugin instance per process).
let liveCtx = null;
let manager = null;
let idleTracker = null;
let active = false;
const cfgCache = new Map();
/** serverId -> { lines: Array<{ts,line}>, timer: Timeout|null } */
const consoleBatches = new Map();
/** serverId -> job — queued or running oxidemod.com refresh jobs (one per server). */
const oxideJobs = new Map();

function getUserId(ctx, request) {
  try {
    return ctx.getUserId?.(request) ?? request?.user?.userId ?? request?.user?.id ?? null;
  } catch {
    return null;
  }
}

/** Best-effort realtime broadcast over the panel WebSocket gateway. */
function broadcast(ctx, event, data) {
  const target = ctx ?? liveCtx;
  if (!target) return;
  try {
    target.sendWebSocketMessage?.('*', {
      type: `plugin:rust-admin:${event}`,
      data: data ?? {},
    });
  } catch (err) {
    target.logger?.debug?.({ err: err?.message, event }, 'Rust Admin WS broadcast failed');
  }
}

/** Broadcast the generic changed envelope tabs subscribe to for refetch. */
function notifyChanged(ctx, serverId, kinds) {
  const list = (Array.isArray(kinds) ? kinds : [kinds]).filter(Boolean);
  if (!serverId || list.length === 0) return;
  broadcast(ctx, 'changed', { serverId, kinds: list, ts: new Date().toISOString() });
}

/**
 * Emit the manifest-typed backend event (for other plugins) and the matching
 * WebSocket broadcast, plus the generic changed envelope.
 */
function publish(ctx, serverId, typedEvent, wsEvent, data, changedKinds) {
  try {
    ctx.emitTyped?.(typedEvent, data);
  } catch (err) {
    ctx.logger?.debug?.({ err: err?.message, typedEvent }, 'Rust Admin typed emit failed');
  }
  broadcast(ctx, wsEvent, data);
  notifyChanged(ctx, serverId, changedKinds);
}

/** Read a bounded integer from the manifest config (`ctx.getConfig`). */
function configNumber(ctx, key, fallback, min, max) {
  try {
    const raw = ctx?.getConfig?.(key);
    if (raw === undefined || raw === null || raw === '') return fallback;
    const n = Number(raw);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.floor(n)));
  } catch {
    return fallback;
  }
}

/** Idle timeout in ms; 0 disables automatic disconnect. */
function idleTimeoutMs(ctx = liveCtx) {
  const sec = configNumber(ctx, 'idleDisconnectSeconds', 180, 0, 86400);
  return sec > 0 ? Math.max(MIN_IDLE_SECONDS, sec) * 1000 : 0;
}

/** Queue a live console line; it is broadcast in batches (see CONSOLE_BATCH_MS). */
function queueConsoleLine(ctx, serverId, ts, line) {
  let batch = consoleBatches.get(serverId);
  if (!batch) {
    batch = { lines: [], timer: null };
    consoleBatches.set(serverId, batch);
  }
  batch.lines.push({ ts, line });
  if (batch.lines.length >= CONSOLE_BATCH_MAX) {
    flushConsoleBatch(ctx, serverId);
    return;
  }
  if (!batch.timer) {
    batch.timer = setTimeout(() => flushConsoleBatch(ctx, serverId), CONSOLE_BATCH_MS);
    if (typeof batch.timer.unref === 'function') batch.timer.unref();
  }
}

/** Send all queued console lines of a server as one WebSocket broadcast. */
function flushConsoleBatch(ctx, serverId) {
  const batch = consoleBatches.get(serverId);
  if (!batch) return;
  if (batch.timer) {
    clearTimeout(batch.timer);
    batch.timer = null;
  }
  const lines = batch.lines;
  consoleBatches.delete(serverId);
  if (lines.length === 0) return;
  broadcast(ctx ?? liveCtx, 'console', { serverId, lines, ts: new Date().toISOString() });
}

/** Flush (or drop) every pending console batch (plugin disable/unload). */
function flushAllConsoleBatches(ctx, { drop = false } = {}) {
  for (const serverId of [...consoleBatches.keys()]) {
    const batch = consoleBatches.get(serverId);
    if (!batch) continue;
    if (batch.timer) clearTimeout(batch.timer);
    if (drop) consoleBatches.delete(serverId);
    else flushConsoleBatch(ctx ?? liveCtx, serverId);
  }
  if (drop) consoleBatches.clear();
}

/** Record that somebody is using the tab for this server (keeps the live socket alive). */
function noteActivity(serverId) {
  try {
    idleTracker?.touch(serverId);
  } catch {
    /* never break a request because of the tracker */
  }
}

// ── oxidemod.com plugin database & refresh job ─────────────────────────────
//
// The plugin lookup database is SHARED by all servers: one document per
// installed plugin (key = normalized name|normalized author) in the
// `rust_oxidemod_plugins` collection. `rust_oxidemod` keeps per-server state
// only (installed plugin refs, last error / cooldown).
//
// A plugin record is fresh for 24 h (matched resource + latest version, or a
// negative "not found" record so private plugins are not searched again on
// every check). A refresh never re-queries fresh records: it looks up only
// plugins that are missing from the shared database or older than 24 h —
// including when another server has just checked the same plugins.
// Refresh jobs are serialized across servers, so two servers never duplicate
// the same API requests or exceed the 60 req/min limit together.

const OXIDE_SCAN_TTL_MS = 5_000;
/** serverId -> timestamp of the last successful `oxide.plugins` scan (RCON, no API). */
const oxideScanAt = new Map();
/** Refresh jobs waiting for the global pump, executed one at a time. */
const oxideQueue = [];
let oxidePumpRunning = false;

/** API key from manifest config (`oxidemodApiKey`) or the OXIDEMOD_API_KEY env var. */
function getOxidemodApiKey(ctx = liveCtx) {
  let raw = null;
  try {
    raw = ctx?.getConfig?.('oxidemodApiKey');
  } catch {
    raw = null;
  }
  if (raw === undefined || raw === null || raw === '') {
    raw = (typeof process !== 'undefined' && process.env && process.env.OXIDEMOD_API_KEY) || '';
  }
  return String(raw ?? '').trim().replace(/^Bearer\s+/i, '');
}

/** Compact reference to an installed plugin: its lookup key + display fields. */
function pluginKeyRef(p) {
  return {
    key: oxidePluginKey(p?.name, p?.author),
    name: String(p?.name ?? ''),
    title: String(p?.title ?? ''),
    author: String(p?.author ?? ''),
  };
}

/** Deduplicated plugin refs from parsed plugins or already-built refs. */
function pluginRefsFrom(plugins) {
  const map = new Map();
  for (const p of Array.isArray(plugins) ? plugins : []) {
    if (!p || typeof p !== 'object') continue;
    // Unloaded / failed plugins have no author or version in `oxide.plugins`,
    // so they cannot be matched on oxidemod.com — keep them out of the lookup DB.
    if (p.status && p.status !== 'loaded') continue;
    const ref = typeof p.key === 'string' && p.key
      ? { key: p.key, name: String(p.name ?? ''), title: String(p.title ?? ''), author: String(p.author ?? '') }
      : pluginKeyRef(p);
    // A key without name or author ("name|" / "|author") can never match a resource.
    const parts = ref.key.split('|');
    if (parts.length !== 2 || !parts[0] || !parts[1]) continue;
    if (!map.has(ref.key)) map.set(ref.key, ref);
  }
  return [...map.values()];
}

async function readOxideServerState(ctx, serverId) {
  const empty = { plugins: [], checkedAt: null, scannedAt: null, lastError: null, cooldownUntil: null, progress: null };
  try {
    const doc = await ctx.collection('rust_oxidemod').findOne({ serverId });
    // Documents written before the shared plugin database (v1.1.x) had `entries`
    // instead of `plugins`; they are obsolete and treated as "never checked".
    if (!doc || typeof doc !== 'object' || !Array.isArray(doc.plugins)) return empty;
    const prog = doc.progress && typeof doc.progress === 'object'
      ? { done: Math.max(0, Number(doc.progress.done) || 0), total: Math.max(0, Number(doc.progress.total) || 0) }
      : null;
    return {
      plugins: pluginRefsFrom(doc.plugins),
      checkedAt: typeof doc.checkedAt === 'string' ? doc.checkedAt : null,
      scannedAt: typeof doc.scannedAt === 'string' ? doc.scannedAt : null,
      lastError: typeof doc.lastError === 'string' ? doc.lastError : null,
      cooldownUntil: typeof doc.cooldownUntil === 'string' ? doc.cooldownUntil : null,
      progress: prog,
    };
  } catch (err) {
    ctx?.logger?.debug?.({ err: err?.message, serverId }, 'Rust Admin: oxide server state read failed');
    return empty;
  }
}

async function writeOxideServerState(ctx, serverId, patch) {
  const col = ctx.collection('rust_oxidemod');
  const now = new Date().toISOString();
  const existing = await col.findOne({ serverId }).catch(() => null);
  if (existing) {
    await col.update({ serverId }, { $set: { ...patch, updatedAt: now } });
  } else {
    await col.insert({
      serverId, plugins: [], checkedAt: null, scannedAt: null, lastError: null, cooldownUntil: null, progress: null,
      ...patch, updatedAt: now,
    });
  }
}

/** Shared plugin record (one per plugin key, used by all servers). */
async function readOxidePluginDoc(ctx, key) {
  try {
    const doc = await ctx.collection('rust_oxidemod_plugins').findOne({ key });
    if (!doc || typeof doc !== 'object' || doc.key !== key) return null;
    return {
      key,
      cacheVersion: Number.isInteger(doc.cacheVersion) ? doc.cacheVersion : 1,
      found: doc.found === true,
      checkedAt: typeof doc.checkedAt === 'string' ? doc.checkedAt : null,
      pluginName: String(doc.pluginName ?? ''),
      pluginTitle: String(doc.pluginTitle ?? ''),
      pluginAuthor: String(doc.pluginAuthor ?? ''),
      resourceId: doc.resourceId ? String(doc.resourceId) : null,
      slug: String(doc.slug ?? ''),
      name: String(doc.name ?? ''),
      author: String(doc.author ?? ''),
      latestVersion: doc.latestVersion == null ? null : String(doc.latestVersion),
      publishedAt: doc.publishedAt ?? null,
      resourceUpdatedAt: doc.resourceUpdatedAt ?? null,
      url: typeof doc.url === 'string' && doc.url ? doc.url : null,
    };
  } catch (err) {
    ctx?.logger?.debug?.({ err: err?.message, key }, 'Rust Admin: oxide plugin record read failed');
    return null;
  }
}

async function writeOxidePluginDoc(ctx, ref, { found, match = null, checkedAt }) {
  const col = ctx.collection('rust_oxidemod_plugins');
  const now = new Date().toISOString();
  const entry = found && match ? buildUpdateEntry(ref, match) : null;
  const fields = {
    found: Boolean(entry && entry.resourceId),
    checkedAt,
    cacheVersion: OXIDEMOD_CACHE_VERSION,
    pluginName: ref.name,
    pluginTitle: ref.title,
    pluginAuthor: ref.author,
    resourceId: entry ? entry.resourceId : null,
    slug: entry ? entry.slug : '',
    url: entry ? entry.url : null,
    name: entry ? entry.name : '',
    author: entry ? entry.author : '',
    latestVersion: entry ? entry.latestVersion : null,
    publishedAt: entry ? entry.publishedAt : null,
    resourceUpdatedAt: entry ? entry.updatedAt : null,
  };
  const existing = await col.findOne({ key: ref.key }).catch(() => null);
  if (existing) {
    await col.update({ key: ref.key }, { $set: { ...fields, updatedAt: now } });
  } else {
    await col.insert({ key: ref.key, ...fields, updatedAt: now });
  }
}

function pluginDocFresh(doc, nowMs = Date.now()) {
  if (!doc || doc.cacheVersion !== OXIDEMOD_CACHE_VERSION || !doc.checkedAt) return false;
  const t = Date.parse(doc.checkedAt);
  return Number.isFinite(t) && nowMs - t < OXIDEMOD_REFRESH_MS;
}

/**
 * Read the shared records for a server's installed plugins and decide whether
 * anything needs an API lookup (missing record, older than 24 h, or written
 * by an older matcher).
 */
async function assessOxideServer(ctx, state, nowMs = Date.now()) {
  const docs = [];
  let stale = false;
  for (const ref of state.plugins) {
    const doc = await readOxidePluginDoc(ctx, ref.key);
    if (!pluginDocFresh(doc, nowMs)) stale = true;
    docs.push({ ref, doc });
  }
  if (state.plugins.length === 0) {
    // No plugins (or a vanilla server): freshness is the last completed scan.
    const t = state.checkedAt ? Date.parse(state.checkedAt) : NaN;
    stale = !Number.isFinite(t) || nowMs - t >= OXIDEMOD_REFRESH_MS;
  }
  return { docs, stale };
}

function oxideEntryFromDoc(ref, doc) {
  const url = doc.url || resourcePageUrl(doc.slug);
  if (!doc.found || !doc.resourceId || !url) return null;
  return {
    key: ref.key,
    pluginName: ref.name || doc.pluginName || '',
    pluginTitle: ref.title || doc.pluginTitle || '',
    pluginAuthor: ref.author || doc.pluginAuthor || '',
    resourceId: doc.resourceId,
    slug: doc.slug || '',
    name: doc.name || '',
    author: doc.author || '',
    latestVersion: doc.latestVersion ?? null,
    updatedAt: doc.resourceUpdatedAt ?? null,
    publishedAt: doc.publishedAt ?? null,
    url,
  };
}

/** Safe client view of the stored results (no API key inside). */
function oxideUpdatesView(state, assessment, { configured, running, error = null }) {
  const entries = [];
  const checkTimes = [];
  for (const { ref, doc } of assessment.docs) {
    if (doc?.checkedAt) {
      const t = Date.parse(doc.checkedAt);
      if (Number.isFinite(t)) checkTimes.push(t);
    }
    const entry = doc ? oxideEntryFromDoc(ref, doc) : null;
    if (entry) entries.push(entry);
  }
  entries.sort((a, b) => String(a.pluginName).localeCompare(String(b.pluginName)));
  let checkedAt = state.checkedAt ?? null;
  if (assessment.docs.length > 0) {
    // "checked at" = the oldest plugin check among this server's plugins
    // (the moment the whole set was last verified, possibly by another server).
    checkedAt = checkTimes.length > 0 ? new Date(Math.min(...checkTimes)).toISOString() : null;
  }
  return {
    success: true,
    configured,
    checkedAt,
    stale: assessment.stale,
    running,
    progress: running && state.progress ? state.progress : null,
    error: state.lastError ?? error ?? null,
    entries,
  };
}

function oxideScanHot(serverId) {
  const at = oxideScanAt.get(serverId);
  return Boolean(at && Date.now() - at < OXIDE_SCAN_TTL_MS);
}

async function scanOxidePlugins(ctx, server, settings, timeoutMs = 8_000) {
  const { output } = await sendRcon(ctx, server, settings, 'oxide.plugins', { timeoutMs });
  return parseOxidePluginsResponse(output);
}

/** Save a scan result into the per-server state; returns the plugin refs. */
async function applyOxideScan(ctx, serverId, parsed) {
  const now = new Date().toISOString();
  if (!parsed.oxide) {
    await writeOxideServerState(ctx, serverId, {
      plugins: [], checkedAt: now, scannedAt: now, lastError: null, cooldownUntil: null, progress: null,
    });
    oxideScanAt.set(serverId, Date.now());
    return [];
  }
  const refs = pluginRefsFrom(parsed.plugins);
  const patch = { plugins: refs, scannedAt: now };
  if (refs.length === 0) Object.assign(patch, { checkedAt: now, lastError: null, cooldownUntil: null, progress: null });
  await writeOxideServerState(ctx, serverId, patch);
  oxideScanAt.set(serverId, Date.now());
  return refs;
}

/**
 * Refresh oxidemod.com data for one server:
 *   1. take the installed plugin list (RCON `oxide.plugins` is local, not the Oxide API);
 *   2. skip plugins whose shared record is fresh (< 24 h) — even if another server wrote it;
 *   3. re-check stale matched plugins in batches by resource id;
 *   4. text-search the catalogue only for plugins missing from the shared database
 *      (and for stale "not found" records or resources that vanished).
 * Paced by createOxideClient (60 req/min). A fatal error (bad key / 429)
 * aborts the run, keeps the previous records and sets a cooldown.
 */
async function runOxideRefresh(ctx, serverId, job, preRefs = null) {
  const apiKey = getOxidemodApiKey(ctx);
  if (!apiKey) {
    await writeOxideServerState(ctx, serverId, { lastError: 'не задан API-ключ oxidemod.com (oxidemodApiKey)' });
    return;
  }
  let refs;
  if (Array.isArray(preRefs)) {
    refs = pluginRefsFrom(preRefs);
  } else {
    try {
      const server = await loadServer(ctx, serverId);
      const settings = await getSettings(ctx, serverId);
      if (!settings.enabled) return;
      const parsed = await scanOxidePlugins(ctx, server, settings, 12_000);
      refs = await applyOxideScan(ctx, serverId, parsed);
      if (!parsed.oxide || refs.length === 0) return;
    } catch (err) {
      await writeOxideServerState(ctx, serverId, {
        lastError: `не удалось получить список плагинов: ${err?.message || err}`,
      });
      return;
    }
  }
  if (job.cancelled) return;

  const nowMs = Date.now();
  const batchByResourceId = new Map();
  const searchQueue = [];
  let freshCount = 0;
  for (const ref of refs) {
    if (job.cancelled) return;
    const doc = await readOxidePluginDoc(ctx, ref.key);
    if (pluginDocFresh(doc, nowMs)) {
      freshCount += 1; // already checked on some server — no API call
      continue;
    }
    if (doc && doc.found && doc.resourceId) {
      if (!batchByResourceId.has(doc.resourceId)) batchByResourceId.set(doc.resourceId, []);
      batchByResourceId.get(doc.resourceId).push(ref);
    } else {
      searchQueue.push(ref);
    }
  }

  // Progress ("проверено 5/20 плагинов") is relative to all lookup-eligible
  // plugins of this server: fresh shared records count as already checked,
  // the rest advance as the API answers arrive.
  const total = refs.length;
  const completedKeys = new Set();
  const writeProgress = async () => {
    if (total <= 0) return;
    await writeOxideServerState(ctx, serverId, {
      progress: { done: Math.min(total, freshCount + completedKeys.size), total },
    });
  };
  const markDone = async (ref) => {
    if (total <= 0 || completedKeys.has(ref.key)) return;
    completedKeys.add(ref.key);
    await writeProgress();
  };
  // If nothing needs an API lookup (another server filled the records while
  // this job was queued), there is no progress to report.
  if (total > 0 && freshCount < total) await writeProgress();

  const client = createOxideClient({ apiKey });
  let failures = 0;
  const failFatal = async (res) => {
    await writeOxideServerState(ctx, serverId, {
      lastError: res.error || 'ошибка запроса к oxidemod.com',
      cooldownUntil: new Date(Date.now() + (res.retryAfterSec || 300) * 1000).toISOString(),
      progress: null,
    });
  };

  if (batchByResourceId.size > 0) {
    const batch = await client.getResourcesByIds([...batchByResourceId.keys()]);
    if (job.cancelled) return;
    if (!batch.ok) {
      if (batch.fatal) {
        await failFatal(batch);
        return;
      }
      failures += 1;
      for (const list of batchByResourceId.values()) searchQueue.push(...list);
    } else {
      const byId = new Map((batch.resources ?? []).map((r) => [String(r?.id ?? ''), r]));
      const checkedAt = new Date().toISOString();
      for (const [resourceId, list] of batchByResourceId) {
        const res = byId.get(resourceId);
        for (const ref of list) {
          if (job.cancelled) return;
          const match = res ? findMatchingResource([res], ref) : null;
          if (match) {
            await writeOxidePluginDoc(ctx, ref, { found: true, match, checkedAt });
            await markDone(ref);
          } else {
            searchQueue.push(ref); // removed or renamed on the site -> fresh search
          }
        }
      }
    }
  }

  for (const ref of searchQueue) {
    if (job.cancelled) return;
    const query = String(ref.title || ref.name || '').trim().slice(0, 64);
    if (!query) {
      await markDone(ref);
      continue;
    }
    const res = await client.searchPlugins(query);
    if (job.cancelled) return;
    if (!res.ok) {
      failures += 1;
      if (res.fatal) {
        await failFatal(res);
        return;
      }
      continue; // transient error for this plugin only; its record stays stale
    }
    const match = findMatchingResource(res.resources ?? [], ref);
    await writeOxidePluginDoc(ctx, ref, { found: Boolean(match), match, checkedAt: new Date().toISOString() });
    await markDone(ref);
  }

  const now = new Date().toISOString();
  oxideScanAt.set(serverId, Date.now());
  await writeOxideServerState(ctx, serverId, {
    plugins: refs,
    checkedAt: now,
    lastError: failures > 0 ? `не все плагины проверены: ошибок запросов — ${failures}` : null,
    cooldownUntil: null,
    progress: null,
  });
}

/** Queue a background refresh for a server unless one is already queued/running. */
function startOxideRefresh(ctx, serverId, preRefs = null) {
  if (oxideJobs.has(serverId)) return false;
  const job = { serverId, ctx, cancelled: false, preRefs: Array.isArray(preRefs) ? preRefs : null };
  oxideJobs.set(serverId, job);
  oxideQueue.push(job);
  void pumpOxideQueue();
  return true;
}

/** Run queued refresh jobs one at a time (global order prevents duplicate API calls). */
async function pumpOxideQueue() {
  if (oxidePumpRunning) return;
  oxidePumpRunning = true;
  try {
    while (oxideQueue.length > 0) {
      const job = oxideQueue.shift();
      if (job.cancelled) {
        if (oxideJobs.get(job.serverId) === job) oxideJobs.delete(job.serverId);
        continue;
      }
      const { ctx, serverId } = job;
      try {
        await runOxideRefresh(ctx, serverId, job, job.preRefs);
      } catch (err) {
        ctx.logger?.warn?.({ err: err?.message, serverId }, 'Rust Admin: oxidemod.com refresh failed');
        try {
          await writeOxideServerState(ctx, serverId, { lastError: err?.message || 'ошибка проверки обновлений' });
        } catch { /* ignore */ }
      } finally {
        if (oxideJobs.get(serverId) === job) oxideJobs.delete(serverId);
        try {
          notifyChanged(ctx, serverId, ['oxide']);
        } catch { /* ignore */ }
      }
    }
  } finally {
    oxidePumpRunning = false;
  }
}

function cancelOxideJobs() {
  for (const job of oxideQueue) job.cancelled = true;
  oxideQueue.length = 0;
  for (const job of oxideJobs.values()) job.cancelled = true;
  oxideJobs.clear();
  oxideScanAt.clear();
}

// ── Геолокация игроков (ipwho.is) ──────────────────────────────────────────
// Страна определяется по IP из `playerlist` через публичный API ipwho.is
// (без ключа, 1000 запросов/сутки на IP клиента). Результаты кэшируются в
// памяти и в коллекции `rust_geoip`: успешные — на 7 дней, отрицательные — на
// сутки. Локальные/служебные IP не отправляются во внешний API.

const GEO_MAX_LOOKUPS_PER_REQUEST = 25;
const GEO_MEM_LIMIT = 5000;
/** ip → { geo: {countryCode,country,flag,flagUrl}|null, expiresAt } */
const geoMem = new Map();
let geoCooldownUntil = 0;

function geoCacheFresh(doc, nowMs) {
  if (!doc || typeof doc !== 'object') return false;
  const t = doc.checkedAt ? Date.parse(doc.checkedAt) : NaN;
  if (!Number.isFinite(t)) return false;
  const ttl = doc.geo ? GEO_OK_TTL_MS : GEO_NULL_TTL_MS;
  return nowMs - t < ttl;
}

function normalizeGeo(geo) {
  if (!geo || typeof geo !== 'object') return null;
  const code = String(geo.countryCode ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  return {
    countryCode: code,
    country: String(geo.country ?? '').trim() || code,
    flag: String(geo.flag ?? '').trim(),
    flagUrl: geo.flagUrl ? String(geo.flagUrl) : null,
  };
}

async function readGeoCache(ctx, ip) {
  const nowMs = Date.now();
  const mem = geoMem.get(ip);
  if (mem && mem.expiresAt > nowMs) return { hit: true, geo: mem.geo };
  try {
    const doc = await ctx.collection('rust_geoip').findOne({ ip });
    if (doc && geoCacheFresh(doc, nowMs)) {
      const geo = normalizeGeo(doc.geo);
      const t = Date.parse(doc.checkedAt);
      geoMem.set(ip, { geo, expiresAt: t + (geo ? GEO_OK_TTL_MS : GEO_NULL_TTL_MS) });
      return { hit: true, geo };
    }
  } catch (err) {
    ctx?.logger?.debug?.({ err: err?.message, ip }, 'Rust Admin: geo cache read failed');
  }
  return { hit: false, geo: null };
}

async function writeGeoCache(ctx, ip, geo, message = null) {
  const nowMs = Date.now();
  const now = new Date(nowMs).toISOString();
  const clean = normalizeGeo(geo);
  if (geoMem.size >= GEO_MEM_LIMIT) {
    const oldest = geoMem.keys().next().value;
    if (oldest !== undefined) geoMem.delete(oldest);
  }
  geoMem.set(ip, { geo: clean, expiresAt: nowMs + (clean ? GEO_OK_TTL_MS : GEO_NULL_TTL_MS) });
  try {
    const col = ctx.collection('rust_geoip');
    const existing = await col.findOne({ ip }).catch(() => null);
    const fields = {
      geo: clean,
      message: message ? String(message).slice(0, 200) : null,
      checkedAt: now,
      updatedAt: now,
    };
    if (existing) await col.update({ ip }, { $set: fields });
    else await col.insert({ ip, ...fields });
  } catch (err) {
    ctx?.logger?.debug?.({ err: err?.message, ip }, 'Rust Admin: geo cache write failed');
  }
}

// ── Проверка игроков в публичном бан-листе rust-admin.ru ───────────────────
// Данные — с официальной публичной страницы поиска rust-admin.ru/ban-list
// (?q=<SteamID>&status=active). Результаты кэшируются в памяти и в коллекции
// `rust_banlist` на 15 минут (общий кэш для всех серверов).

const BANLIST_MAX_LOOKUPS_PER_REQUEST = 8;
const BANLIST_MEM_LIMIT = 5000;
/** steamId → { bans: Array, expiresAt } */
const banListMem = new Map();
let banListCooldownUntil = 0;

async function readBanListCache(ctx, steamId) {
  const nowMs = Date.now();
  const mem = banListMem.get(steamId);
  if (mem && mem.expiresAt > nowMs) return { hit: true, bans: mem.bans };
  try {
    const doc = await ctx.collection('rust_banlist').findOne({ steamId });
    const t = doc?.checkedAt ? Date.parse(doc.checkedAt) : NaN;
    if (doc && Array.isArray(doc.bans) && Number.isFinite(t) && nowMs - t < BANLIST_TTL_MS) {
      const bans = doc.bans
        .filter((b) => b && typeof b === 'object')
        .map((b) => ({
          project: String(b.project ?? ''),
          reason: String(b.reason ?? 'Причина не указана'),
          status: 'active',
          date: String(b.date ?? ''),
        }));
      banListMem.set(steamId, { bans, expiresAt: t + BANLIST_TTL_MS });
      return { hit: true, bans };
    }
  } catch (err) {
    ctx?.logger?.debug?.({ err: err?.message, steamId }, 'Rust Admin: ban list cache read failed');
  }
  return { hit: false, bans: [] };
}

async function writeBanListCache(ctx, steamId, bans) {
  const nowMs = Date.now();
  const now = new Date(nowMs).toISOString();
  const clean = (Array.isArray(bans) ? bans : []).map((b) => ({
    project: String(b?.project ?? '').slice(0, 120),
    reason: String(b?.reason ?? 'Причина не указана').slice(0, 200),
    status: 'active',
    date: String(b?.date ?? '').slice(0, 120),
  }));
  if (banListMem.size >= BANLIST_MEM_LIMIT) {
    const oldest = banListMem.keys().next().value;
    if (oldest !== undefined) banListMem.delete(oldest);
  }
  banListMem.set(steamId, { bans: clean, expiresAt: nowMs + BANLIST_TTL_MS });
  try {
    const col = ctx.collection('rust_banlist');
    const existing = await col.findOne({ steamId }).catch(() => null);
    const fields = { bans: clean, checkedAt: now, updatedAt: now };
    if (existing) await col.update({ steamId }, { $set: fields });
    else await col.insert({ steamId, ...fields });
  } catch (err) {
    ctx?.logger?.debug?.({ err: err?.message, steamId }, 'Rust Admin: ban list cache write failed');
  }
}

function ensureManager() {
  if (!manager) {
    manager = createRconManager({
      commandTimeoutMs: configNumber(liveCtx, 'rconTimeoutMs', 10_000, 1000, 60_000),
      maxConsoleLines: configNumber(liveCtx, 'consoleBufferLines', 400, 50, 5000),
      maxChatMessages: configNumber(liveCtx, 'chatBufferMessages', 200, 20, 2000),
      onEvent: (ev) => {
        const ctx = liveCtx;
        if (ev.type === 'line') {
          // Batched: a busy server can print hundreds of lines per second.
          queueConsoleLine(ctx, ev.serverId, ev.ts, ev.line);
        } else if (ev.type === 'chat') {
          // Flush pending console lines first so console and chat stay ordered.
          flushConsoleBatch(ctx, ev.serverId);
          broadcast(ctx, 'chat', { serverId: ev.serverId, chat: ev.chat });
        } else if (ev.type === 'status') {
          broadcast(ctx, 'connection', { serverId: ev.serverId, connection: ev.state });
        }
      },
    });
  }
  if (!idleTracker) {
    // Idle auto-disconnect: close sockets nobody has asked about for a while.
    // The next request for the server (opening the tab, polling) reopens them.
    idleTracker = createIdleTracker({
      getActiveIds: () => (manager ? manager.activeServerIds() : []),
      timeoutMs: () => idleTimeoutMs(liveCtx),
      onIdle: (serverId) => {
        try {
          manager?.disconnect(serverId, { forget: false });
          liveCtx?.logger?.debug?.({ serverId }, 'Rust Admin: WebRCON disconnected after inactivity');
        } catch (err) {
          liveCtx?.logger?.debug?.({ err: err?.message, serverId }, 'Rust Admin idle disconnect failed');
        }
      },
    });
  }
  return manager;
}

function bad(message, statusCode = 400) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function upstreamError(err) {
  const e = err instanceof Error ? err : new Error(String(err || 'сервер вернул некорректный ответ'));
  if (!e.statusCode) e.statusCode = 502;
  return e;
}

function sendError(reply, err) {
  if (reply?.sent) return reply;
  const status = Number.isInteger(err?.statusCode) ? err.statusCode : 400;
  return reply.status(status).send({ success: false, error: err?.message || 'ошибка запроса' });
}

/** Wrap a route handler so thrown errors become the standard error envelope. */
function wrap(handler) {
  return async (request, reply) => {
    try {
      return await handler(request, reply);
    } catch (err) {
      return sendError(reply, err);
    }
  };
}

async function loadServer(ctx, serverId) {
  const server = await ctx.db.servers.findUnique({
    where: { id: serverId },
    select: {
      id: true,
      name: true,
      uuid: true,
      status: true,
      nodeId: true,
      primaryPort: true,
      primaryIp: true,
      suspendedAt: true,
      environment: true,
      startupCommand: true,
    },
  });
  if (!server) throw bad('сервер не найден', 404);
  if (server.suspendedAt) throw bad('сервер приостановлен', 403);
  // Any request for a server counts as tab activity: keeps the live socket alive.
  noteActivity(server.id);
  return server;
}

function publicServer(server) {
  return {
    id: server.id,
    name: server.name,
    uuid: server.uuid,
    status: server.status,
    nodeId: server.nodeId,
    primaryIp: server.primaryIp ?? null,
    primaryPort: server.primaryPort ?? null,
  };
}

async function getSettings(ctx, serverId) {
  const doc = await ctx.collection('rust_settings').findOne({ serverId });
  return {
    serverId,
    // Per-server opt-in: nothing is managed until an admin enables the tab.
    enabled: doc?.enabled ?? false,
    rconHost: doc?.rconHost ?? '',
    rconPort: doc?.rconPort ?? 0,
    // Write-only secret: callers learn only whether one is stored.
    rconConfigured: Boolean(doc?.rconPassword),
  };
}

async function getRconSecret(ctx, serverId) {
  const doc = await ctx.collection('rust_settings').findOne({ serverId });
  return typeof doc?.rconPassword === 'string' ? doc.rconPassword : '';
}

/** Accept mutating calls only for servers explicitly opted in. */
function requireServerEnabled(settings, reply) {
  if (settings?.enabled) return true;
  reply.status(403).send({
    success: false,
    error: 'Rust Admin не включён для этого сервера — включите его в настройках вкладки',
  });
  return false;
}

/**
 * Resolve the effective RCON target. Password precedence: manual setting,
 * startup command (+rcon.password), environment (RCON_PASS/RCON_PASSWORD),
 * server.cfg/rustserver.cfg via the file tunnel. Only the backend transport
 * sees the secret.
 */
async function resolveRcon(ctx, server, settings, { skipCache = false } = {}) {
  const manualPresent = Boolean(settings.rconPassword);
  const useCache = !skipCache && !manualPresent;
  const cacheKey = `${server.id}:${server.uuid}:${settings.rconHost || ''}:${settings.rconPort || 0}:${(server.startupCommand || '').length}:${server.primaryIp || ''}`;
  if (useCache) {
    const hit = cfgCache.get(cacheKey);
    if (hit && Date.now() - hit.at < CFG_CACHE_TTL_MS) return hit.result;
  }

  let readFile = null;
  if (ctx.fileTunnel?.queueRequest) {
    readFile = async (path) => {
      const res = await ctx.fileTunnel.queueRequest(server.nodeId, 'download', server.uuid, path);
      if (res?.success && res.body) {
        return Buffer.isBuffer(res.body) ? res.body.toString('utf8') : String(res.body);
      }
      return null;
    };
  }

  let result;
  try {
    result = await resolveRconTarget(server, settings, { readFile });
  } catch (err) {
    result = { available: false, reason: err?.message || 'не удалось определить параметры RCON' };
  }

  if (useCache) {
    if (cfgCache.size > 200) cfgCache.clear();
    cfgCache.set(cacheKey, { at: Date.now(), result });
  }
  return result;
}

/**
 * Resolve the target, open/reuse the persistent connection and send one
 * command. Returns `{ command, output, target }`.
 */
async function sendRcon(ctx, server, settings, command, { expectJson = false, timeoutMs, connectTimeoutMs = 8_000 } = {}) {
  const effectiveTimeout = Number.isFinite(timeoutMs)
    ? Number(timeoutMs)
    : configNumber(ctx, 'rconTimeoutMs', 10_000, 1000, 60_000);
  // The manual RCON password is write-only and never part of the public
  // settings object, so load it here right before resolving the target.
  const secret = await getRconSecret(ctx, server.id);
  const resolved = await resolveRcon(ctx, server, { ...settings, rconPassword: secret });
  if (!resolved.available) {
    const err = new Error(resolved.reason || 'RCON недоступен');
    err.statusCode = 400;
    throw err;
  }
  const target = resolved.target;
  const mgr = ensureManager();
  try {
    mgr.ensure(server.id, target);
  } catch (err) {
    throw upstreamError(err);
  }
  try {
    await mgr.whenConnected(server.id, connectTimeoutMs);
  } catch (err) {
    const e = new Error(err?.message || 'не удалось подключиться к RCON');
    e.statusCode = /таймаут/i.test(e.message) ? 504 : 502;
    throw e;
  }
  try {
    const output = await mgr.command(server.id, command, { expectJson, timeoutMs: effectiveTimeout });
    return { command, output: output == null ? '' : String(output), target };
  } catch (err) {
    const e = new Error(err?.message || 'ошибка RCON');
    e.statusCode = /таймаут/i.test(e.message) ? 504 : 502;
    throw e;
  }
}

function transportView(resolved, connection) {
  const envKeys = Array.isArray(resolved.envKeys) ? resolved.envKeys : [];
  if (!resolved.available) {
    return {
      available: false,
      reason: resolved.reason || 'RCON недоступен',
      source: null,
      sourceLabel: null,
      host: null,
      port: null,
      portSource: null,
      portSourceLabel: null,
      cfgPath: null,
      envKeys,
      connection,
    };
  }
  const t = resolved.target;
  return {
    available: true,
    reason: null,
    source: t.source,
    sourceLabel: sourceLabel(t.source),
    host: t.host,
    port: t.port,
    portSource: t.portSource,
    portSourceLabel: sourceLabel(t.portSource),
    cfgPath: t.cfgPath ?? null,
    envKeys,
    connection,
  };
}

// ── Audit helpers ──────────────────────────────────────────────────────────

async function actorName(ctx, userId) {
  if (!userId) return null;
  try {
    const user = await ctx.db.users.findUnique({
      where: { id: userId },
      select: { username: true, name: true },
    });
    return user?.username || user?.name || null;
  } catch {
    return null;
  }
}

async function recordAction(ctx, { serverId, action, command, target = null, detail = null, createdBy = null, transport = null }) {
  try {
    let createdByName = null;
    try {
      createdByName = createdBy ? await actorName(ctx, createdBy) : null;
    } catch {
      createdByName = null;
    }
    await ctx.collection('rust_actions').insert({
      id: `act_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
      serverId,
      action,
      command: String(command ?? '').slice(0, 1024),
      target: target != null ? String(target).slice(0, 128) : null,
      detail: [detail, transport ? `через ${transport}` : null].filter(Boolean).join(' ').slice(0, 512) || null,
      createdBy,
      createdByName,
      createdAt: new Date().toISOString(),
    });
    // Bound the audit log: prune oldest entries beyond the retention cap.
    try {
      const all = await ctx.collection('rust_actions').find({ serverId });
      for (const old of overRetentionOldestFirst(all, MAX_AUDIT_PER_SERVER)) {
        if (old?._id) await ctx.collection('rust_actions').delete({ _id: old._id });
      }
    } catch (err) {
      ctx.logger?.debug?.({ err: err?.message, serverId }, 'Rust Admin audit retention prune failed');
    }
  } catch (err) {
    ctx.logger?.warn?.({ err: err?.message, serverId, action }, 'Не удалось записать действие в журнал аудита');
  }
}

/** Attach display names to audit docs missing them (renamed/deleted users). */
async function backfillActorNames(ctx, docs) {
  const ids = [...new Set(
    (Array.isArray(docs) ? docs : [])
      .filter((d) => d?.createdBy && !d.createdByName)
      .map((d) => d.createdBy),
  )];
  if (ids.length === 0) return docs;
  try {
    const users = await ctx.db.users.findMany({
      where: { id: { in: ids } },
      select: { id: true, username: true, name: true },
    });
    const names = new Map((users || []).map((u) => [u.id, u.username || u.name || u.id]));
    return docs.map((d) => (
      d?.createdBy && !d.createdByName && names.has(d.createdBy)
        ? { ...d, createdByName: names.get(d.createdBy) }
        : d
    ));
  } catch {
    return docs;
  }
}

// ── Plugin lifecycle ───────────────────────────────────────────────────────

const plugin = {
  async onLoad(ctx) {
    liveCtx = ctx;
    cfgCache.clear();
    ensureManager();
    idleTracker?.start();
    ctx.logger.info('Rust Admin plugin loaded');
    const mgr = manager;

    const requireWrite = (...extra) =>
      ctx.requirePermission?.('console.write', 'server.write', 'admin.write', ...extra) ??
      ((req, reply, done) => done?.());
    const requireRead = (...extra) =>
      ctx.requirePermission?.('console.read', 'console.write', 'server.read', 'server.write', 'admin.read', 'admin.write', ...extra) ??
      ((req, reply, done) => done?.());

    // ── Server meta / settings / transport ─────────────────────────────────

    // Server info + effective settings + counts for the tab header.
    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/info',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const actionCount = await ctx.collection('rust_actions').count({ serverId: server.id }).catch(() => 0);
        return {
          success: true,
          server: publicServer(server),
          settings,
          connection: mgr.getState(server.id),
          actionCount,
        };
      }),
    });

    // Per-server settings. The RCON password is write-only: GET reports
    // rconConfigured, never the secret.
    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/settings',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        await loadServer(ctx, request.params.id);
        return { success: true, settings: await getSettings(ctx, request.params.id) };
      }),
    });

    ctx.registerRoute({
      method: 'PUT',
      url: '/servers/:id/settings',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const body = request.body && typeof request.body === 'object' ? request.body : {};
        const patch = {};

        if (body.enabled !== undefined) patch.enabled = Boolean(body.enabled);
        if (body.rconHost !== undefined) {
          const host = String(body.rconHost ?? '').trim();
          if (host.length > 253 || /[\s/?#@]/.test(host)) {
            return reply.status(400).send({
              success: false,
              error: 'некорректный адрес RCON (укажите IP или домен без протокола, пути и пробелов)',
            });
          }
          patch.rconHost = host;
        }
        if (body.rconPort !== undefined) {
          const raw = body.rconPort;
          if (raw === '' || raw === null || raw === 0 || raw === '0') {
            patch.rconPort = 0;
          } else {
            const port = Number(raw);
            if (!Number.isInteger(port) || port < 1 || port > 65535) {
              return reply.status(400).send({ success: false, error: 'порт RCON должен быть от 1 до 65535' });
            }
            patch.rconPort = port;
          }
        }

        const passwordSpecified = body.rconPassword !== undefined;
        if (passwordSpecified) {
          if (typeof body.rconPassword !== 'string' || body.rconPassword.length > 128 || /[\r\n\0]/.test(body.rconPassword)) {
            return reply.status(400).send({ success: false, error: 'некорректный пароль RCON (строка до 128 символов)' });
          }
        }
        const patchKeys = Object.keys(patch);
        if (patchKeys.length === 0 && !passwordSpecified) {
          return reply.status(400).send({ success: false, error: 'нечего сохранять' });
        }

        const col = ctx.collection('rust_settings');
        const existing = await col.findOne({ serverId: server.id });
        const now = new Date().toISOString();
        if (existing) {
          const update = { $set: { ...patch, updatedAt: now } };
          if (passwordSpecified) {
            if (body.rconPassword) update.$set.rconPassword = body.rconPassword;
            else update.$unset = { rconPassword: '' };
          }
          await col.update({ serverId: server.id }, update);
        } else {
          const doc = { serverId: server.id, enabled: false, rconHost: '', rconPort: 0, ...patch, updatedAt: now };
          if (passwordSpecified && body.rconPassword) doc.rconPassword = body.rconPassword;
          await col.insert(doc);
        }

        // Target may have changed: drop the old socket and cached detection.
        cfgCache.clear();
        try {
          mgr.disconnect(server.id, { forget: true });
        } catch (err) {
          ctx.logger.debug({ err: err?.message, serverId: server.id }, 'Rust Admin RCON disconnect failed');
        }

        const detailParts = [...patchKeys];
        if (passwordSpecified) detailParts.push(body.rconPassword ? 'rconPassword' : 'rconPasswordRemoved');
        await recordAction(ctx, {
          serverId: server.id,
          action: 'settings',
          command: 'settings',
          detail: detailParts.join(', ') || 'без изменений',
          createdBy: getUserId(ctx, request),
        });
        notifyChanged(ctx, server.id, ['actions', 'settings']);
        return { success: true, settings: await getSettings(ctx, server.id) };
      }),
    });

    // Effective transport + RCON availability (no probing here).
    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/transport',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const secret = await getRconSecret(ctx, server.id);
        const resolved = await resolveRcon(ctx, server, { ...settings, rconPassword: secret });
        return {
          success: true,
          transport: transportView(resolved, mgr.getState(server.id)),
        };
      }),
    });

    // Probe RCON with a harmless `serverinfo` on a throwaway socket, then
    // keep the managed live connection open for the tab.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/rcon-test',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const secret = await getRconSecret(ctx, server.id);
        const resolved = await resolveRcon(ctx, server, { ...settings, rconPassword: secret }, { skipCache: true });
        if (!resolved.available) {
          return reply.status(400).send({ success: false, error: resolved.reason || 'RCON недоступен' });
        }
        const target = resolved.target;
        const started = Date.now();
        let probe;
        try {
          probe = await probeRcon({
            host: target.host,
            port: target.port,
            password: target.password,
            timeoutMs: 7000,
          });
        } catch (err) {
          const e = new Error(err?.message || 'не удалось подключиться к RCON');
          e.statusCode = /таймаут/i.test(e.message) ? 504 : 502;
          throw e;
        }
        const latencyMs = Date.now() - started;
        let parsed = null;
        try {
          parsed = parseServerInfo(probe.raw);
        } catch {
          parsed = null;
        }
        const output = parsed
          ? `Rust ${parsed.version || ''} · ${parsed.hostname || 'сервер'} · ${parsed.map || '—'} · ${parsed.players}/${parsed.maxPlayers} игроков`
          : String(probe.raw || '').split(/\r?\n/)[0].slice(0, 200) || 'OK';

        // Open the managed connection with the working target.
        try {
          mgr.ensure(server.id, target);
        } catch (err) {
          ctx.logger.debug({ err: err?.message, serverId: server.id }, 'Rust Admin live ensure after test failed');
        }

        await recordAction(ctx, {
          serverId: server.id,
          action: 'rcon-test',
          command: 'serverinfo',
          target: `${target.host}:${target.port}`,
          detail: `источник: ${sourceLabel(target.source)}`,
          transport: 'rcon',
          createdBy: getUserId(ctx, request),
        });
        notifyChanged(ctx, server.id, ['actions', 'connection']);
        return {
          success: true,
          host: target.host,
          port: target.port,
          source: target.source,
          sourceLabel: sourceLabel(target.source),
          latencyMs,
          output,
          serverInfo: parsed,
        };
      }),
    });

    // Open/keep the live console+chat WebRCON connection for this server.
    // Read-only callers may use it so viewers see live output too.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/rcon/connect',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!settings.enabled) {
          return {
            success: true,
            available: false,
            reason: 'Rust Admin не включён для этого сервера',
            connection: mgr.getState(server.id),
          };
        }
        const secret = await getRconSecret(ctx, server.id);
        const resolved = await resolveRcon(ctx, server, { ...settings, rconPassword: secret });
        if (!resolved.available) {
          return {
            success: true,
            available: false,
            reason: resolved.reason || 'RCON недоступен',
            connection: mgr.getState(server.id),
          };
        }
        const target = resolved.target;
        mgr.ensure(server.id, target);
        return {
          success: true,
          available: true,
          reason: null,
          connection: mgr.getState(server.id),
          transport: transportView(resolved, mgr.getState(server.id)),
        };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/rcon/disconnect',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        mgr.disconnect(server.id, { forget: true });
        return { success: true, connection: mgr.getState(server.id) };
      }),
    });

    // Live console/chat ring buffer (populated while the WebRCON socket is open).
    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/console/history',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const history = mgr.getHistory(server.id);
        return {
          success: true,
          lines: history.lines,
          chats: history.chats,
          connection: mgr.getState(server.id),
        };
      }),
    });

    // ── Live server data reads (RCON queries, never audited) ───────────────

    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/serverinfo',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const { output } = await sendRcon(ctx, server, settings, 'serverinfo', { expectJson: true, timeoutMs: 8000 });
        let info;
        try {
          info = parseServerInfo(output);
        } catch (err) {
          throw upstreamError(err);
        }

        // Oxide/uMod availability is reported separately; a failed or timed
        // out detection leaves it unknown (null) instead of falsely disabling.
        let oxide = null;
        let oxideVersion = null;
        try {
          const oxideOut = await mgr.command(server.id, 'oxide.version', { timeoutMs: 5000 });
          const parsed = parseOxideVersion(oxideOut);
          oxide = parsed.oxide;
          oxideVersion = parsed.version;
        } catch {
          oxide = null;
        }

        return {
          success: true,
          info,
          oxide,
          oxideVersion,
          connection: mgr.getState(server.id),
          fetchedAt: new Date().toISOString(),
        };
      }),
    });

    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/players',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const { output } = await sendRcon(ctx, server, settings, 'playerlist', { expectJson: true, timeoutMs: 8000 });
        let players;
        try {
          players = parsePlayerList(output);
        } catch (err) {
          throw upstreamError(err);
        }
        return { success: true, players, count: players.length };
      }),
    });

    // Обогащение списка игроков: страна по IP (ipwho.is, кэш 7 дней) и проверка
    // в публичном бан-листе rust-admin.ru (кэш 15 минут).
    // Принимает текущих игроков от панели, возвращает { [steamId]: { geo, ban } }.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/players/enrichment',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const raw = Array.isArray(request.body?.players) ? request.body.players.slice(0, 300) : [];
        const bySteam = new Map();
        for (const p of raw) {
          const steamId = String(p?.steamId ?? '').trim();
          if (!/^\d{17}$/.test(steamId)) continue;
          bySteam.set(steamId, extractIp(p?.address));
        }
        // ── страна по IP ──
        const uniqueIps = [...new Set([...bySteam.values()].filter((ip) => ip && isPublicIp(ip)))];
        const geoByIp = new Map();
        const missingIps = [];
        for (const ip of uniqueIps) {
          const cached = await readGeoCache(ctx, ip);
          if (cached.hit) geoByIp.set(ip, cached.geo);
          else missingIps.push(ip);
        }
        let pending = 0;
        let error = null;
        if (missingIps.length > 0) {
          const nowMs = Date.now();
          if (nowMs < geoCooldownUntil) {
            error = 'геолокация временно недоступна (лимит запросов ipwho.is)';
          } else {
            const batch = missingIps.slice(0, GEO_MAX_LOOKUPS_PER_REQUEST);
            pending += missingIps.length - batch.length;
            const client = createGeoClient();
            const results = await client.lookupIps(batch);
            for (const [ip, res] of results) {
              if (res.ok) {
                geoByIp.set(ip, res.geo ?? null);
                await writeGeoCache(ctx, ip, res.geo ?? null, res.message ?? null);
              } else if (res.fatal) {
                geoCooldownUntil = Date.now() + (res.retryAfterSec || 3600) * 1000;
                error = res.error || 'лимит запросов ipwho.is';
              } else {
                error = res.error || 'не удалось определить страну игрока';
              }
            }
          }
        }
        // ── активные баны на других проектах (rust-admin.ru/ban-list) ──
        const banBySteam = new Map();
        const missingBans = [];
        for (const steamId of bySteam.keys()) {
          const cached = await readBanListCache(ctx, steamId);
          if (cached.hit) {
            banBySteam.set(steamId, { status: cached.bans.length > 0 ? 'banned' : 'clean', items: cached.bans });
          } else {
            missingBans.push(steamId);
          }
        }
        let banError = null;
        if (missingBans.length > 0) {
          const nowMs = Date.now();
          if (nowMs < banListCooldownUntil) {
            banError = 'проверка бан-листа временно недоступна (лимит запросов rust-admin.ru)';
          } else {
            const batch = missingBans.slice(0, BANLIST_MAX_LOOKUPS_PER_REQUEST);
            pending += missingBans.length - batch.length;
            const client = createBanListClient();
            const results = await client.checkSteamIds(batch);
            for (const [steamId, res] of results) {
              if (res.ok) {
                const items = Array.isArray(res.bans) ? res.bans : [];
                banBySteam.set(steamId, { status: items.length > 0 ? 'banned' : 'clean', items });
                await writeBanListCache(ctx, steamId, items);
              } else if (res.fatal) {
                banListCooldownUntil = Date.now() + (res.retryAfterSec || 300) * 1000;
                banError = res.error || 'проверка бан-листа временно недоступна';
              } else {
                banError = res.error || 'не удалось проверить игрока в бан-листе';
              }
            }
          }
        }
        const players = {};
        for (const [steamId, ip] of bySteam) {
          const geo = ip && isPublicIp(ip) ? geoByIp.get(ip) ?? null : null;
          const ban = banBySteam.get(steamId) ?? { status: 'unknown', items: [] };
          players[steamId] = { geo, ban };
        }
        return {
          success: true,
          players,
          pending,
          error: error || banError || null,
          geoError: error,
          banError,
          checkedAt: new Date().toISOString(),
        };
      }),
    });

    // Manual/silent player refresh. `{silent:true}` skips audit + broadcast
    // (background auto-refresh); the plain call is audited as an admin action.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/refresh-players',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const { output } = await sendRcon(ctx, server, settings, 'playerlist', { expectJson: true, timeoutMs: 8000 });
        let players;
        try {
          players = parsePlayerList(output);
        } catch (err) {
          throw upstreamError(err);
        }
        const silent = request.body?.silent === true || request.query?.silent === '1';
        if (!silent) {
          await recordAction(ctx, {
            serverId: server.id,
            action: 'refresh-players',
            command: 'playerlist',
            detail: `игроков: ${players.length}`,
            createdBy: getUserId(ctx, request),
            transport: 'rcon',
          });
          notifyChanged(ctx, server.id, ['actions', 'players']);
        }
        return { success: true, sent: 'playerlist', transport: 'rcon', players, count: players.length };
      }),
    });

    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/bans',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const { output } = await sendRcon(ctx, server, settings, 'banlistex', { timeoutMs: 9000 });
        return { success: true, bans: parseBanList(output) };
      }),
    });

    // ── Console, chat, players ─────────────────────────────────────────────

    // Validated raw console command; the response is returned to the caller.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/command',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const command = validateCommand(request.body?.command);
        const expectJson = JSON_COMMANDS.has(firstToken(command));
        const res = await sendRcon(ctx, server, settings, command, { expectJson, timeoutMs: 12_000 });
        await recordAction(ctx, {
          serverId: server.id,
          action: 'command',
          command: res.command,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:command-sent', 'command-sent',
          { serverId: server.id, command: res.command },
          ['actions'],
        );
        return {
          success: true,
          sent: res.command,
          transport: 'rcon',
          output: String(res.output ?? '').slice(0, MAX_OUTPUT_CHARS),
        };
      }),
    });

    // Admin chat message (`say "..."`).
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/say',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const command = buildSay(request.body?.message);
        const res = await sendRcon(ctx, server, settings, command);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'say',
          command: res.command,
          detail: String(request.body?.message ?? '').slice(0, 128),
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        notifyChanged(ctx, server.id, ['actions']);
        return { success: true, sent: res.command, transport: 'rcon', output: String(res.output ?? '').slice(0, 2000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/kick',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const steamId = normalizeSteamId(body.steamId);
        const command = buildKick({ steamId, reason: body.reason });
        const res = await sendRcon(ctx, server, settings, command);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'kick',
          command: res.command,
          target: steamId,
          detail: body.reason || null,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:player-kicked', 'player-kicked',
          { serverId: server.id, steamId },
          ['actions', 'players'],
        );
        return { success: true, sent: res.command, transport: 'rcon', output: String(res.output ?? '').slice(0, 2000) };
      }),
    });

    // Shared ban/temp-ban implementation. Permanent ban = no duration;
    // temporary = `banid <id> "<name>" "<reason>" <days>d`. After banid, kick
    // the player (best effort) and persist with server.writecfg (best effort).
    const banHandler = (requireDays) => wrap(async (request, reply) => {
      const server = await loadServer(ctx, request.params.id);
      const settings = await getSettings(ctx, server.id);
      if (!requireServerEnabled(settings, reply)) return;
      const body = request.body ?? {};
      const steamId = normalizeSteamId(body.steamId);
      const days = normalizeDays(body.days, { required: requireDays });
      const command = buildBan({ steamId, name: body.name, reason: body.reason, days });
      const res = await sendRcon(ctx, server, settings, command, { timeoutMs: 12_000 });

      let kicked = false;
      let cfgSaved = false;
      try {
        await mgr.command(server.id, `kick ${steamId} "Забанен администратором"`, { timeoutMs: 5000 });
        kicked = true;
      } catch {
        kicked = false;
      }
      try {
        await mgr.command(server.id, 'server.writecfg', { timeoutMs: 5000 });
        cfgSaved = true;
      } catch {
        cfgSaved = false;
      }

      const action = days ? 'tempban' : 'ban';
      const durationLabel = days ? `${days} дн.` : 'бессрочно';
      await recordAction(ctx, {
        serverId: server.id,
        action,
        command: res.command,
        target: steamId,
        detail: [body.reason || null, durationLabel, kicked ? null : 'кик не подтверждён', cfgSaved ? null : 'writecfg не подтверждён'].filter(Boolean).join('; '),
        createdBy: getUserId(ctx, request),
        transport: 'rcon',
      });
      publish(
        ctx, server.id,
        'rust-admin:player-banned', 'player-banned',
        { serverId: server.id, steamId, days: days ?? null },
        ['actions', 'players', 'bans'],
      );
      return {
        success: true,
        sent: command,
        transport: 'rcon',
        output: String(res.output ?? '').slice(0, 4000),
        kicked,
        cfgSaved,
        ban: { steamId, name: body.name || null, reason: body.reason || null, days: days ?? null, permanent: !days },
      };
    });

    ctx.registerRoute({ method: 'POST', url: '/servers/:id/ban', preHandler: requireWrite(), handler: banHandler(false) });
    ctx.registerRoute({ method: 'POST', url: '/servers/:id/tempban', preHandler: requireWrite(), handler: banHandler(true) });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/unban',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const steamId = normalizeSteamId(body.steamId);
        const command = buildUnban({ steamId });
        const res = await sendRcon(ctx, server, settings, command);
        let cfgSaved = false;
        try {
          await mgr.command(server.id, 'server.writecfg', { timeoutMs: 5000 });
          cfgSaved = true;
        } catch {
          cfgSaved = false;
        }
        await recordAction(ctx, {
          serverId: server.id,
          action: 'unban',
          command: res.command,
          target: steamId,
          detail: cfgSaved ? null : 'writecfg не подтверждён',
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:player-unbanned', 'player-unbanned',
          { serverId: server.id, steamId },
          ['actions', 'bans', 'players'],
        );
        return {
          success: true,
          sent: command,
          transport: 'rcon',
          output: String(res.output ?? '').slice(0, 2000),
          cfgSaved,
        };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/mute',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const steamId = normalizeSteamId(body.steamId);
        const muted = body.muted === undefined ? true : normalizeBoolean(body.muted, 'muted');
        const command = buildMute({ steamId, muted });
        const res = await sendRcon(ctx, server, settings, command);
        await recordAction(ctx, {
          serverId: server.id,
          action: muted ? 'mute' : 'unmute',
          command: res.command,
          target: steamId,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:player-muted', 'player-muted',
          { serverId: server.id, steamId, muted },
          ['actions', 'players'],
        );
        return {
          success: true,
          sent: command,
          transport: 'rcon',
          output: String(res.output ?? '').slice(0, 2000),
          muted,
        };
      }),
    });

    // ── Server management actions ──────────────────────────────────────────

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/save',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const command = buildSave();
        const res = await sendRcon(ctx, server, settings, command, { timeoutMs: 20_000 });
        await recordAction(ctx, {
          serverId: server.id,
          action: 'save',
          command,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'save' },
          ['actions', 'serverinfo'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 2000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/writecfg',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const command = buildWriteCfg();
        const res = await sendRcon(ctx, server, settings, command);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'writecfg',
          command,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'writecfg' },
          ['actions', 'serverinfo'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 2000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/restart',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const seconds = normalizeRestartSeconds(request.body?.seconds);
        const command = buildRestart(seconds);
        const res = await sendRcon(ctx, server, settings, command, { timeoutMs: 8000 });
        await recordAction(ctx, {
          serverId: server.id,
          action: 'restart',
          command,
          detail: `через ${seconds} с`,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'restart', seconds },
          ['actions', 'serverinfo'],
        );
        return {
          success: true,
          sent: command,
          transport: 'rcon',
          output: String(res.output ?? '').slice(0, 2000),
          seconds,
        };
      }),
    });

    // Server time + optional smooth time progression.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/time',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const timeCommand = buildEnvTime(body.time);
        const hasProgress = body.progress !== undefined && body.progress !== null && body.progress !== '';
        const progressValue = hasProgress ? normalizeBoolean(body.progress, 'течение времени') : null;
        const progressCommand = hasProgress ? buildProgressTime(progressValue) : null;

        const first = await sendRcon(ctx, server, settings, timeCommand);
        let secondOutput = '';
        if (progressCommand) {
          const second = await sendRcon(ctx, server, settings, progressCommand);
          secondOutput = String(second.output ?? '');
        }
        const commands = progressCommand ? [timeCommand, progressCommand] : [timeCommand];
        const output = [String(first.output ?? ''), secondOutput].filter(Boolean).join('\n').slice(0, 4000);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'time',
          command: commands.join('; '),
          target: String(body.time),
          detail: progressValue !== null ? `плавное время: ${progressValue ? 'вкл' : 'выкл'}` : null,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'time', time: Number(body.time), progress: progressValue },
          ['actions', 'serverinfo'],
        );
        return {
          success: true,
          sent: timeCommand,
          commands,
          transport: 'rcon',
          output,
          time: Number(body.time),
          progress: progressValue,
        };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/weather',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const type = String(body.type ?? '').trim().toLowerCase();
        const value = Number(body.value);
        const command = buildWeather(type, value);
        const res = await sendRcon(ctx, server, settings, command);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'weather',
          command,
          target: type,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'weather', type, value },
          ['actions', 'serverinfo'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 2000) };
      }),
    });

    // Rates and allowed cvars (validated against the backend allowlist).
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/cvar',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const cvar = String(body.cvar ?? '').trim();
        const command = buildCvar(cvar, body.value);
        const res = await sendRcon(ctx, server, settings, command);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'cvar',
          command,
          target: cvar,
          detail: String(body.value ?? '').slice(0, 128),
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'cvar', cvar, value: String(body.value ?? '') },
          ['actions', 'serverinfo'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 2000) };
      }),
    });

    // ── Oxide / uMod plugins & permissions ─────────────────────────────────

    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/oxide/plugins',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const { output } = await sendRcon(ctx, server, settings, 'oxide.plugins', { timeoutMs: 12_000 });
        const parsed = parseOxidePluginsResponse(output);
        return {
          success: true,
          oxide: parsed.oxide,
          plugins: parsed.plugins.slice(0, 500),
          raw: parsed.oxide ? null : String(parsed.raw || '').slice(0, 300),
        };
      }),
    });

    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/oxide/permissions',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const groupsRes = await sendRcon(ctx, server, settings, buildOxideShow('groups'), { timeoutMs: 12_000 });
        const groupsParsed = parseOxideShow(groupsRes.output);
        if (!groupsParsed.oxide) {
          return {
            success: true,
            oxide: false,
            groups: [],
            permissions: [],
            raw: String(groupsParsed.raw || '').slice(0, 300),
          };
        }
        let permissions = [];
        try {
          const permsRes = await sendRcon(ctx, server, settings, buildOxideShow('perms'), { timeoutMs: 12_000 });
          const permsParsed = parseOxideShow(permsRes.output);
          if (permsParsed.oxide) permissions = permsParsed.items.slice(0, 2000);
        } catch (err) {
          ctx.logger.debug({ err: err?.message, serverId: server.id }, 'Rust Admin oxide.show perms failed');
        }
        return {
          success: true,
          oxide: true,
          groups: groupsParsed.items.slice(0, 200),
          permissions,
        };
      }),
    });

    const assertOxidePresent = (output) => {
      if (isNotFound(output)) throw bad('Oxide/uMod не обнаружен на этом сервере', 409);
    };

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/reload',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const name = normalizePluginName(request.body?.name, { allowWildcard: true });
        const command = buildOxideReload(name);
        const res = await sendRcon(ctx, server, settings, command, { timeoutMs: 20_000 });
        assertOxidePresent(res.output);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'oxide_reload',
          command,
          target: name,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'oxide_reload', name },
          ['actions', 'oxide', 'permissions'],
        );
        return { success: true, sent: command, transport: 'rcon', name, output: String(res.output ?? '').slice(0, 6000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/load',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const name = normalizePluginName(request.body?.name);
        const command = buildOxideLoad(name);
        const res = await sendRcon(ctx, server, settings, command, { timeoutMs: 20_000 });
        assertOxidePresent(res.output);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'oxide_load',
          command,
          target: name,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'oxide_load', name },
          ['actions', 'oxide', 'permissions'],
        );
        return { success: true, sent: command, transport: 'rcon', name, output: String(res.output ?? '').slice(0, 6000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/unload',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const name = normalizePluginName(request.body?.name);
        const command = buildOxideUnload(name);
        const res = await sendRcon(ctx, server, settings, command, { timeoutMs: 20_000 });
        assertOxidePresent(res.output);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'oxide_unload',
          command,
          target: name,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'oxide_unload', name },
          ['actions', 'oxide', 'permissions'],
        );
        return { success: true, sent: command, transport: 'rcon', name, output: String(res.output ?? '').slice(0, 6000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/permission',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const op = String(body.op ?? '').trim().toLowerCase();
        const kind = String(body.kind ?? '').trim().toLowerCase();
        const target = kind === 'group' ? String(body.target ?? '').trim() : normalizeOxideTarget(body.target);
        const permissionRaw = body.permission;
        const command = buildOxideGrant({ op, kind, target, permission: permissionRaw });
        const res = await sendRcon(ctx, server, settings, command);
        assertOxidePresent(res.output);
        const action = op === 'revoke' ? 'oxide_revoke' : 'oxide_grant';
        await recordAction(ctx, {
          serverId: server.id,
          action,
          command,
          target: `${kind}:${target}`,
          detail: String(permissionRaw ?? ''),
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action, kind, target, permission: String(permissionRaw ?? '') },
          ['actions', 'permissions', 'oxide'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 4000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/group',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const op = String(body.op ?? '').trim().toLowerCase();
        const command = buildOxideGroup({ op, name: body.name });
        const res = await sendRcon(ctx, server, settings, command);
        assertOxidePresent(res.output);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'oxide_group',
          command,
          target: String(body.name ?? ''),
          detail: op,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'oxide_group', op, name: String(body.name ?? '') },
          ['actions', 'permissions', 'oxide'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 4000) };
      }),
    });

    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/usergroup',
      preHandler: requireWrite(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        const body = request.body ?? {};
        const op = String(body.op ?? '').trim().toLowerCase();
        const userId = normalizeOxideTarget(body.userId);
        const command = buildOxideUserGroup({ op, userId, group: body.group });
        const res = await sendRcon(ctx, server, settings, command);
        assertOxidePresent(res.output);
        await recordAction(ctx, {
          serverId: server.id,
          action: 'oxide_usergroup',
          command,
          target: userId,
          detail: `${op} ${String(body.group ?? '')}`,
          createdBy: getUserId(ctx, request),
          transport: 'rcon',
        });
        publish(
          ctx, server.id,
          'rust-admin:server-action', 'server-action',
          { serverId: server.id, action: 'oxide_usergroup', op, userId, group: String(body.group ?? '') },
          ['actions', 'permissions', 'oxide'],
        );
        return { success: true, sent: command, transport: 'rcon', output: String(res.output ?? '').slice(0, 4000) };
      }),
    });

    // ── oxidemod.com: plugin pages & update availability ───────────────────

    // Cached results of the oxidemod.com lookup. When the snapshot is older
    // than 24 h (or never taken) and an API key is configured, a background
    // refresh starts; opening the tab otherwise only reads the saved cache.
    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/oxide/updates',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        const configured = Boolean(getOxidemodApiKey(ctx));
        let state = await readOxideServerState(ctx, server.id);
        let scanError = null;
        let scanReady = false;

        if (configured && settings.enabled && !oxideJobs.has(server.id)) {
          if (oxideScanHot(server.id)) {
            // The installed plugin list was read seconds ago; use the saved refs.
            scanReady = true;
          } else {
            // RCON `oxide.plugins` is local and cheap: it detects newly installed plugins.
            // The Oxide API is only contacted below, and only for plugins missing/stale
            // in the shared database.
            try {
              const parsed = await scanOxidePlugins(ctx, server, settings, 8_000);
              await applyOxideScan(ctx, server.id, parsed);
              state = await readOxideServerState(ctx, server.id);
              scanReady = true;
            } catch (err) {
              scanError = err?.message || String(err);
            }
          }
        }

        const assessment = await assessOxideServer(ctx, state);
        if (configured && settings.enabled && scanReady && !oxideJobs.has(server.id) && assessment.stale) {
          const nowMs = Date.now();
          const cooling = Boolean(state.cooldownUntil && Date.parse(state.cooldownUntil) > nowMs);
          if (!cooling) startOxideRefresh(ctx, server.id, state.plugins);
        }
        return oxideUpdatesView(state, assessment, {
          configured,
          running: oxideJobs.has(server.id),
          error: scanError && !state.lastError ? `не удалось получить список плагинов: ${scanError}` : null,
        });
      }),
    });

    // Common "check updates" button: rescans the server's plugins and checks only
    // those missing from the shared database or older than 24 h. Plugins that
    // another server has just checked are reused without API calls.
    ctx.registerRoute({
      method: 'POST',
      url: '/servers/:id/oxide/check-updates',
      preHandler: requireRead(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const settings = await getSettings(ctx, server.id);
        if (!requireServerEnabled(settings, reply)) return;
        if (!getOxidemodApiKey(ctx)) {
          return reply.status(400).send({
            success: false,
            error: 'не задан API-ключ oxidemod.com — укажите его в настройках плагина (oxidemodApiKey)',
          });
        }
        if (!oxideJobs.has(server.id)) {
          // An explicit click retries after a cooldown/error; freshness rules still apply.
          await writeOxideServerState(ctx, server.id, { cooldownUntil: null });
          try {
            const parsed = await scanOxidePlugins(ctx, server, settings, 8_000);
            const refs = await applyOxideScan(ctx, server.id, parsed);
            const state = await readOxideServerState(ctx, server.id);
            const assessment = await assessOxideServer(ctx, state);
            if (assessment.stale) startOxideRefresh(ctx, server.id, refs);
          } catch (err) {
            await writeOxideServerState(ctx, server.id, {
              lastError: `не удалось получить список плагинов: ${err?.message || err}`,
            });
          }
        }
        const fresh = await readOxideServerState(ctx, server.id);
        const assessment = await assessOxideServer(ctx, fresh);
        return oxideUpdatesView(fresh, assessment, {
          configured: true,
          running: oxideJobs.has(server.id),
        });
      }),
    });

    // ── Audit log ──────────────────────────────────────────────────────────

    // GET /servers/:id/actions?user=&action=&search=&from=YYYY-MM-DD&to=YYYY-MM-DD&page=&pageSize=
    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/actions',
      preHandler: requireRead(),
      handler: wrap(async (request) => {
        const server = await loadServer(ctx, request.params.id);
        const q = request.query ?? {};
        const all = await backfillActorNames(
          ctx,
          await ctx.collection('rust_actions').find({ serverId: server.id }, { sort: { createdAt: -1 } }),
        );
        const filtered = applyActionFilters(all, {
          user: q.user, action: q.action, search: q.search, from: q.from, to: q.to,
        });
        // Legacy callers pass only `limit`: treat it as page 1 of that size.
        const pageSize = q.page || q.pageSize
          ? q.pageSize
          : Math.min(100, Math.max(1, Number(q.limit) || 30));
        const page = paginateActions(filtered, q.page || 1, pageSize);
        return {
          success: true,
          actions: page.items,
          total: page.total,
          page: page.page,
          pageSize: page.pageSize,
          users: distinctActors(all),
        };
      }),
    });

    ctx.registerRoute({
      method: 'GET',
      url: '/servers/:id/actions.csv',
      preHandler: requireRead(),
      handler: wrap(async (request, reply) => {
        const server = await loadServer(ctx, request.params.id);
        const q = request.query ?? {};
        const all = await backfillActorNames(
          ctx,
          await ctx.collection('rust_actions').find({ serverId: server.id }, { sort: { createdAt: -1 } }),
        );
        const filtered = applyActionFilters(all, {
          user: q.user, action: q.action, search: q.search, from: q.from, to: q.to,
        }).slice(0, MAX_ACTION_HISTORY);
        const csv = actionsToCsv(filtered);
        return reply
          .header('Content-Type', 'text/csv; charset=utf-8')
          .header('Content-Disposition', `attachment; filename="rust-admin-audit-${server.id}.csv"`)
          .send(csv);
      }),
    });

  },

  async onEnable(ctx) {
    active = true;
    liveCtx = ctx;
    ensureManager();
    idleTracker?.start();
    ctx.logger.info('Rust Admin plugin enabled');
  },

  async onDisable(ctx) {
    active = false;
    try {
      cancelOxideJobs();
      flushAllConsoleBatches(liveCtx, { drop: true });
      idleTracker?.stop();
      manager?.disconnectAll();
    } catch (err) {
      ctx.logger.debug({ err: err?.message }, 'Rust Admin disconnectAll failed on disable');
    }
    ctx.logger.info('Rust Admin plugin disabled');
  },

  async onUnload(ctx) {
    active = false;
    try {
      cancelOxideJobs();
      flushAllConsoleBatches(liveCtx, { drop: true });
      idleTracker?.stop();
      idleTracker = null;
      manager?.disconnectAll({ clearHistory: true });
    } catch (err) {
      ctx.logger.debug({ err: err?.message }, 'Rust Admin disconnectAll failed on unload');
    }
    manager = null;
    liveCtx = null;
    cfgCache.clear();
    ctx.logger.info('Rust Admin plugin unloaded');
  },
};

export default plugin;
