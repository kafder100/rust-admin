/**
 * Rust Admin — RCON target auto-detection.
 *
 * Resolution order (all pure except the optional config-file reader):
 *   host     — manual rconHost, otherwise the server's primary IP
 *   port     — manual rconPort, +rcon.port / RCON_PORT, cfg rcon.port, 28016
 *   password — manual rconPassword, +rcon.password, RCON_PASS / RCON_PASSWORD,
 *              server.cfg / rustserver.cfg (through the panel file tunnel)
 *
 * The password is only ever returned to the backend transport layer; API
 * responses expose the source name, never the secret.
 */

export const DEFAULT_RCON_PORT = 28016;

const IDENTITY_RE = /^[A-Za-z0-9_-]{1,48}$/;

// Known env names first; the predicate scan below covers custom eggs.
const PASSWORD_ENV_KEYS = [
  'RCON_PASS', 'RCON_PASSWORD', 'RCONPASS', 'RCON_PASSWD', 'RCON_SECRET',
  'WEBRCON_PASS', 'WEBRCON_PASSWORD', 'RCON_PASS_WORD',
];
const PORT_ENV_KEYS = ['RCON_PORT', 'RCONPORT', 'RCON_PORT_NUMBER', 'WEBRCON_PORT'];
const HOST_ENV_KEYS = ['RCON_HOST', 'RCON_IP', 'RCON_ADDRESS', 'WEBRCON_HOST'];
const PASSWORD_KEY_RE = /(PASS|PWD)/i;
const PORT_KEY_RE = /PORT/i;
const HOST_KEY_RE = /(HOST|ADDR|IP$|_IP|IP_)/i;
// Keys that mention RCON + PASSWORD but are not the password itself.
const NOT_A_SECRET_KEY_RE = /(PORT|HOST|ENABLE|DISABLED?|URL|PATH|FILE|ARGS|FLAGS|LENGTH|MIN|MAX)/i;

/** Upper-case environment map; non-string values are stringified. Accepts a JSON string too. */
export function normalizeEnv(env) {
  let source = env;
  if (typeof source === 'string') {
    try {
      source = JSON.parse(source);
    } catch {
      source = null;
    }
  }
  const out = {};
  if (!source || typeof source !== 'object' || Array.isArray(source)) return out;
  for (const [key, value] of Object.entries(source)) {
    if (value === undefined || value === null || typeof value === 'object') continue;
    const name = String(key).trim().toUpperCase();
    if (name) out[name] = String(value);
  }
  return out;
}

/** First non-empty value from the known keys, then from keys matching the predicate. */
function findEnvValue(envMap, keys, predicate = null) {
  for (const key of keys) {
    const v = envMap[key];
    if (typeof v === 'string' && v.trim() !== '') return v;
  }
  if (predicate) {
    for (const [key, value] of Object.entries(envMap)) {
      if (key === 'TEMPLATE_IMAGE' || key === 'CATALYST_NETWORK_IP') continue;
      if (predicate(key) && typeof value === 'string' && value.trim() !== '') return value;
    }
  }
  return '';
}

const isPasswordKey = (key) => /RCON/i.test(key) && PASSWORD_KEY_RE.test(key) && !NOT_A_SECRET_KEY_RE.test(key);
const isPortKey = (key) => /RCON/i.test(key) && PORT_KEY_RE.test(key) && !/HOST|PATH|FILE|PROTO/i.test(key);
const isHostKey = (key) => /RCON/i.test(key) && HOST_KEY_RE.test(key) && !/PORT|PASS/i.test(key);

/** Replace Pterodactyl-style {{VAR}} placeholders with environment values. */
export function substituteVars(text, env) {
  const map = normalizeEnv(env);
  return String(text ?? '').replace(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g, (_, name) => map[String(name).toUpperCase()] ?? '');
}

/** Split a startup command into tokens, honouring single/double quotes. */
export function tokenizeCommand(text) {
  const source = String(text ?? '');
  const tokens = [];
  let token = '';
  let inToken = false;
  let quote = null;
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else if (ch === '\\' && i + 1 < source.length) {
        i += 1;
        token += source[i];
      } else {
        token += ch;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      inToken = true;
      continue;
    }
    if (/\s/.test(ch)) {
      if (inToken) {
        tokens.push(token);
        token = '';
        inToken = false;
      }
      continue;
    }
    if (ch === '\\' && i + 1 < source.length) {
      i += 1;
      token += source[i];
      inToken = true;
      continue;
    }
    token += ch;
    inToken = true;
  }
  if (inToken) tokens.push(token);
  return tokens;
}

/**
 * Strip shell/JSON quoting from a startup parameter value.
 *
 * Some eggs pass values as escaped quotes (`+rcon.password \"{{RCON_PASS}}\"`
 * in the Rust DepotDownloader egg); after substitution the token still carries
 * the quote characters (`"secret"`), which must not become part of the value.
 */
const QUOTE_WRAPPERS = ['\\\\"', "\\\\'", '\\"', "\\'", '"', "'"];
export function unquoteStartupValue(value) {
  let v = String(value ?? '').trim();
  for (let pass = 0; pass < 4; pass += 1) {
    let changed = false;
    for (const q of QUOTE_WRAPPERS) {
      if (v.length >= q.length * 2 && v.startsWith(q) && v.endsWith(q)) {
        v = v.slice(q.length, v.length - q.length).trim();
        changed = true;
      }
    }
    if (!changed) break;
  }
  return v;
}

/**
 * Extract `+key value` startup parameters (lower-cased keys). Handles quoted
 * values, {{VAR}} placeholders and repeated keys (last one wins). Values are
 * unquoted so `\"secret\"`, `"secret"` and `secret` all yield `secret`.
 */
export function extractStartupParams(startupCommand, env) {
  const params = {};
  const tokens = tokenizeCommand(substituteVars(startupCommand, env));
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (!token.startsWith('+') || token.length < 2) continue;
    const key = token.slice(1).toLowerCase();
    const next = tokens[i + 1];
    if (next === undefined || (next.startsWith('+') && /^\+[A-Za-z]/.test(next))) {
      params[key] = '';
      continue;
    }
    params[key] = unquoteStartupValue(next);
    i += 1;
  }
  return params;
}

function cleanPlaceholder(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  if (/\{\{[^}]*\}\}/.test(raw)) return '';
  return raw;
}

/** Parse an integer port from a number or string, or return null. */
export function parsePort(value) {
  if (value === undefined || value === null || value === '') return null;
  const n = Number(String(value).trim());
  if (!Number.isInteger(n) || n < 1 || n > 65535) return null;
  return n;
}

/**
 * Parse a Rust server.cfg-style file into a lower-cased key → value map.
 * Supports quoted values, escaped quotes and // or # comment lines.
 */
export function parseCfgPairs(text) {
  const pairs = {};
  const lines = String(text ?? '').replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('//') || line.startsWith('#')) continue;
    const m = line.match(/^([A-Za-z0-9_.-]+)\s+(.*)$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const rest = m[2].trim();
    let value;
    let after = '';
    if (rest.startsWith('"') || rest.startsWith("'")) {
      const quote = rest[0];
      let out = '';
      let i = 1;
      for (; i < rest.length; i += 1) {
        const ch = rest[i];
        if (ch === '\\' && i + 1 < rest.length) {
          i += 1;
          out += rest[i];
          continue;
        }
        if (ch === quote) break;
        out += ch;
      }
      value = out;
      after = rest.slice(Math.min(i + 1, rest.length)).trim();
    } else {
      const noComment = rest.replace(/\s+(?:\/\/|#).*$/, '');
      const idx = noComment.search(/\s/);
      value = idx === -1 ? noComment : noComment.slice(0, idx);
      after = idx === -1 ? '' : noComment.slice(idx).trim();
    }
    // Ignore trailing comments; a non-comment trailing token means this line
    // is not a simple key/value pair (e.g. a command with arguments).
    if (after && !after.startsWith('//') && !after.startsWith('#')) continue;
    pairs[key] = value;
  }
  return pairs;
}

/** Pull RCON password/port out of a Rust server.cfg / rustserver.cfg text. */
export function parseCfgRcon(text) {
  const pairs = parseCfgPairs(text);
  const passwordRaw = pairs['rcon.password'] ?? pairs['rcon_password'] ?? '';
  const password = String(passwordRaw || '').trim() ? String(passwordRaw) : '';
  const port = parsePort(pairs['rcon.port'] ?? pairs['rcon_port']);
  return { password: password || null, port };
}

/**
 * Resolve everything detectable without a file tunnel.
 * Returns `{ host, hostError, port, portSource, portExplicit, password,
 * source, identity, cfgPaths }`.
 */
export function resolveRconStatic(server, settings = {}) {
  const env = normalizeEnv(server?.environment);
  const startup = extractStartupParams(server?.startupCommand, env);
  // Names (never values) of RCON-related env variables, for the transport card.
  const envKeys = Object.keys(env).filter((k) => /RCON/i.test(k)).sort().slice(0, 24);

  // Port: manual > +rcon.port > RCON_PORT > default 28016.
  const manualPort = parsePort(settings.rconPort);
  const startupPort = parsePort(cleanPlaceholder(startup['rcon.port']));
  const envPortValue = findEnvValue(env, PORT_ENV_KEYS, isPortKey);
  const envPort = parsePort(envPortValue);
  let port = DEFAULT_RCON_PORT;
  let portSource = 'default';
  let portExplicit = false;
  if (manualPort) {
    port = manualPort;
    portSource = 'manual';
    portExplicit = true;
  } else if (startupPort) {
    port = startupPort;
    portSource = 'startup';
    portExplicit = true;
  } else if (envPort) {
    port = envPort;
    portSource = 'env';
    portExplicit = true;
  }

  // Password source: manual > startup command > environment.
  const manualPassword = typeof settings.rconPassword === 'string' ? settings.rconPassword : '';
  const startupPassword = cleanPlaceholder(startup['rcon.password']);
  // Env values may be quoted by the panel's variable editor — strip wrapping quotes.
  const envPassword = unquoteStartupValue(findEnvValue(env, PASSWORD_ENV_KEYS, isPasswordKey).trim());
  let password = '';
  let source = null;
  if (manualPassword) {
    password = manualPassword;
    source = 'manual';
  } else if (startupPassword) {
    password = startupPassword;
    source = 'startup';
  } else if (envPassword) {
    password = envPassword;
    source = 'env';
  }

  // Server identity controls where Rust writes server.cfg.
  const identityRaw = cleanPlaceholder(startup['server.identity'] ?? startup['server.identitydir']);
  const identity = IDENTITY_RE.test(identityRaw) ? identityRaw : 'rust';
  const cfgPaths = [
    `server/${identity}/cfg/server.cfg`,
    `server/${identity}/server.cfg`,
    'rustserver.cfg',
    'server.cfg',
  ];

  // Host: manual override, otherwise the server's primary allocation IP, then RCON_HOST/RCON_IP env aliases.
  const envHost = unquoteStartupValue(findEnvValue(env, HOST_ENV_KEYS, isHostKey).trim());
  const host = String(settings.rconHost || server?.primaryIp || envHost || '').trim();
  let hostError = null;
  const bareHost = host.replace(/^\[|\]$/g, '');
  if (!host) {
    hostError = 'не указан адрес для RCON: у сервера нет основного IP — задайте rconHost в настройках вкладки или переменную RCON_HOST в окружении сервера';
  } else if (bareHost === '0.0.0.0' || bareHost === '::' || bareHost === '') {
    hostError = 'адрес сервера 0.0.0.0 недоступен для RCON — укажите rconHost (или RCON_HOST в окружении) в настройках вкладки';
  }

  return {
    host,
    hostError,
    port,
    portSource,
    portExplicit,
    password,
    source,
    identity,
    cfgPaths,
    startup,
    env,
    envKeys,
  };
}

/**
 * Full target resolution. `readFile(path)` is optional (file tunnel); it must
 * resolve to a UTF-8 string or null when the file does not exist.
 *
 * Returns `{ available, reason?, target?, identity }`; target is
 * `{ host, port, password, source, portSource, cfgPath }`.
 */
export async function resolveRconTarget(server, settings = {}, { readFile = null } = {}) {
  const base = resolveRconStatic(server, settings);
  const envKeys = base.envKeys ?? [];
  const rconWeb = String(base.startup['rcon.web'] ?? '').trim().toLowerCase();
  if (['false', '0', 'off', 'no'].includes(rconWeb)) {
    return {
      available: false,
      reason: 'WebRCON отключён в команде запуска (+rcon.web false) — включите +rcon.web true и перезапустите сервер',
      identity: base.identity,
      envKeys,
    };
  }
  if (base.hostError) {
    return { available: false, reason: base.hostError, identity: base.identity, envKeys };
  }
  if (base.password) {
    return {
      available: true,
      identity: base.identity,
      envKeys,
      target: {
        host: base.host,
        port: base.port,
        password: base.password,
        source: base.source,
        portSource: base.portSource,
        cfgPath: null,
      },
    };
  }

  if (typeof readFile === 'function') {
    for (const path of base.cfgPaths) {
      let text = null;
      try {
        text = await readFile(path);
      } catch {
        text = null;
      }
      if (!text) continue;
      const cfg = parseCfgRcon(text);
      if (!cfg.password) continue;
      const useCfgPort = !base.portExplicit && cfg.port;
      return {
        available: true,
        identity: base.identity,
        envKeys,
        target: {
          host: base.host,
          port: useCfgPort ? cfg.port : base.port,
          password: cfg.password,
          source: 'server.cfg',
          portSource: useCfgPort ? 'server.cfg' : base.portSource,
          cfgPath: path,
        },
      };
    }
  }

  return {
    available: false,
    reason:
      'не найден пароль RCON: проверены ручные настройки, команда запуска (+rcon.password), переменные окружения ' +
      '(RCON_PASS / RCON_PASSWORD) и server.cfg. Задайте переменную RCON_PASS в переменных сервера (яйцо) или укажите ' +
      'пароль вручную в настройках вкладки',
    identity: base.identity,
    envKeys,
  };
}

/** Human-readable source labels for transport API responses. */
export function sourceLabel(source) {
  switch (source) {
    case 'manual': return 'ручные настройки';
    case 'startup': return 'команда запуска';
    case 'env': return 'переменные окружения';
    case 'server.cfg': return 'server.cfg';
    case 'default': return 'по умолчанию';
    default: return 'неизвестно';
  }
}
