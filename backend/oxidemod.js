/**
 * Rust Admin — oxidemod.com marketplace lookup through the official Oxide API.
 *
 *   API docs : https://oxidemod.com/docs/api
 *   OpenAPI  : https://oxidemod.com/docs/api/openapi.json
 *   Base URL : https://api.oxidemod.com/api/v1
 *   Auth     : Authorization: Bearer <personal API key> (oxidemod.com/account/api-keys)
 *   Public pages: https://oxidemod.com/resources/<slug>
 *
 * The endpoints used here are the catalogue reads of the API:
 *   GET /resources?q=<text>&type=plugin&limit=50        — text search
 *   GET /resources?resource_ids=<id>&resource_ids=<id>  — batch re-check of known resources
 *
 * The API allows 60 requests per minute per key (`ratelimit-limit` header), so
 * `createOxideClient` serialises requests and keeps at least ~1 s between
 * them, and reports HTTP 429 / 401 / 403 as fatal results with a cooldown hint.
 *
 * Pure Node (global fetch), no dependencies. Everything except the client is
 * pure and unit-testable.
 */

export const OXIDEMOD_API_BASE = 'https://api.oxidemod.com/api/v1';
export const OXIDEMOD_SITE_BASE = 'https://oxidemod.com';
/** Results are refreshed at most once per day (24 h). */
export const OXIDEMOD_REFRESH_MS = 24 * 60 * 60 * 1000;
/** 60 requests/min allowed; 1050 ms spacing keeps us at ~57/min. */
export const OXIDEMOD_MIN_INTERVAL_MS = 1050;
export const OXIDEMOD_SEARCH_LIMIT = 50;
export const OXIDEMOD_BATCH_IDS = 50;
/**
 * Cache schema/matcher version. Snapshots produced by an older matcher
 * (v1: authors polluted by the "(12.3s / 2 MB)" stats block) are treated as
 * stale and refreshed automatically after an update.
 */
export const OXIDEMOD_CACHE_VERSION = 2;

/**
 * Lowercase, NFKC, strip everything except letters and digits.
 * "Server Rewards" === "ServerRewards", "Rust-Kits" === "rust kits".
 */
export function normalizeKeyPart(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');
}

/** Cache key for an installed plugin: normalized name + normalized author. */
export function oxidePluginKey(name, author) {
  return `${normalizeKeyPart(name)}|${normalizeKeyPart(author)}`;
}

/** Public page URL of a marketplace resource. */
export function resourcePageUrl(slug) {
  const clean = String(slug ?? '').trim().replace(/^\/+/, '');
  return clean ? `${OXIDEMOD_SITE_BASE}/resources/${encodeURIComponent(clean)}` : null;
}

/**
 * Compare dotted version strings numerically ("2.5.10" > "2.5.9", "1.0" === "1.0.0").
 * Returns 1 when a is newer, -1 when older, 0 when equal.
 */
export function compareVersions(a, b) {
  const parse = (value) => {
    const clean = String(value ?? '').trim().replace(/^v/i, '');
    const [beforeBuild] = clean.split('+');
    const [core, ...preParts] = beforeBuild.split('-');
    const nums = (core || '')
      .split(/[._ ]+/)
      .filter(Boolean)
      .map((part) => {
        const m = part.match(/^(\d+)/);
        return m ? Number.parseInt(m[1], 10) : 0;
      });
    return { nums, pre: preParts.join('-').toLowerCase() };
  };
  const pa = parse(a);
  const pb = parse(b);
  const len = Math.max(pa.nums.length, pb.nums.length);
  for (let i = 0; i < len; i += 1) {
    const x = pa.nums[i] ?? 0;
    const y = pb.nums[i] ?? 0;
    if (x !== y) return x > y ? 1 : -1;
  }
  if (pa.pre === pb.pre) return 0;
  if (!pa.pre) return 1; // release is newer than a pre-release
  if (!pb.pre) return -1;
  return pa.pre > pb.pre ? 1 : -1;
}

/** True when the marketplace version is strictly newer than the installed one. */
export function isUpdateAvailable(remoteVersion, installedVersion) {
  const remote = String(remoteVersion ?? '').trim();
  const installed = String(installedVersion ?? '').trim();
  if (!remote || !installed) return false;
  if (!/\d/.test(remote) || !/\d/.test(installed)) return false;
  return compareVersions(remote, installed) > 0;
}

const AUTHOR_DECORATION_RE = /^(?:developed|created|maintained|updated|originally|original|made|coded|written)\s+by\s+/i;
const AUTHOR_PREFIX_RE = /^(?:by|author|authors|from)\s*:?\s+/i;

/**
 * Candidate author names from an oxide.plugins author string.
 *
 * Rust plugins often list several authors and decorations in [Info]:
 *   "Wolf/lukesprogg/Arainrr/James/Bushhy"
 *   "Vlad-0003 / Orange / rostov114"
 *   "Absolut & killyOu"
 *   "RustPlugin.ru - Developed by Vlad-00003"
 * Returns normalized candidate names (with "Developed by" / "by" prefixes removed).
 */
export function pluginAuthorCandidates(author) {
  const raw = String(author ?? '').trim();
  if (!raw) return [];
  const out = new Set();
  const add = (value) => {
    const clean = String(value ?? '')
      .trim()
      .replace(AUTHOR_DECORATION_RE, '')
      .replace(AUTHOR_PREFIX_RE, '')
      .trim();
    const norm = normalizeKeyPart(clean);
    if (norm) out.add(norm);
  };
  add(raw);
  for (const part of raw.split(/\s*(?:\/|&|,|;|\||\+|\band\b|\s-\s)\s*/i)) add(part);
  return [...out];
}

/**
 * Pick the resource whose NAME and AUTHOR both match the installed plugin.
 * Returns null when nothing matches (such plugins are shown without any
 * oxidemod extras). Name is compared against the plugin title and its file
 * name; author — any of the plugin's declared authors (see
 * pluginAuthorCandidates) against the resource author's username.
 */
export function findMatchingResource(resources, plugin) {
  const pluginNames = new Set(
    [normalizeKeyPart(plugin?.title), normalizeKeyPart(plugin?.name)].filter(Boolean),
  );
  const authorCandidates = new Set(pluginAuthorCandidates(plugin?.author));
  if (pluginNames.size === 0 || authorCandidates.size === 0) return null;
  const matches = (Array.isArray(resources) ? resources : []).filter((r) => {
    if (!r || typeof r !== 'object') return false;
    if (r.type && String(r.type).toLowerCase() !== 'plugin') return false;
    const resName = normalizeKeyPart(r.name);
    const resAuthor = normalizeKeyPart(r.author?.username ?? (typeof r.author === 'string' ? r.author : ''));
    return Boolean(resName) && pluginNames.has(resName) && authorCandidates.has(resAuthor);
  });
  if (matches.length === 0) return null;
  // Several resources with the same name + author: keep the freshest one.
  matches.sort((x, y) => String(y.updated_at ?? '').localeCompare(String(x.updated_at ?? '')));
  return matches[0];
}

/** Compact cache entry for a matched plugin (persisted in `rust_oxidemod`). */
export function buildUpdateEntry(plugin, resource) {
  const latest = resource?.latest_published_version ?? null;
  const author =
    resource?.author && typeof resource.author === 'object'
      ? resource.author.username
      : typeof resource?.author === 'string'
        ? resource.author
        : '';
  const slug = String(resource?.slug ?? '');
  return {
    pluginName: String(plugin?.name ?? ''),
    pluginTitle: String(plugin?.title ?? ''),
    pluginAuthor: String(plugin?.author ?? ''),
    resourceId: String(resource?.id ?? ''),
    slug,
    name: String(resource?.name ?? ''),
    author: String(author ?? ''),
    latestVersion: latest?.semver ? String(latest.semver) : null,
    publishedAt: latest?.published_at ?? null,
    updatedAt: resource?.updated_at ?? null,
    url: resourcePageUrl(slug),
  };
}

function buildQuery(params) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (Array.isArray(value)) {
      for (const v of value) qs.append(key, String(v));
    } else {
      qs.set(key, String(value));
    }
  }
  return qs.toString();
}

/**
 * Paced Oxide API client.
 *
 * Every method resolves to `{ ok: true, resources }` or
 * `{ ok: false, error, status, fatal, retryAfterSec }` — it never throws for
 * HTTP/network problems. `fatal` marks errors that make further requests in
 * the same run pointless: bad key (401/403) and rate limit (429).
 */
export function createOxideClient({
  apiKey,
  fetchImpl,
  minIntervalMs = OXIDEMOD_MIN_INTERVAL_MS,
  timeoutMs = 12_000,
  now = () => Date.now(),
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  userAgent = 'rust-admin-catalyst-plugin/1.1 (Oxide marketplace lookup)',
} = {}) {
  const key = String(apiKey ?? '').trim().replace(/^Bearer\s+/i, '');
  const doFetch = fetchImpl || globalThis.fetch;
  let lastFinishedAt = 0;
  let queue = Promise.resolve();

  function enqueue(task) {
    const run = queue.then(async () => {
      const wait = lastFinishedAt + minIntervalMs - now();
      if (wait > 0) await sleep(wait);
      try {
        return await task();
      } finally {
        lastFinishedAt = now();
      }
    });
    queue = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }

  async function request(pathWithQuery) {
    if (typeof key !== 'string' || key.length === 0) {
      return { ok: false, error: 'не задан API-ключ oxidemod.com', status: 0, fatal: true, retryAfterSec: 0 };
    }
    return enqueue(async () => {
      let res;
      try {
        const init = {
          headers: {
            Authorization: `Bearer ${key}`,
            Accept: 'application/json',
            'User-Agent': userAgent,
          },
        };
        if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
          init.signal = AbortSignal.timeout(timeoutMs);
        }
        res = await doFetch(`${OXIDEMOD_API_BASE}${pathWithQuery}`, init);
      } catch (err) {
        const raw = String(err?.message || err || '');
        const error = /abort|timeout|таймаут/i.test(raw)
          ? 'таймаут запроса к oxidemod.com'
          : `не удалось связаться с oxidemod.com (${raw.slice(0, 120) || 'сетевая ошибка'})`;
        return { ok: false, error, status: 0, fatal: false, retryAfterSec: 0 };
      }

      const retryAfterRaw = res.headers?.get?.('retry-after') ?? '';
      const retryAfterSec = Number.isFinite(Number(retryAfterRaw)) && Number(retryAfterRaw) > 0 ? Math.ceil(Number(retryAfterRaw)) : 0;

      if (res.status === 401 || res.status === 403) {
        return {
          ok: false,
          error: `API-ключ oxidemod.com отклонён (HTTP ${res.status}) — проверьте ключ в настройках плагина`,
          status: res.status,
          fatal: true,
          retryAfterSec: 0,
        };
      }
      if (res.status === 429) {
        return {
          ok: false,
          error: 'превышен лимит запросов к oxidemod.com (60 в минуту) — повторите позже',
          status: 429,
          fatal: true,
          retryAfterSec: retryAfterSec || 60,
        };
      }
      if (!res.ok) {
        return { ok: false, error: `oxidemod.com ответил ошибкой HTTP ${res.status}`, status: res.status, fatal: false, retryAfterSec: 0 };
      }

      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!data || typeof data !== 'object' || data.success === false) {
        return { ok: false, error: 'oxidemod.com вернул неожиданный ответ', status: res.status, fatal: false, retryAfterSec: 0 };
      }
      return { ok: true, resources: Array.isArray(data.resources) ? data.resources : [], data };
    });
  }

  /** Text search among plugin resources. */
  async function searchPlugins(query) {
    const q = String(query ?? '').trim().slice(0, 64);
    if (!q) return { ok: true, resources: [] };
    return request(`/resources?${buildQuery({ q, type: 'plugin', limit: OXIDEMOD_SEARCH_LIMIT })}`);
  }

  /** Batch lookup of known resources by id (repeated `resource_ids`), 50 per request. */
  async function getResourcesByIds(ids) {
    const unique = [...new Set((Array.isArray(ids) ? ids : []).map((id) => String(id ?? '').trim()).filter(Boolean))];
    if (unique.length === 0) return { ok: true, resources: [] };
    const out = [];
    for (let i = 0; i < unique.length; i += OXIDEMOD_BATCH_IDS) {
      const chunk = unique.slice(i, i + OXIDEMOD_BATCH_IDS);
      const r = await request(`/resources?${buildQuery({ resource_ids: chunk, limit: OXIDEMOD_SEARCH_LIMIT })}`);
      if (!r.ok) return r;
      out.push(...r.resources);
    }
    return { ok: true, resources: out };
  }

  return { searchPlugins, getResourcesByIds };
}
