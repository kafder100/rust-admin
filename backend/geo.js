/**
 * Rust Admin — определение страны игрока по IP (для колонки «Страна»).
 *
 * Используется официальный публичный HTTP API ipwho.is (https://ipwho.is):
 *   GET https://ipwho.is/<ip>?lang=ru&fields=success,message,country,country_code,flag
 * Бесплатный тариф не требует ключа и допускает 1000 запросов в сутки на IP
 * клиента, поэтому результаты кэшируются в коллекции `rust_geoip` на 7 дней
 * (отрицательные ответы — на сутки). Запросы идут с ограничением параллельности.
 *
 * Чистый Node (global fetch), без зависимостей. Хелперы чистые и тестируемые.
 */

export const IPWHO_BASE = 'https://ipwho.is';
export const GEO_OK_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const GEO_NULL_TTL_MS = 24 * 60 * 60 * 1000;
export const GEO_CONCURRENCY = 5;

/**
 * Достать IP из строки адреса Rust `playerlist` ("1.2.3.4:5555",
 * "[2001:db8::1]:5555", "2001:db8::1"). Возвращает null для мусора.
 */
export function extractIp(address) {
  let s = String(address ?? '').trim();
  if (!s) return null;
  if (s.startsWith('[')) {
    const end = s.indexOf(']');
    if (end > 1) s = s.slice(1, end);
  } else {
    const colons = (s.match(/:/g) || []).length;
    if (colons === 1) s = s.slice(0, s.indexOf(':'));
  }
  s = s.trim().replace(/%.*$/, ''); // IPv6 zone id (%eth0)
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(s)) {
    const parts = s.split('.').map(Number);
    return parts.every((n) => n >= 0 && n <= 255) ? parts.join('.') : null;
  }
  if (s.includes(':') && /^[0-9a-fA-F:.]+$/.test(s) && /[0-9a-fA-F]/.test(s)) {
    return s.toLowerCase();
  }
  return null;
}

/** Публичный ли IP (локальные, приватные и служебные диапазоны не проверяем). */
export function isPublicIp(ip) {
  const s = String(ip ?? '').trim().toLowerCase();
  if (!s) return false;
  if (s.includes('.')) {
    const p = s.split('.').map(Number);
    if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
    if (p[0] === 0 || p[0] === 10 || p[0] === 127) return false;
    if (p[0] === 100 && p[1] >= 64 && p[1] <= 127) return false; // CGNAT
    if (p[0] === 169 && p[1] === 254) return false; // link-local
    if (p[0] === 172 && p[1] >= 16 && p[1] <= 31) return false;
    if (p[0] === 192 && p[1] === 168) return false;
    if (p[0] === 192 && p[1] === 0 && p[2] === 2) return false; // TEST-NET-1
    if (p[0] === 198 && (p[1] === 18 || p[1] === 19)) return false; // benchmarking
    if (p[0] === 198 && p[1] === 51 && p[2] === 100) return false; // TEST-NET-2
    if (p[0] === 203 && p[1] === 0 && p[2] === 113) return false; // TEST-NET-3
    if (p[0] >= 224) return false; // multicast / reserved / broadcast
    return true;
  }
  if (!s.includes(':')) return false;
  if (s === '::' || s === '::1') return false;
  if (/^fe[89ab]/.test(s)) return false; // link-local
  if (/^f[cd]/.test(s)) return false; // unique local
  if (s.startsWith('ff')) return false; // multicast
  if (s.startsWith('::ffff:')) return isPublicIp(s.slice(7));
  if (s.startsWith('2001:db8:')) return false; // documentation
  return true;
}

/** Флаг-эмодзи из ISO 3166-1 alpha-2 (🇷🇺 для "RU"). */
export function flagEmoji(countryCode) {
  const code = String(countryCode ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return '';
  return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

/** SVG-флаг с CDN ipwho.is (на Windows эмодзи-флаги не отображаются в браузере). */
export function flagUrlFor(countryCode) {
  const code = String(countryCode ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return null;
  return `https://cdn.ipwhois.io/flags/${code.toLowerCase()}.svg`;
}

/** Разобрать ответ ipwho.is. */
export function parseGeoPayload(data) {
  if (!data || typeof data !== 'object') {
    return { ok: false, error: 'ipwho.is вернул некорректный ответ' };
  }
  if (data.success === false) {
    return { ok: true, geo: null, message: String(data.message ?? '') || 'IP не определён' };
  }
  const countryCode = String(data.country_code ?? '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(countryCode)) {
    return { ok: true, geo: null, message: 'страна не определена' };
  }
  const country = String(data.country ?? '').trim() || countryCode;
  const flag = String(data.flag?.emoji ?? '').trim() || flagEmoji(countryCode);
  const flagUrl = String(data.flag?.img ?? '').trim() || flagUrlFor(countryCode);
  return { ok: true, geo: { countryCode, country, flag, flagUrl } };
}

/**
 * Клиент ipwho.is с ограничением параллельности запросов.
 * lookupIps(ips) → Map<ip, { ok, geo|null, message?, error?, fatal?, retryAfterSec? }>.
 */
export function createGeoClient({
  fetchImpl,
  timeoutMs = 4000,
  concurrency = GEO_CONCURRENCY,
  userAgent = 'rust-admin-catalyst-plugin/1.4 (player country lookup)',
} = {}) {
  const doFetch = fetchImpl || globalThis.fetch;

  async function lookupIp(ip) {
    let res;
    try {
      const init = { headers: { Accept: 'application/json', 'User-Agent': userAgent } };
      if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
        init.signal = AbortSignal.timeout(timeoutMs);
      }
      const qs = 'lang=ru&fields=success,message,country,country_code,flag';
      res = await doFetch(`${IPWHO_BASE}/${encodeURIComponent(ip)}?${qs}`, init);
    } catch (err) {
      const raw = String(err?.message || err || '');
      return {
        ok: false,
        error: /abort|timeout|таймаут/i.test(raw)
          ? 'таймаут запроса к ipwho.is'
          : `не удалось связаться с ipwho.is (${raw.slice(0, 100) || 'сетевая ошибка'})`,
      };
    }
    const retryRaw = res.headers?.get?.('retry-after') ?? '';
    const retryAfterSec =
      Number.isFinite(Number(retryRaw)) && Number(retryRaw) > 0 ? Math.ceil(Number(retryRaw)) : 0;
    if (res.status === 429) {
      return {
        ok: false,
        fatal: true,
        retryAfterSec: retryAfterSec || 3600,
        error: 'превышен лимит запросов ipwho.is (1000 в сутки) — геолокация временно недоступна',
      };
    }
    if (res.status === 404) return { ok: true, geo: null, message: 'IP не найден' };
    if (!res.ok) return { ok: false, error: `ipwho.is ответил HTTP ${res.status}`, status: res.status };
    let data;
    try {
      data = await res.json();
    } catch {
      return { ok: false, error: 'ipwho.is вернул некорректный ответ' };
    }
    return parseGeoPayload(data);
  }

  async function lookupIps(ips) {
    const list = [...new Set((Array.isArray(ips) ? ips : []).map((x) => String(x ?? '').trim()).filter(Boolean))];
    const out = new Map();
    let idx = 0;
    const worker = async () => {
      while (idx < list.length) {
        const ip = list[idx++];
        out.set(ip, await lookupIp(ip));
      }
    };
    const n = Math.max(1, Math.min(Number(concurrency) || 1, list.length || 1));
    await Promise.all(Array.from({ length: n }, () => worker()));
    return out;
  }

  return { lookupIp, lookupIps };
}
