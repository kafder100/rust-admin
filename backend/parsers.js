/**
 * Rust Admin — pure parsers for WebRCON text responses.
 * No ctx / network dependencies, so they can be unit-tested.
 */

/** Rust's answer when a command does not exist (e.g. Oxide not installed). */
export const NOT_FOUND_RE =
  /command\b[^\n]{0,80}\bnot found|command not found|unknown command|invalid command|no such command|unrecognized command/i;

export function isNotFound(text) {
  return NOT_FOUND_RE.test(String(text ?? ''));
}

export function looksJson(text) {
  const t = String(text ?? '').trim();
  return (t.startsWith('{') && t.endsWith('}')) || (t.startsWith('[') && t.endsWith(']'));
}

/** Tolerant JSON parse: trims, strips BOM and tolerates leading/trailing log noise. */
export function parseJsonLoose(text) {
  let t = String(text ?? '').replace(/^\uFEFF/, '').trim();
  if (!t) return null;
  try {
    return JSON.parse(t);
  } catch {
    /* try harder below */
  }
  const starts = [t.indexOf('{'), t.indexOf('[')].filter((i) => i >= 0);
  if (starts.length === 0) return null;
  const start = Math.min(...starts);
  const open = t[start];
  const close = open === '{' ? '}' : ']';
  const end = t.lastIndexOf(close);
  if (end <= start) return null;
  t = t.slice(start, end + 1);
  try {
    return JSON.parse(t);
  } catch {
    return null;
  }
}

/** Case-insensitive property lookup (Rust field casing varies slightly). */
export function pick(obj, ...keys) {
  if (!obj || typeof obj !== 'object') return undefined;
  for (const key of keys) {
    if (obj[key] !== undefined) return obj[key];
  }
  const lower = new Map(Object.keys(obj).map((k) => [k.toLowerCase(), k]));
  for (const key of keys) {
    const actual = lower.get(String(key).toLowerCase());
    if (actual !== undefined) return obj[actual];
  }
  return undefined;
}

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

/** Parse the JSON returned by `serverinfo`; throws a descriptive error otherwise. */
export function parseServerInfo(text) {
  if (isNotFound(text)) throw new Error('команда serverinfo недоступна на этом сервере');
  const obj = parseJsonLoose(text);
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    throw new Error('сервер вернул некорректный ответ serverinfo');
  }
  return {
    hostname: String(pick(obj, 'Hostname', 'Name') ?? ''),
    maxPlayers: toNumber(pick(obj, 'MaxPlayers'), 0),
    players: toNumber(pick(obj, 'Players'), 0),
    queued: toNumber(pick(obj, 'Queued'), 0),
    joining: toNumber(pick(obj, 'Joining'), 0),
    entityCount: toNumber(pick(obj, 'EntityCount'), 0),
    gameTime: String(pick(obj, 'GameTime') ?? ''),
    uptime: toNumber(pick(obj, 'Uptime'), 0),
    map: String(pick(obj, 'Map') ?? ''),
    framerate: toNumber(pick(obj, 'Framerate', 'FPS', 'Fps'), 0),
    memory: toNumber(pick(obj, 'Memory'), 0),
    memoryUsageSystem: toNumber(pick(obj, 'MemoryUsageSystem'), 0),
    collections: toNumber(pick(obj, 'Collections'), 0),
    networkIn: toNumber(pick(obj, 'NetworkIn'), 0),
    networkOut: toNumber(pick(obj, 'NetworkOut'), 0),
    restarting: Boolean(pick(obj, 'Restarting')),
    saveCreatedTime: String(pick(obj, 'SaveCreatedTime') ?? ''),
    version: toNumber(pick(obj, 'Version'), 0),
    protocol: String(pick(obj, 'Protocol') ?? ''),
    raw: obj,
  };
}

/**
 * Parse `playerlist` JSON into a stable player shape.
 * Returns [] for an empty response; throws for non-JSON output.
 */
export function parsePlayerList(text) {
  const rawText = String(text ?? '').trim();
  if (!rawText) return [];
  if (isNotFound(rawText)) throw new Error('команда playerlist недоступна на этом сервере');
  const json = parseJsonLoose(rawText);
  if (json === null) throw new Error('сервер вернул некорректный ответ playerlist');
  const list = Array.isArray(json)
    ? json
    : Array.isArray(pick(json, 'Players', 'players'))
      ? pick(json, 'Players', 'players')
      : Array.isArray(pick(json, 'Data', 'data'))
        ? pick(json, 'Data', 'data')
        : null;
  if (!list) throw new Error('сервер вернул неожиданный формат playerlist');
  const players = [];
  for (const entry of list) {
    if (!entry || typeof entry !== 'object') continue;
    const steamId = String(pick(entry, 'SteamID', 'SteamId', 'steamId', 'UserId') ?? '').trim();
    if (!steamId) continue;
    players.push({
      steamId,
      ownerSteamId: String(pick(entry, 'OwnerSteamID', 'OwnerSteamId') ?? ''),
      name: String(pick(entry, 'DisplayName', 'Name', 'Username') ?? '').trim(),
      ping: Math.round(toNumber(pick(entry, 'Ping'), 0)),
      address: String(pick(entry, 'Address', 'Ip') ?? ''),
      connectedSeconds: Math.round(toNumber(pick(entry, 'ConnectedSeconds', 'Connected'), 0)),
      health: toNumber(pick(entry, 'Health', 'Hp'), 0),
    });
  }
  return players;
}

/** Tokenise a quoted line (used by banlistex output). */
function splitQuoted(line) {
  const out = [];
  const re = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|(\S+)/g;
  let m;
  while ((m = re.exec(String(line ?? ''))) !== null) {
    const value = m[1] !== undefined ? m[1].replace(/\\"/g, '"') : m[2] !== undefined ? m[2] : m[3];
    out.push(value);
  }
  return out;
}

/**
 * Parse Rust `banlistex` text. Lines look like:
 *   1 76561198011112222 "Name" "Reason" -1
 * where the last field is -1 for a permanent ban or a Unix expiry time.
 * Also tolerates the shorter SteamID-first form without the row number.
 */
export function parseBanList(text) {
  const rawText = String(text ?? '').trim();
  if (!rawText || isNotFound(rawText)) return [];
  const bans = [];
  for (const line of rawText.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const tokens = splitQuoted(line);
    if (tokens.length < 4) continue;
    let steamId = tokens[0];
    let name;
    let reason;
    let expiryRaw;
    if (/^\d+$/.test(tokens[0]) && /^\d{17}$/.test(tokens[1] || '')) {
      steamId = tokens[1];
      name = tokens[2] ?? '';
      reason = tokens[3] ?? '';
      expiryRaw = tokens[4];
    } else if (/^\d{17}$/.test(tokens[0])) {
      name = tokens[1] ?? '';
      reason = tokens[2] ?? '';
      expiryRaw = tokens[3];
    } else {
      continue;
    }
    const expiry = Number(expiryRaw);
    const permanent = !Number.isFinite(expiry) || expiry <= 0;
    let expiresAt = null;
    if (!permanent) {
      const ms = expiry > 1e12 ? expiry : expiry * 1000;
      const d = new Date(ms);
      if (Number.isFinite(d.getTime())) expiresAt = d.toISOString();
    }
    bans.push({
      steamId,
      name: String(name ?? '').trim(),
      reason: String(reason ?? '').trim(),
      permanent: permanent || !expiresAt,
      expiresAt,
      raw: line.trim(),
    });
  }
  return bans;
}

/** Parse a live WebRCON Chat frame payload. Returns null when it is not a chat message. */
export function parseChatMessage(text) {
  let obj;
  try {
    obj = JSON.parse(String(text ?? ''));
  } catch {
    return null;
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return null;
  if (pick(obj, 'Message', 'message') === undefined) return null;
  const channel = toNumber(pick(obj, 'Channel', 'channel'), 0);
  const time = toNumber(pick(obj, 'Time', 'time'), NaN);
  return {
    channel,
    message: String(pick(obj, 'Message', 'message') ?? ''),
    userId: String(pick(obj, 'UserId', 'UserID', 'userId', 'SteamId') ?? ''),
    username: String(pick(obj, 'Username', 'UserName', 'username', 'Name') ?? ''),
    color: pick(obj, 'Color', 'color') != null ? String(pick(obj, 'Color', 'color')) : null,
    time: Number.isFinite(time) ? time : null,
  };
}

/** `oxide.version` → { oxide, version, raw }. Non-Oxide servers report command-not-found. */
export function parseOxideVersion(text) {
  const raw = String(text ?? '').trim();
  if (!raw || isNotFound(raw)) return { oxide: false, version: null, raw: raw.slice(0, 300) };
  let version = null;
  const m = raw.match(/(?:Oxide|uMod)(?:\.Rust)?\s+Version:\s*([^\s]+)/i);
  if (m) {
    version = m[1];
  } else if (/(?:Oxide|uMod)/i.test(raw) && /\bVersion[: ]/i.test(raw)) {
    const v = raw.match(/\bVersion:\s*([^\s]+)/i);
    version = v ? v[1] : null;
  }
  if (!version && !/(?:Oxide|uMod)/i.test(raw)) return { oxide: false, version: null, raw: raw.slice(0, 300) };
  return { oxide: true, version: version || 'unknown', raw: raw.slice(0, 300) };
}

/**
 * Parse the output of `oxide.plugins` (uMod / Oxide 2.x, see RustCommands.PluginsCommand):
 *
 *   Listing 4 plugins:
 *     01 "Admin Radar" (5.4.3) by nivex (1.22s / 2 MB) - AdminRadar.cs
 *     02 "Kits" (4.1.0) by k1lly0u (0.05s / 1.20 MB) - Kits.cs
 *     03 OldPlugin - Unloaded
 *     04 BrokenPlugin - Failed to compile:
 *   BrokenPlugin.cs(10,20): error CS1002: ; expected
 *
 * Loaded plugins carry title/version/author and status "loaded". Files present
 * on disk but not running are listed as "<Name> - Unloaded" (status "unloaded")
 * or "<Name> - <loader error>" (status "error", the message may span lines).
 */
export function parseOxidePluginsResponse(text) {
  const raw = String(text ?? '').trim();
  if (isNotFound(raw)) return { oxide: false, plugins: [], raw };
  const plugins = [];
  let current = null; // last non-loaded entry that may receive multi-line error lines
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (/^\s*Listing\s+\d+\s+plugins?:\s*$/i.test(line)) {
      current = null;
      continue;
    }
    // Loaded plugin: 01 "Admin Radar" (5.4.3) by nivex (1.22s / 2 MB) - AdminRadar.cs
    // The trailing "(<time>s / <memory>)" stats block is optional (older builds print
    // only "(<time>s)" or nothing), and it must never leak into the author field.
    let m = line.match(
      /^\s*(\d+)\s+"?([^"]*?)"?\s+\(([^)]*)\)\s+by\s+(.+?)(?:\s+\((\d+(?:\.\d+)?)\s*s(?:\s*\/\s*[^)]*)?\))?\s+-\s+(\S+)\s*$/,
    );
    if (m) {
      const file = m[6];
      plugins.push({
        index: Number(m[1]),
        name: file.replace(/\.cs$/i, ''),
        title: String(m[2] || file.replace(/\.cs$/i, '')).trim(),
        version: String(m[3] ?? '').trim(),
        author: String(m[4] ?? '').trim(),
        durationSeconds: m[5] !== undefined ? Number(m[5]) : null,
        file,
        status: 'loaded',
        error: null,
      });
      current = null;
      continue;
    }
    // Very old loaded format without version/author parentheses: 01 "Name" - Name.cs
    m = line.match(/^\s*(\d+)\s+"?([^"]*?)"?\s+-\s+(\S+)\s*$/);
    if (m && /\.(?:cs|dll)$/i.test(m[3])) {
      const file = m[3];
      const base = file.replace(/\.[^.]+$/, '');
      plugins.push({
        index: Number(m[1]),
        name: base,
        title: String(m[2] || base).trim(),
        version: '',
        author: '',
        durationSeconds: null,
        file,
        status: 'loaded',
        error: null,
      });
      current = null;
      continue;
    }
    // Not running: 02 PluginName - Unloaded  or  03 PluginName - <error message>.
    m = line.match(/^\s*(\d+)\s+(.+?)\s+-\s+(.*\S)\s*$/);
    if (m) {
      const name = String(m[2] ?? '').trim().replace(/^"|"$/g, '');
      const reason = String(m[3] ?? '').trim();
      const unloaded = /^unloaded$/i.test(reason);
      const entry = {
        index: Number(m[1]),
        name,
        title: name,
        version: '',
        author: '',
        durationSeconds: null,
        file: `${name}.cs`,
        status: unloaded ? 'unloaded' : 'error',
        error: unloaded ? null : reason,
      };
      plugins.push(entry);
      current = unloaded ? null : entry;
      continue;
    }
    // Continuation line of a multi-line loader/compiler error.
    if (current && current.status === 'error') {
      const extra = line.trim();
      if (extra) current.error = current.error ? `${current.error}\n${extra}` : extra;
    }
  }
  return { oxide: true, plugins, raw };
}

function splitListOutput(text) {
  const lines = String(text ?? '').split(/\r?\n/);
  const items = [];
  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (!line) continue;
    line = line.replace(/^(?:Groups|Permissions|Perms)\s*:\s*/i, '');
    // Drop a leading "N. " list counter if a framework version prints one.
    line = line.replace(/^\d+[.)]\s+/, '');
    for (const part of line.split(/[,\n]+/)) {
      const item = part.trim().replace(/^["']|["']$/g, '');
      if (!item) continue;
      if (/^(?:Groups|Permissions|Perms)\s*:$/i.test(item)) continue;
      items.push(item);
    }
  }
  return [...new Set(items)];
}

/** Parse the groups / permissions list printed by `oxide.show`. */
export function parseOxideShow(text) {
  const raw = String(text ?? '').trim();
  if (isNotFound(raw)) return { oxide: false, items: [], raw };
  return { oxide: true, items: splitListOutput(raw), raw: raw.slice(0, 20000) };
}
