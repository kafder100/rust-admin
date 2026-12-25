/**
 * Rust Admin — каталог команд консоли для подсказок и автодополнения.
 *
 * Список и синтаксис повторяют белый список бэкенда (backend/commands.js):
 * каждая разрешённая команда имеет примечание, полный синтаксис и описание
 * аргументов. По набираемому тексту движок `getCompletions` предлагает
 * команды/варианты аргументов; Tab подставляет выбранное.
 */

export interface CommandArg {
  /** Шаблон свободного аргумента, например `<SteamID64>`; подставляется по Tab. */
  placeholder?: string;
  /** Фиксированные варианты значения (true/false, add/remove, …). */
  options?: string[];
  /** Примечание к аргументу. */
  note: string;
  optional?: boolean;
}

export interface CommandSpec {
  /** Точное имя команды (первый токен). */
  name: string;
  /** Полный синтаксис для подсказки. */
  usage: string;
  /** Примечание: что делает команда. */
  note: string;
  args: CommandArg[];
}

export interface CompletionItem {
  kind: 'command' | 'option' | 'placeholder';
  /** Основная надпись в списке подсказок. */
  label: string;
  /** Текст, которым заменяется текущий токен. */
  insert: string;
  usage: string;
  note: string;
}

export interface CompletionResult {
  items: CompletionItem[];
  /** «Синтаксис: … — примечание» для распознанной команды. */
  hint: string | null;
  /** Подсказка по текущему аргументу. */
  argHint: string | null;
  /** 0 — вводится имя команды, 1.. — номер аргумента. */
  argIndex: number;
}

const arg = (placeholder: string, note: string, optional = false): CommandArg => ({ placeholder, note, optional });
const opt = (options: string[], note: string): CommandArg => ({ options, note });
const bool = (note: string): CommandArg => ({ options: ['true', 'false'], note });

const STEAM_ARG = arg('<SteamID64>', 'SteamID64 игрока — 17 цифр');

export const COMMAND_CATALOG: CommandSpec[] = [
  // ── Диагностика и списки ────────────────────────────────────────────────
  {
    name: 'serverinfo',
    usage: 'serverinfo',
    note: 'Сводка о сервере: игроки, FPS, сущности, аптайм, память, карта (JSON)',
    args: [],
  },
  {
    name: 'playerlist',
    usage: 'playerlist',
    note: 'Список игроков онлайн: имена, SteamID, пинг, здоровье (JSON)',
    args: [],
  },
  {
    name: 'banlistex',
    usage: 'banlistex',
    note: 'Список активных банов: имя, SteamID, причина, срок',
    args: [],
  },
  {
    name: 'banlist',
    usage: 'banlist',
    note: 'Список банов в упрощённом формате',
    args: [],
  },
  {
    name: 'status',
    usage: 'status',
    note: 'Краткий статус сервера: версия, карта, число игроков',
    args: [],
  },

  // ── Чат и игроки ────────────────────────────────────────────────────────
  {
    name: 'say',
    usage: 'say "<Текст>"',
    note: 'Отправить сообщение всем игрокам в чат (до 256 символов)',
    args: [arg('"<Текст>"', 'Текст сообщения; кавычки заменяются на одинарные')],
  },
  {
    name: 'kick',
    usage: 'kick <SteamID64|"Имя"> ["<Причина>"]',
    note: 'Кикнуть игрока с сервера',
    args: [
      arg('<SteamID64|"Имя">', 'SteamID64 (17 цифр) или имя игрока в двойных кавычках'),
      arg('"<Причина>"', 'Причина кика; по умолчанию «Кикнут администратором»', true),
    ],
  },
  {
    name: 'kickall',
    usage: 'kickall ["<Причина>"]',
    note: 'Кикнуть всех игроков с сервера',
    args: [arg('"<Причина>"', 'Причина для всех игроков (необязательно)', true)],
  },
  {
    name: 'banid',
    usage: 'banid <SteamID64> "<Имя>" "<Причина>" [7d]',
    note: 'Забанить игрока по SteamID; срок в днях — необязательный аргумент вида 7d',
    args: [
      STEAM_ARG,
      arg('"<Имя>"', 'Имя (ник) игрока для списка банов'),
      arg('"<Причина>"', 'Причина бана'),
      arg('[7d]', 'Срок бана в днях, например 7d; без него бан бессрочный', true),
    ],
  },
  {
    name: 'ban',
    usage: 'ban <Игрок> "<Причина>" [7d]',
    note: 'Забанить игрока по имени или SteamID (то же, что banid, но игрок ищется по имени)',
    args: [
      arg('<Игрок>', 'Имя игрока или SteamID64'),
      arg('"<Причина>"', 'Причина бана'),
      arg('[7d]', 'Срок бана в днях, например 7d; без него бан бессрочный', true),
    ],
  },
  {
    name: 'unban',
    usage: 'unban <SteamID64>',
    note: 'Разбанить игрока по SteamID',
    args: [STEAM_ARG],
  },
  {
    name: 'mute',
    usage: 'mute <SteamID64>',
    note: 'Запретить игроку писать в текстовый чат',
    args: [STEAM_ARG],
  },
  {
    name: 'unmute',
    usage: 'unmute <SteamID64>',
    note: 'Снять мут с игрока — снова разрешить писать в чат',
    args: [STEAM_ARG],
  },

  // ── Сервер ──────────────────────────────────────────────────────────────
  {
    name: 'server.save',
    usage: 'server.save',
    note: 'Сохранить мир сервера',
    args: [],
  },
  {
    name: 'save',
    usage: 'save',
    note: 'То же, что server.save — сохранить мир',
    args: [],
  },
  {
    name: 'server.writecfg',
    usage: 'server.writecfg',
    note: 'Записать текущие настройки и баны в server.cfg',
    args: [],
  },
  {
    name: 'restart',
    usage: 'restart [<Секунды>]',
    note: 'Перезапустить сервер с задержкой (сообщение игрокам и обратный отсчёт)',
    args: [arg('<Секунды>', 'Задержка перед перезапуском, 0–3600 секунд (по умолчанию 10)', true)],
  },
  {
    name: 'shutdown',
    usage: 'shutdown [<Секунды>]',
    note: 'Выключить сервер (без автоматического перезапуска)',
    args: [arg('<Секунды>', 'Задержка перед выключением', true)],
  },
  {
    name: 'quit',
    usage: 'quit',
    note: 'Немедленно остановить сервер',
    args: [],
  },

  // ── Время, погода, параметры (cvars) ────────────────────────────────────
  {
    name: 'env.time',
    usage: 'env.time <0–24>',
    note: 'Установить время суток на сервере',
    args: [arg('<0–24>', 'Час суток, например 14.5 — это 14:30')],
  },
  {
    name: 'env.progresstime',
    usage: 'env.progresstime <true|false>',
    note: 'Включить или выключить течение времени суток',
    args: [bool('true — время идёт, false — время замирает')],
  },
  {
    name: 'weather.rain',
    usage: 'weather.rain <0…1|-1>',
    note: 'Интенсивность дождя: 0 — выключен, 1 — максимум, -1 — автоматически',
    args: [arg('<0…1|-1>', 'Значение от 0 до 1 или -1 (авто)')],
  },
  {
    name: 'weather.fog',
    usage: 'weather.fog <0…1|-1>',
    note: 'Интенсивность тумана: 0 — выключен, 1 — максимум, -1 — автоматически',
    args: [arg('<0…1|-1>', 'Значение от 0 до 1 или -1 (авто)')],
  },
  {
    name: 'weather.clouds',
    usage: 'weather.clouds <0…1|-1>',
    note: 'Облачность: 0 — ясно, 1 — максимум, -1 — автоматически',
    args: [arg('<0…1|-1>', 'Значение от 0 до 1 или -1 (авто)')],
  },
  {
    name: 'weather.wind',
    usage: 'weather.wind <0…1|-1>',
    note: 'Сила ветра: 0 — штиль, 1 — максимум, -1 — автоматически',
    args: [arg('<0…1|-1>', 'Значение от 0 до 1 или -1 (авто)')],
  },
  {
    name: 'weather.thunder',
    usage: 'weather.thunder <0…1|-1>',
    note: 'Гроза: 0 — выключена, 1 — максимум, -1 — автоматически',
    args: [arg('<0…1|-1>', 'Значение от 0 до 1 или -1 (авто)')],
  },
  {
    name: 'server.pve',
    usage: 'server.pve <true|false>',
    note: 'Режим PvE: true — игроки не могут атаковать друг друга, false — PvP',
    args: [bool('true — PvE (без PvP), false — обычный PvP')],
  },
  {
    name: 'server.radiation',
    usage: 'server.radiation <true|false>',
    note: 'Радиация на сервере: true — включена, false — выключена',
    args: [bool('true — радиация включена, false — выключена')],
  },
  {
    name: 'server.stability',
    usage: 'server.stability <true|false>',
    note: 'Устойчивость построек вне зоны шкафа: true — постройки рушатся без опоры',
    args: [bool('true — устойчивость включена, false — отключена')],
  },
  {
    name: 'server.hostname',
    usage: 'server.hostname "<Название>"',
    note: 'Название сервера в списке серверов Rust',
    args: [arg('"<Название>"', 'Новое название сервера (до 64 символов)')],
  },
  {
    name: 'server.description',
    usage: 'server.description "<Описание>"',
    note: 'Описание сервера в списке серверов Rust',
    args: [arg('"<Описание>"', 'Новое описание сервера (до 128 символов)')],
  },
  {
    name: 'server.maxplayers',
    usage: 'server.maxplayers <Число>',
    note: 'Максимум игроков на сервере (1–1000)',
    args: [arg('<Число>', 'Целое число от 1 до 1000')],
  },
  {
    name: 'server.saveinterval',
    usage: 'server.saveinterval <Секунды>',
    note: 'Интервал автосохранения мира (10–3600 секунд)',
    args: [arg('<Секунды>', 'Целое число от 10 до 3600')],
  },
  {
    name: 'server.tickrate',
    usage: 'server.tickrate <10–100>',
    note: 'Частота тиков сервера (Tickrate)',
    args: [arg('<10–100>', 'Целое число от 10 до 100')],
  },
  {
    name: 'decay.scale',
    usage: 'decay.scale <Множитель>',
    note: 'Скорость гниения построек: 0 — не гниют, 1 — обычная, больше 1 — быстрее',
    args: [arg('<Множитель>', 'Число от 0 до 100')],
  },
  {
    name: 'decay.upkeep',
    usage: 'decay.upkeep <true|false>',
    note: 'Обслуживание построек: true — требует ресурсы, false — не требует',
    args: [bool('true — обслуживание включено, false — выключено')],
  },
  {
    name: 'decay.upkeep_period_minutes',
    usage: 'decay.upkeep_period_minutes <Минуты>',
    note: 'Период списания ресурсов за обслуживание построек (1–10080 минут)',
    args: [arg('<Минуты>', 'Целое число минут от 1 до 10080 (1440 = раз в сутки)')],
  },
  {
    name: 'hackablelockedcrate.requiredhackseconds',
    usage: 'hackablelockedcrate.requiredhackseconds <Секунды>',
    note: 'Сколько секунд нужно взламывать запертые ящики (1–3600)',
    args: [arg('<Секунды>', 'Целое число от 1 до 3600 (по умолчанию 900)')],
  },

  // ── Oxide / uMod ────────────────────────────────────────────────────────
  {
    name: 'oxide.version',
    usage: 'oxide.version',
    note: 'Версия Oxide/uMod (на ванильном сервере — «command not found»)',
    args: [],
  },
  {
    name: 'oxide.plugins',
    usage: 'oxide.plugins',
    note: 'Список плагинов Oxide/uMod с версиями и авторами',
    args: [],
  },
  {
    name: 'oxide.reload',
    usage: 'oxide.reload <Плагин|*>',
    note: 'Перезагрузить плагин Oxide/uMod; * — перезагрузить все плагины',
    args: [arg('<Плагин|*>', 'Имя плагина без .cs (например, Kits) или * для всех')],
  },
  {
    name: 'oxide.load',
    usage: 'oxide.load <Плагин>',
    note: 'Загрузить плагин из папки oxide/plugins',
    args: [arg('<Плагин>', 'Имя файла плагина без .cs (латинские буквы, цифры, _)')],
  },
  {
    name: 'oxide.unload',
    usage: 'oxide.unload <Плагин>',
    note: 'Выгрузить работающий плагин Oxide/uMod',
    args: [arg('<Плагин>', 'Имя плагина без .cs')],
  },
  {
    name: 'oxide.grant',
    usage: 'oxide.grant <user|group> <Имя|SteamID64> <Право>',
    note: 'Выдать право Oxide/uMod игроку или группе',
    args: [
      opt(['user', 'group'], 'Кому выдаём право: user — игроку, group — группе'),
      arg('<Имя|SteamID64>', 'SteamID64 или имя игрока (для группы — имя группы)'),
      arg('<Право>', 'Право, например kits.use или tp.use'),
    ],
  },
  {
    name: 'oxide.revoke',
    usage: 'oxide.revoke <user|group> <Имя|SteamID64> <Право>',
    note: 'Отозвать право Oxide/uMod у игрока или группы',
    args: [
      opt(['user', 'group'], 'У кого отзываем право: user — у игрока, group — у группы'),
      arg('<Имя|SteamID64>', 'SteamID64 или имя игрока (для группы — имя группы)'),
      arg('<Право>', 'Право, например kits.use'),
    ],
  },
  {
    name: 'oxide.show',
    usage: 'oxide.show <groups|perms>',
    note: 'Показать список групп или зарегистрированных прав Oxide/uMod',
    args: [opt(['groups', 'perms'], 'groups — список групп, perms — список прав')],
  },
  {
    name: 'oxide.group',
    usage: 'oxide.group <add|remove> <Группа> [Название] [Ранг]',
    note: 'Создать или удалить группу Oxide/uMod',
    args: [
      opt(['add', 'remove'], 'add — создать группу, remove — удалить'),
      arg('<Группа>', 'Имя группы (латинские буквы, цифры, _ . -)'),
      arg('[Название]', 'Отображаемое название группы (только для add, необязательно)', true),
      arg('[Ранг]', 'Ранг группы, целое число (только для add, необязательно)', true),
    ],
  },
  {
    name: 'oxide.usergroup',
    usage: 'oxide.usergroup <add|remove> <SteamID64|Имя> <Группа>',
    note: 'Добавить игрока в группу Oxide/uMod или убрать из неё',
    args: [
      opt(['add', 'remove'], 'add — добавить игрока в группу, remove — убрать'),
      arg('<SteamID64|Имя>', 'SteamID64 или имя игрока'),
      arg('<Группа>', 'Имя группы'),
    ],
  },
];

const BY_NAME = new Map(COMMAND_CATALOG.map((c) => [c.name.toLowerCase(), c]));

export function findCommandSpec(token: string): CommandSpec | undefined {
  const key = String(token ?? '').trim().toLowerCase();
  return key ? BY_NAME.get(key) : undefined;
}

/** «Синтаксис: … — примечание» для подсказки под полем ввода. */
export function syntaxHint(cmd: CommandSpec): string {
  return `Синтаксис: ${cmd.usage} — ${cmd.note}`;
}

/**
 * Подсказки и автодополнение по текущему тексту и позиции курсора.
 * - первый токен → имена команд (с примечанием и синтаксисом);
 * - аргумент с фиксированными вариантами → варианты (Tab подставляет);
 * - свободный аргумент → шаблон-плейсхолдер (<SteamID64> и т. п.) для Tab.
 */
export function getCompletions(input: string, caret?: number): CompletionResult {
  const text = String(input ?? '');
  const rawPos = caret === undefined || !Number.isFinite(caret) ? text.length : caret;
  const pos = Math.max(0, Math.min(rawPos, text.length));

  let tokenStart = pos;
  while (tokenStart > 0 && !/\s/.test(text[tokenStart - 1])) tokenStart -= 1;
  let tokenEnd = pos;
  while (tokenEnd < text.length && !/\s/.test(text[tokenEnd])) tokenEnd += 1;
  const current = text.slice(tokenStart, tokenEnd);
  const beforeTokens = text.slice(0, tokenStart).trim().split(/\s+/).filter(Boolean);
  const tokenIndex = beforeTokens.length;

  // Первый токен — имя команды.
  if (tokenIndex === 0) {
    const prefix = current.toLowerCase();
    const items: CompletionItem[] = COMMAND_CATALOG.filter((c) => c.name.toLowerCase().startsWith(prefix)).map((c) => ({
      kind: 'command' as const,
      label: c.name,
      insert: c.args.length > 0 ? `${c.name} ` : c.name,
      usage: c.usage,
      note: c.note,
    }));
    const exact = findCommandSpec(prefix);
    // Пока имя команды набрано не полностью — показываем синтаксис лучшего совпадения.
    const preview = exact ?? (prefix && items.length > 0 ? findCommandSpec(items[0].label) : undefined);
    return { items, hint: preview ? syntaxHint(preview) : null, argHint: null, argIndex: 0 };
  }

  const cmd = findCommandSpec(beforeTokens[0]);
  if (!cmd) return { items: [], hint: null, argHint: null, argIndex: tokenIndex };

  const argIndex = tokenIndex - 1;
  const hint = syntaxHint(cmd);
  const spec = cmd.args[argIndex];
  if (!spec) return { items: [], hint, argHint: null, argIndex };

  if (spec.options) {
    const prefix = current.toLowerCase();
    const hasMore = argIndex + 1 < cmd.args.length;
    const items: CompletionItem[] = spec.options
      .filter((o) => o.toLowerCase().startsWith(prefix))
      .map((o) => ({
        kind: 'option' as const,
        label: o,
        insert: hasMore ? `${o} ` : o,
        usage: cmd.usage,
        note: spec.note,
      }));
    return { items, hint, argHint: `${spec.options.join(' | ')} — ${spec.note}`, argIndex };
  }

  const placeholder = spec.placeholder ?? '<значение>';
  return {
    items: [{ kind: 'placeholder', label: placeholder, insert: placeholder, usage: cmd.usage, note: spec.note }],
    hint,
    argHint: `${placeholder} — ${spec.note}`,
    argIndex,
  };
}
