/**
 * Rust Admin — живая консоль WebRCON: вывод сервера, ввод проверенных команд.
 * Подсказки по всем разрешённым командам и их аргументам: список появляется
 * при вводе, Tab подставляет выбранную команду/вариант/шаблон аргумента,
 * ↑/↓ выбирают строку, Esc скрывает список.
 */
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type SyntheticEvent as ReactSyntheticEvent,
} from 'react';
import { Send, Terminal, Trash2 } from 'lucide-react';
import * as api from '../api';
import { Badge, Button, Card, CardTitle, Spinner, cn } from '../ui';
import { errMsg, formatClock } from '../format';
import { getCompletions, type CompletionItem } from '../commands';

export interface ConsoleEntry {
  key: string;
  ts: string;
  line: string;
  kind: 'out' | 'in' | 'err' | 'sys';
}

const QUICK_COMMANDS: Array<{ label: string; command: string; hint: string }> = [
  { label: 'serverinfo', command: 'serverinfo', hint: 'Сводка о сервере (JSON)' },
  { label: 'playerlist', command: 'playerlist', hint: 'Список игроков (JSON)' },
  { label: 'banlistex', command: 'banlistex', hint: 'Список активных банов' },
  { label: 'server.save', command: 'server.save', hint: 'Сохранить мир' },
  { label: 'server.writecfg', command: 'server.writecfg', hint: 'Записать конфиг' },
  { label: 'oxide.version', command: 'oxide.version', hint: 'Версия Oxide/uMod' },
  { label: 'oxide.plugins', command: 'oxide.plugins', hint: 'Список плагинов Oxide' },
  { label: 'oxide.reload *', command: 'oxide.reload *', hint: 'Перезагрузить все плагины Oxide' },
];

const MAX_OUTPUT_LINES = 120;

const INPUT_CLASS =
  'flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 font-mono text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50';

export function ConsolePanel({
  serverId,
  lines,
  connected,
  onAppend,
  onClear,
  onChanged,
}: {
  serverId: string;
  lines: ConsoleEntry[];
  connected: boolean;
  onAppend: (entries: Array<{ line: string; kind?: ConsoleEntry['kind'] }>) => void;
  onClear?: () => void;
  onChanged: () => void;
}) {
  const [input, setInput] = useState('');
  const [caret, setCaret] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!autoScroll) return;
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, autoScroll]);

  // Подсказки по текущему тексту и позиции курсора.
  const completion = useMemo(() => getCompletions(input, caret), [input, caret]);
  const items = completion.items;
  const selectedIndex = items.length > 0 ? Math.min(Math.max(activeIndex, 0), items.length - 1) : -1;
  const showSuggest = focused && !dismissed && items.length > 0;

  const focusInputAt = (pos: number, selectEnd?: number) => {
    // Ставим курсор/выделение после того, как React применит новое значение input.
    window.setTimeout(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus();
      const end = selectEnd !== undefined ? selectEnd : pos;
      try {
        el.setSelectionRange(pos, end);
      } catch {
        /* ignore */
      }
    }, 0);
  };

  const applyItem = useCallback(
    (item: CompletionItem) => {
      const text = input;
      const pos = Math.max(0, Math.min(caret, text.length));
      // Текущий токен под курсором — его и заменяем.
      let tokenStart = pos;
      while (tokenStart > 0 && !/\s/.test(text[tokenStart - 1])) tokenStart -= 1;
      let tokenEnd = pos;
      while (tokenEnd < text.length && !/\s/.test(text[tokenEnd])) tokenEnd += 1;
      const next = text.slice(0, tokenStart) + item.insert + text.slice(tokenEnd);
      const insertEnd = tokenStart + item.insert.length;
      setInput(next);
      setCaret(insertEnd);
      setActiveIndex(0);
      // Список оставляем открытым только если после вставки добавлен пробел
      // (значит, дальше ожидаются аргументы).
      setDismissed(!item.insert.endsWith(' '));
      // Шаблон аргумента (<SteamID64> и т. п.) выделяем целиком: ввод сразу заменит его.
      if (item.kind === 'placeholder') focusInputAt(tokenStart, insertEnd);
      else focusInputAt(insertEnd);
    },
    [input, caret],
  );

  const send = useCallback(async () => {
    const command = input.trim();
    if (!command || busy) return;
    setBusy(true);
    setError(null);
    setDismissed(true);
    onAppend([{ line: `> ${command}`, kind: 'in' }]);
    try {
      const res = await api.sendRawCommand(serverId, command);
      const outLines = res.output.split(/\r?\n/).filter((l) => l.length > 0);
      if (outLines.length === 0) {
        onAppend([{ line: '(команда выполнена, ответ пуст)', kind: 'sys' }]);
      } else if (outLines.length > MAX_OUTPUT_LINES) {
        onAppend([
          { line: `(показаны последние ${MAX_OUTPUT_LINES} из ${outLines.length} строк ответа)`, kind: 'sys' },
          ...outLines.slice(-MAX_OUTPUT_LINES).map((l) => ({ line: l, kind: 'out' as const })),
        ]);
      } else {
        onAppend(outLines.map((l) => ({ line: l, kind: 'out' as const })));
      }
      setInput('');
      setCaret(0);
      onChanged();
    } catch (e) {
      const msg = errMsg(e, 'Не удалось выполнить команду');
      setError(msg);
      onAppend([{ line: `Ошибка: ${msg}`, kind: 'err' }]);
    } finally {
      setBusy(false);
    }
  }, [input, busy, serverId, onAppend, onChanged]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab' && !e.shiftKey && items.length > 0) {
      e.preventDefault();
      applyItem(items[Math.max(0, selectedIndex)]);
      return;
    }
    if (e.key === 'ArrowDown' && items.length > 0) {
      e.preventDefault();
      setDismissed(false);
      setActiveIndex((i) => Math.min(items.length - 1, i + 1));
      return;
    }
    if (e.key === 'ArrowUp' && items.length > 0) {
      e.preventDefault();
      setDismissed(false);
      setActiveIndex((i) => Math.max(0, i - 1));
      return;
    }
    if (e.key === 'Escape') {
      if (showSuggest) e.preventDefault();
      setDismissed(true);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      void send();
    }
  };

  const syncCaret = (e: ReactSyntheticEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    setCaret(el.selectionStart ?? el.value.length);
  };

  const pickQuick = (command: string) => {
    setInput(command);
    setCaret(command.length);
    setDismissed(true);
    setActiveIndex(0);
    focusInputAt(command.length);
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <CardTitle>
          <span className="flex items-center gap-2 mb-0">
            <Terminal className="h-4 w-4" /> Живая консоль
            <Badge tone={connected ? 'green' : 'zinc'}>{connected ? 'RCON подключён' : 'RCON отключён'}</Badge>
          </span>
        </CardTitle>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              className="accent-current"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
            />
            Автопрокрутка
          </label>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => (onClear ? onClear() : onAppend([{ line: '— консоль очищена —', kind: 'sys' }]))}
            title="Очистить буфер консоли на экране (история на сервере не затрагивается)"
          >
            <Trash2 className="h-3 w-3" /> Очистить
          </Button>
        </div>
      </div>

      <div
        ref={listRef}
        className="h-[420px] overflow-y-auto rounded-md border border-border bg-black/40 p-3 font-mono text-[12px] leading-relaxed"
      >
        {lines.length === 0 ? (
          <p className="text-xs font-sans text-muted-foreground p-2">
            Вывод сервера и ответы на команды появятся здесь. Введите команду ниже или нажмите одну из быстрых кнопок.
            Разрешены только проверенные команды Rust и Oxide/uMod. При вводе доступны подсказки по всем командам и их
            аргументам: <span className="font-mono">Tab</span> — подставить, <span className="font-mono">↑</span>/
            <span className="font-mono">↓</span> — выбрать.
          </p>
        ) : (
          lines.map((l) => (
            <div
              key={l.key}
              className={cn(
                'whitespace-pre-wrap break-words',
                l.kind === 'in' && 'text-sky-300 font-semibold',
                l.kind === 'err' && 'text-red-300',
                l.kind === 'sys' && 'text-amber-300/90',
                l.kind === 'out' && 'text-zinc-200',
              )}
            >
              <span className="text-zinc-500 select-none mr-2">{formatClock(l.ts)}</span>
              {l.line}
            </div>
          ))
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {QUICK_COMMANDS.map((q) => (
          <Button
            key={q.command}
            size="xs"
            variant="outline"
            title={q.hint}
            disabled={busy}
            onClick={() => pickQuick(q.command)}
          >
            {q.label}
          </Button>
        ))}
      </div>

      <div className="flex gap-2 mt-3 items-start">
        <div className="relative flex-1 min-w-0">
          <input
            ref={inputRef}
            className={INPUT_CLASS}
            placeholder="Команда: начните вводить (например, unb) — Tab подставит команду и шаблон аргументов"
            value={input}
            onChange={(e) => {
              const v = e.target.value;
              setInput(v);
              setCaret(e.target.selectionStart ?? v.length);
              setDismissed(false);
              setActiveIndex(0);
            }}
            onClick={syncCaret}
            // Позицию курсора обновляем только в своих обработчиках (ввод, клик, клавиши):
            // синтетический onSelect у React срабатывает на смену значения со старой позицией
            // и может откатить caret назад после автодополнения.
            onKeyUp={syncCaret}
            onKeyDown={onKeyDown}
            onFocus={() => {
              setFocused(true);
              setDismissed(false);
              setActiveIndex(0);
            }}
            onBlur={() => setFocused(false)}
            maxLength={1024}
            spellCheck={false}
            autoComplete="off"
            role="combobox"
            aria-expanded={showSuggest}
            aria-controls="rust-admin-console-suggest"
            aria-autocomplete="list"
          />

          {showSuggest ? (
            <div
              id="rust-admin-console-suggest"
              role="listbox"
              className="absolute left-0 right-0 top-full z-50 mt-1 max-h-72 overflow-y-auto rounded-md border border-border bg-popover text-popover-foreground shadow-lg"
            >
              {items.map((item, i) => (
                <button
                  key={`${item.kind}-${item.label}-${i}`}
                  type="button"
                  role="option"
                  aria-selected={i === selectedIndex}
                  onMouseDown={(e) => {
                    // preventDefault — чтобы поле ввода не потеряло фокус до применения подсказки.
                    e.preventDefault();
                    applyItem(item);
                  }}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={cn(
                    'block w-full border-b border-border/40 px-3 py-1.5 text-left last:border-b-0',
                    i === selectedIndex ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/50',
                  )}
                >
                  <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-mono text-xs font-semibold">{item.label}</span>
                    {item.kind === 'command' ? (
                      <span className="font-mono text-[11px] text-muted-foreground">{item.usage}</span>
                    ) : null}
                    {item.kind === 'option' ? <Badge tone="blue">вариант</Badge> : null}
                    {item.kind === 'placeholder' ? <Badge tone="amber">Tab — подставить</Badge> : null}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">{item.note}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <Button onClick={() => void send()} disabled={busy || !input.trim()}>
          {busy ? <Spinner /> : <Send className="h-3.5 w-3.5" />} Отправить
        </Button>
      </div>

      {completion.hint || completion.argHint ? (
        <div className="mt-2 rounded-md border border-border bg-black/20 px-2.5 py-1.5 text-[11px] leading-relaxed">
          {completion.hint ? <div className="text-muted-foreground">{completion.hint}</div> : null}
          {completion.argHint ? (
            <div className="text-muted-foreground">
              Аргумент {completion.argIndex}: <span className="font-mono">{completion.argHint}</span>
            </div>
          ) : null}
          <div className="mt-0.5 text-muted-foreground/80">
            <span className="font-mono">Tab</span> — подставить · <span className="font-mono">↑</span>/
            <span className="font-mono">↓</span> — выбрать · <span className="font-mono">Esc</span> — скрыть подсказки
          </div>
        </div>
      ) : null}

      {error ? <p className="mt-2 text-xs text-red-300">{error}</p> : null}
      <p className="mt-2 text-[11px] text-muted-foreground">
        Команды выполняются от имени администратора через WebRCON и записываются в журнал действий. Ответ сервера
        возвращается прямо в консоль. Подсказки и автодополнение работают для всех разрешённых команд (нажмите{' '}
        <span className="font-mono">Tab</span> в пустом поле, чтобы увидеть список с примечаниями).
      </p>
    </Card>
  );
}
