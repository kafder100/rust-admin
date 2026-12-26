/**
 * Rust Admin — проверка игроков в публичном бан-листе rust-admin.ru.
 *
 * Официальный JSON API rust-admin.ru (GET https://api.rust-admin.ru/api/services/public/bans)
 * требует публичный API-ключ, поэтому здесь используется официальная публичная страница
 * поиска https://rust-admin.ru/ban-list?q=<SteamID>&status=active (без ключа).
 * Страница — Next.js с потоковой отдачей HTML (Suspense-шаблоны S:* / B:* / P:*),
 * поэтому перед разбором потоковые блоки собираются в цельный HTML, а строки таблицы
 * читаются по колонкам: Проект | Игрок | Событие / причина | Проверял | Статус | Дата.
 *
 * Чистый Node (global fetch), без зависимостей. Хелперы чистые и тестируемые.
 */

export const BANLIST_PAGE_URL = 'https://rust-admin.ru/ban-list';
export const BANLIST_TTL_MS = 15 * 60 * 1000;
export const BANLIST_CONCURRENCY = 4;
export const BANLIST_USER_AGENT = 'rust-admin-catalyst-plugin/1.5 (player ban list check)';

/** Раскрыть HTML-сущности (минимально достаточно для текста таблицы). */
export function decodeHtmlEntities(value) {
  return String(value ?? '')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => {
      try { return String.fromCodePoint(parseInt(h, 16)); } catch { return ''; }
    })
    .replace(/&#(\d+);/g, (_, d) => {
      try { return String.fromCodePoint(Number(d)); } catch { return ''; }
    })
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

/** Текст из HTML-фрагмента: без тегов/комментариев, с пробелами между блоками. */
export function stripHtml(html) {
  return decodeHtmlEntities(
    String(html ?? '')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/(p|div|li|span|time)>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Найти в потоковом HTML блоки с id="S:<id>" (учитывая вложенность одноимённых тегов).
 * Возвращает Map<id, innerHTML>.
 */
export function extractStreamedBlocks(html) {
  const source = String(html ?? '');
  const blocks = new Map();
  const openRe = /<([a-zA-Z][\w-]*)\b[^>]*\bid="S:([^"]+)"[^>]*>/g;
  let m;
  while ((m = openRe.exec(source))) {
    const tag = m[1].toLowerCase();
    const id = m[2];
    if (blocks.has(id)) continue;
    if (m[0].endsWith('/>')) {
      blocks.set(id, '');
      continue;
    }
    const start = m.index + m[0].length;
    let depth = 1;
    let end = -1;
    const tagRe = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    tagRe.lastIndex = start;
    let t;
    while ((t = tagRe.exec(source))) {
      if (t[1] === '/') {
        depth -= 1;
        if (depth === 0) {
          end = t.index;
          break;
        }
      } else if (!t[0].endsWith('/>')) {
        depth += 1;
      }
    }
    if (end >= 0) blocks.set(id, source.slice(start, end));
  }
  return blocks;
}

/** Собрать потоковый HTML Next.js: подставить содержимое S:<id> вместо <template id="B|P:<id>">. */
export function resolveStreamedHtml(rawHtml) {
  const blocks = extractStreamedBlocks(rawHtml);
  const resolve = (text, depth = 0) => {
    if (depth > 12) return text;
    return text.replace(/<template id="[BP]:([^"]+)"><\/template>/g, (_, id) => {
      const inner = blocks.get(id);
      return inner === undefined ? '' : resolve(inner, depth + 1);
    });
  };
  return resolve(String(rawHtml ?? ''));
}

/** Строки таблицы банов/проверок из собранного HTML (дубликаты потоковых вставок убираются). */
export function parseBanListRows(html) {
  const resolved = resolveStreamedHtml(html);
  const rows = [];
  const seen = new Set();
  for (const m of resolved.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)) {
    const tr = m[1];
    if (!tr.includes('<td')) continue;
    const cells = [...tr.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((c) => stripHtml(c[1]));
    if (cells.length < 6) continue;
    const row = {
      project: cells[0],
      player: cells[1],
      reason: cells[2],
      checkedBy: cells[3],
      status: cells[4],
      date: cells[5],
    };
    const key = `${row.project}|${row.player}|${row.reason}|${row.checkedBy}|${row.status}|${row.date}`;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push(row);
  }
  return rows;
}

function looksLikeBanListPage(html) {
  const text = String(html ?? '');
  return /Найдено записей|Entries found|data-mobile-label=/.test(text);
}

/**
 * Активные баны конкретного SteamID из HTML страницы поиска (status=active).
 * Возвращает { ok: true, bans } или { ok: false, error } (страница не распознана).
 */
export function parseActiveBans(html, steamId) {
  const raw = String(html ?? '');
  if (!looksLikeBanListPage(raw)) {
    return { ok: false, error: 'ban-list вернул неизвестную страницу' };
  }
  const rows = parseBanListRows(raw);
  const seen = new Set();
  const bans = [];
  for (const row of rows) {
    const ids = row.player.match(/\d{17}/g) ?? [];
    if (steamId && !ids.includes(String(steamId))) continue;
    if (!/^(активен|active)$/i.test(row.status.trim())) continue;
    const key = `${row.project}|${row.reason}|${row.date}`;
    if (seen.has(key)) continue;
    seen.add(key);
    bans.push({
      project: row.project,
      reason: row.reason || 'Причина не указана',
      status: 'active',
      date: row.date,
    });
  }
  return { ok: true, bans };
}

/**
 * Клиент проверки SteamID через публичный поиск rust-admin.ru/ban-list.
 * checkSteamIds(ids) → Map<steamId, { ok:true, bans } | { ok:false, error, status?, fatal?, retryAfterSec? }>.
 */
export function createBanListClient({
  fetchImpl,
  timeoutMs = 7000,
  concurrency = BANLIST_CONCURRENCY,
  userAgent = BANLIST_USER_AGENT,
} = {}) {
  const doFetch = fetchImpl || globalThis.fetch;

  async function checkOne(steamId) {
    const id = String(steamId ?? '').trim();
    if (!/^\d{17}$/.test(id)) {
      return { ok: false, error: 'некорректный SteamID', fatal: true };
    }
    let res;
    try {
      const init = {
        headers: {
          Accept: 'text/html,application/xhtml+xml',
          'Accept-Language': 'ru-RU,ru;q=0.9,en;q=0.5',
          'User-Agent': userAgent,
        },
      };
      if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
        init.signal = AbortSignal.timeout(timeoutMs);
      }
      const url = `${BANLIST_PAGE_URL}?q=${encodeURIComponent(id)}&status=active`;
      res = await doFetch(url, init);
    } catch (err) {
      const raw = String(err?.message || err || '');
      return {
        ok: false,
        error: /abort|timeout|таймаут/i.test(raw)
          ? 'таймаут запроса к rust-admin.ru/ban-list'
          : `не удалось связаться с rust-admin.ru (${raw.slice(0, 100) || 'сетевая ошибка'})`,
      };
    }
    const retryRaw = res.headers?.get?.('retry-after') ?? '';
    const retryAfterSec =
      Number.isFinite(Number(retryRaw)) && Number(retryRaw) > 0 ? Math.ceil(Number(retryRaw)) : 0;
    if (res.status === 429) {
      return {
        ok: false,
        fatal: true,
        retryAfterSec: retryAfterSec || 300,
        error: 'rust-admin.ru ограничил частоту запросов — проверка бан-листа временно приостановлена',
      };
    }
    if (!res.ok) {
      return { ok: false, error: `ban-list ответил HTTP ${res.status}`, status: res.status };
    }
    let html;
    try {
      html = await res.text();
    } catch {
      return { ok: false, error: 'не удалось прочитать ответ ban-list' };
    }
    const parsed = parseActiveBans(html, id);
    if (!parsed.ok) return parsed;
    return { ok: true, bans: parsed.bans };
  }

  async function checkSteamIds(steamIds) {
    const list = [...new Set((Array.isArray(steamIds) ? steamIds : []).map((x) => String(x ?? '').trim()).filter(Boolean))];
    const out = new Map();
    let idx = 0;
    const worker = async () => {
      while (idx < list.length) {
        const id = list[idx++];
        out.set(id, await checkOne(id));
      }
    };
    const n = Math.max(1, Math.min(Number(concurrency) || 1, list.length || 1));
    await Promise.all(Array.from({ length: n }, () => worker()));
    return out;
  }

  return { checkOne, checkSteamIds };
}
