/**
 * Rust Admin — Oxide / uMod: список плагинов (загрузка, перезагрузка,
 * выгрузка), группы и права (выдача/отзыв, группы пользователей).
 * На серверах без Oxide/uMod раздел показывает недоступность функций.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { AlertTriangle, ExternalLink, KeyRound, Puzzle, RefreshCw, Search, Shield, Users, X } from 'lucide-react';
import * as api from '../api';
import type { RustOxidePlugin, RustOxideUpdates } from '../api';
import { Badge, Button, Card, CardTitle, Input, Select, SelectItem, Skeleton, Spinner } from '../ui';
import { errMsg, formatDateTime, timeAgo } from '../format';

interface Notice {
  tone: 'ok' | 'err';
  text: string;
}

const PLUGIN_NAME_RE = /^[A-Za-z0-9_]{1,64}$/;

type PluginStatus = 'loaded' | 'unloaded' | 'error';
type PluginFilter = 'all' | 'loaded' | 'disabled' | 'update';
type PluginTone = 'neutral' | 'update' | 'uptodate' | 'error';

const PLUGIN_FILTERS: Array<{ id: PluginFilter; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'loaded', label: 'Запущенные' },
  { id: 'disabled', label: 'Отключённые' },
  { id: 'update', label: 'Обновление' },
];

// Обводка контейнера плагина: жёлтая — есть обновление, зелёная — установлена
// последняя версия, красная — плагин не запустился из-за ошибки, нейтральная —
// остальные (в том числе отключённые плагины — прозрачные/нейтральные).
const PLUGIN_TONE_CLASS: Record<PluginTone, string> = {
  neutral: 'border-border bg-transparent',
  update: 'border-amber-400/70 bg-amber-950/15',
  uptodate: 'border-emerald-500/60 bg-emerald-950/15',
  error: 'border-red-500/70 bg-red-950/20',
};

// Inline-цвета дублируют классы выше: панель Catalyst собирает Tailwind-CSS
// заранее, и классов из плагина, установленного через маркетплейс, в нём
// может не быть — обводка должна быть цветной в любом случае.
const PLUGIN_TONE_STYLE: Record<PluginTone, CSSProperties> = {
  neutral: { borderColor: 'hsl(var(--border))', backgroundColor: 'transparent' },
  update: { borderColor: 'hsl(43 96% 56% / 0.85)', backgroundColor: 'hsl(43 96% 56% / 0.08)' },
  uptodate: { borderColor: 'hsl(160 84% 39% / 0.8)', backgroundColor: 'hsl(160 84% 39% / 0.08)' },
  error: { borderColor: 'hsl(0 84% 60% / 0.85)', backgroundColor: 'hsl(0 84% 60% / 0.10)' },
};

function pluginTone(status: PluginStatus, hasUpdate: boolean, upToDate: boolean): PluginTone {
  if (status === 'error') return 'error';
  if (status !== 'loaded') return 'neutral';
  if (hasUpdate) return 'update';
  if (upToDate) return 'uptodate';
  return 'neutral';
}

export function OxidePanel({
  serverId,
  available,
  version,
  refreshKey,
  onDetected,
  onChanged,
}: {
  serverId: string;
  available: boolean | null;
  version: string | null;
  refreshKey: number;
  onDetected: (present: boolean) => void;
  onChanged: () => void;
}) {
  const [plugins, setPlugins] = useState<RustOxidePlugin[]>([]);
  const [groups, setGroups] = useState<string[]>([]);
  const [perms, setPerms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [updates, setUpdates] = useState<RustOxideUpdates | null>(null);
  const [updatesError, setUpdatesError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const [pluginFile, setPluginFile] = useState('');
  const [pluginQuery, setPluginQuery] = useState('');
  const [pluginFilter, setPluginFilter] = useState<PluginFilter>('all');
  const [permOp, setPermOp] = useState<'grant' | 'revoke'>('grant');
  const [permKind, setPermKind] = useState<'user' | 'group'>('user');
  const [permTarget, setPermTarget] = useState('');
  const [permission, setPermission] = useState('');
  const [groupName, setGroupName] = useState('');
  const [ugUser, setUgUser] = useState('');
  const [ugGroup, setUgGroup] = useState('');

  const load = useCallback(
    async (force = false) => {
      if (!force && available === false) return;
      setLoading(true);
      setError(null);
      try {
        const plug = await api.fetchOxidePlugins(serverId);
        if (!plug.oxide) {
          onDetected(false);
          setPlugins([]);
          setGroups([]);
          setPerms([]);
          setLoaded(true);
          return;
        }
        onDetected(true);
        setPlugins(plug.plugins);
        try {
          const perm = await api.fetchOxidePermissions(serverId);
          if (!perm.oxide) {
            onDetected(false);
            setGroups([]);
            setPerms([]);
          } else {
            setGroups(perm.groups);
            setPerms(perm.permissions);
          }
        } catch {
          // Список групп и прав вторичен: плагины уже получены.
          setGroups([]);
          setPerms([]);
        }
        setLoaded(true);
      } catch (e) {
        setError(errMsg(e, 'Не удалось получить данные Oxide/uMod'));
      } finally {
        setLoading(false);
      }
    },
    [serverId, available, onDetected],
  );

  useEffect(() => {
    if (available === false) return;
    void load();
  }, [serverId, refreshKey, available, load]);

  useEffect(() => {
    // При смене сервера сбрасываем прежние данные.
    setPlugins([]);
    setGroups([]);
    setPerms([]);
    setLoaded(false);
    setNotice(null);
    setError(null);
    setPluginQuery('');
    setPluginFilter('all');
  }, [serverId]);

  // ── oxidemod.com: сохранённые результаты проверки обновлений ──────────────
  const loadUpdates = useCallback(async () => {
    if (available === false) return;
    try {
      const st = await api.fetchOxideUpdates(serverId);
      setUpdates(st);
      setUpdatesError(null);
    } catch (e) {
      setUpdatesError(errMsg(e, 'Не удалось получить данные oxidemod.com'));
    }
  }, [serverId, available]);

  // При открытии панели и по событию changed читаем кэш бэкенда (без проверки
  // на каждый вход: бэкенд сам обновляет снимок не чаще раза в 24 часа).
  useEffect(() => {
    if (available === false) return;
    void loadUpdates();
  }, [available, refreshKey, loadUpdates]);

  // Пока идёт фоновая проверка oxidemod.com — опрашиваем её состояние.
  useEffect(() => {
    if (!updates?.running) return;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      void loadUpdates();
    }, 1500);
    return () => clearInterval(id);
  }, [updates?.running, loadUpdates]);

  useEffect(() => {
    setUpdates(null);
    setUpdatesError(null);
    setChecking(false);
  }, [serverId]);

  const checkUpdates = async () => {
    setChecking(true);
    setUpdatesError(null);
    try {
      const st = await api.checkOxideUpdates(serverId);
      setUpdates(st);
    } catch (e) {
      setUpdatesError(errMsg(e, 'Не удалось запустить проверку обновлений'));
    } finally {
      setChecking(false);
    }
  };

  const updateByKey = useMemo(() => {
    const map = new Map<string, api.RustOxideUpdateEntry>();
    for (const e of updates?.entries ?? []) map.set(e.key, e);
    return map;
  }, [updates]);

  const pluginRows = useMemo(
    () =>
      plugins.map((p) => {
        const status: PluginStatus = p.status ?? 'loaded';
        const upd = updateByKey.get(api.oxidePluginKey(p.name, p.author));
        const hasUpdate = Boolean(upd && api.isOxideUpdateAvailable(upd.latestVersion, p.version));
        const upToDate = Boolean(upd && upd.latestVersion && p.version && !hasUpdate);
        const tone = pluginTone(status, hasUpdate, upToDate);
        return { p, status, upd, hasUpdate, upToDate, tone };
      }),
    [plugins, updateByKey],
  );

  const filterCounts = useMemo(
    () => ({
      all: pluginRows.length,
      loaded: pluginRows.filter((r) => r.status === 'loaded').length,
      disabled: pluginRows.filter((r) => r.status !== 'loaded').length,
      update: pluginRows.filter((r) => r.hasUpdate).length,
    }),
    [pluginRows],
  );

  const visiblePlugins = useMemo(() => {
    const q = pluginQuery.trim().toLowerCase();
    return pluginRows.filter((r) => {
      if (pluginFilter === 'loaded' && r.status !== 'loaded') return false;
      if (pluginFilter === 'disabled' && r.status === 'loaded') return false;
      if (pluginFilter === 'update' && !r.hasUpdate) return false;
      if (!q) return true;
      return [r.p.name, r.p.title, r.p.author, r.p.version, r.p.file, r.p.error ?? ''].some((v) =>
        String(v ?? '').toLowerCase().includes(q),
      );
    });
  }, [pluginRows, pluginFilter, pluginQuery]);

  const progress =
    updates?.running && updates.progress && updates.progress.total > 0
      ? { done: Math.min(updates.progress.done, updates.progress.total), total: updates.progress.total }
      : null;

  const run = async (
    key: string,
    fn: () => Promise<api.RustSendResult>,
    okText: (res: api.RustSendResult) => string,
    opts: { reload?: boolean; confirmText?: string } = {},
  ): Promise<boolean> => {
    if (opts.confirmText && typeof window !== 'undefined' && !window.confirm(opts.confirmText)) return false;
    setBusy(key);
    setNotice(null);
    try {
      const res = await fn();
      const first = res.output
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 2)
        .join(' ');
      setNotice({ tone: 'ok', text: `${okText(res)}${first ? ` → ${first.slice(0, 220)}` : ''}` });
      onChanged();
      if (opts.reload !== false) await load(true);
      return true;
    } catch (e) {
      const msg = errMsg(e, 'Команда Oxide не выполнена');
      if (/Oxide\/uMod не обнаружен/i.test(msg)) onDetected(false);
      setNotice({ tone: 'err', text: msg });
      return false;
    } finally {
      setBusy(null);
    }
  };

  const reloadPlugin = (name: string) =>
    run(`reload-${name}`, () => api.oxideReload(serverId, name), () => `Плагин ${name} перезагружается`);

  const startPlugin = (name: string) =>
    run(`start-${name}`, () => api.oxideLoad(serverId, name), () => `Плагин ${name} запускается`);

  const reloadAll = () =>
    run('reload-all', () => api.oxideReload(serverId, '*'), () => 'Перезагрузка всех плагинов запущена', {
      confirmText: 'Перезагрузить все плагины Oxide (oxide.reload *)?',
    });

  const loadPlugin = async () => {
    let name = pluginFile.trim().replace(/\.cs$/i, '');
    if (!name) {
      setNotice({ tone: 'err', text: 'Укажите имя файла плагина без .cs (например, Kits)' });
      return;
    }
    if (!PLUGIN_NAME_RE.test(name)) {
      setNotice({ tone: 'err', text: 'Имя плагина: латинские буквы, цифры и _, до 64 символов (без пробелов и пути)' });
      return;
    }
    const ok = await run(`load-${name}`, () => api.oxideLoad(serverId, name), () => `Плагин ${name} загружается`);
    if (ok) setPluginFile('');
  };

  const unloadPlugin = (name: string) =>
    run(`unload-${name}`, () => api.oxideUnload(serverId, name), () => `Плагин ${name} выгружается`, {
      confirmText: `Выгрузить плагин ${name}? Его команды перестанут работать до следующей загрузки.`,
    });

  const submitPermission = () => {
    const target = permTarget.trim();
    const perm = permission.trim();
    if (!target || !perm) {
      setNotice({ tone: 'err', text: 'Укажите цель (SteamID или имя группы) и право (например, kits.use)' });
      return;
    }
    void run(
      'permission',
      () => api.oxidePermission(serverId, { op: permOp, kind: permKind, target, permission: perm }),
      () =>
        permOp === 'grant'
          ? `Право ${perm} выдано (${permKind === 'group' ? 'группа' : 'игрок'} ${target})`
          : `Право ${perm} отозвано (${permKind === 'group' ? 'группа' : 'игрок'} ${target})`,
    );
  };

  const submitGroup = (op: 'add' | 'remove') => {
    const name = groupName.trim();
    if (!name) {
      setNotice({ tone: 'err', text: 'Укажите имя группы (латинские буквы, цифры, _ . -)' });
      return;
    }
    void run(
      `group-${op}`,
      () => api.oxideGroup(serverId, op, name),
      () => (op === 'add' ? `Группа ${name} создана` : `Группа ${name} удалена`),
      op === 'remove' ? { confirmText: `Удалить группу ${name}?` } : {},
    );
  };

  const submitUserGroup = (op: 'add' | 'remove') => {
    const userId = ugUser.trim();
    const group = ugGroup.trim();
    if (!userId || !group) {
      setNotice({ tone: 'err', text: 'Укажите SteamID (или имя) игрока и группу' });
      return;
    }
    void run(
      `usergroup-${op}`,
      () => api.oxideUserGroup(serverId, { op, userId, group }),
      () =>
        op === 'add'
          ? `Игрок ${userId} добавлен в группу ${group}`
          : `Игрок ${userId} убран из группы ${group}`,
    );
  };

  if (available === false) {
    return (
      <Card>
        <CardTitle>
          <span className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-300" /> Oxide / uMod не обнаружен на этом сервере
          </span>
        </CardTitle>
        <p className="text-sm text-muted-foreground mb-2">
          Сервер работает на ванильном Rust (или на неподдерживаемом Carbon), поэтому управление плагинами и правами
          Oxide/uMod недоступно: команды <span className="font-mono">oxide.*</span> на нём не выполняются.
        </p>
        <p className="text-sm text-muted-foreground mb-3">
          Остальные разделы вкладки (консоль, игроки, чат, сервер, баны, журнал) продолжают работать как обычно. Если вы
          только что установили Oxide/uMod — перезапустите сервер и проверьте снова.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" disabled={loading} onClick={() => void load(true)}>
            {loading ? <Spinner /> : <RefreshCw className="h-3.5 w-3.5" />} Проверить снова
          </Button>
          {loading ? <span className="text-xs text-muted-foreground">Опрос сервера…</span> : null}
        </div>
        {error ? <p className="mt-2 text-xs text-red-300">{error}</p> : null}
      </Card>
    );
  }

  if (loading && !loaded) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-72" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (error && !loaded) {
    return (
      <Card>
        <div className="flex items-center gap-2 text-sm text-red-300">
          <AlertTriangle className="h-4 w-4 shrink-0" /> {error}
        </div>
        <Button size="sm" variant="outline" className="mt-3" disabled={loading} onClick={() => void load(true)}>
          {loading ? <Spinner /> : <RefreshCw className="h-3.5 w-3.5" />} Повторить
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">Oxide / uMod{version ? ` ${version}` : ''}</Badge>
          <Badge tone="zinc">плагинов: {plugins.length}</Badge>
          <Badge tone="zinc">групп: {groups.length}</Badge>
          <Badge tone="zinc">прав: {perms.length}</Badge>
          {loading ? <Spinner className="h-3.5 w-3.5 text-muted-foreground" /> : null}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" disabled={busy != null || loading} onClick={() => void load(true)}>
            <RefreshCw className="h-3.5 w-3.5" /> Обновить
          </Button>
          <Button size="sm" variant="outline" disabled={busy != null} onClick={() => void reloadAll()}>
            {busy === 'reload-all' ? <Spinner /> : <RefreshCw className="h-3.5 w-3.5" />} Перезагрузить все
          </Button>
        </div>
      </div>

      {notice ? (
        <div
          className={`rounded-md border px-3 py-2 text-xs ${
            notice.tone === 'ok'
              ? 'border-emerald-700/40 bg-emerald-950/30 text-emerald-300'
              : 'border-red-700/40 bg-red-950/30 text-red-300'
          }`}
        >
          {notice.text}
        </div>
      ) : null}

      <Card>
        <CardTitle>
          <span className="flex items-center gap-2">
            <Puzzle className="h-4 w-4" /> Плагины Oxide ({plugins.length})
          </span>
        </CardTitle>
        <div className="mb-3 rounded-md border border-border bg-black/20 px-3 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-muted-foreground">
              {updatesError ? (
                <span className="text-amber-300">{updatesError}</span>
              ) : !updates ? (
                'Загрузка данных oxidemod.com…'
              ) : !updates.configured ? (
                <>
                  Ссылки на oxidemod.com и проверка обновлений отключены: укажите API-ключ{' '}
                  <span className="font-mono">oxidemodApiKey</span> в настройках плагина (получить:{' '}
                  <a
                    href="https://oxidemod.com/account/api-keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-foreground"
                  >
                    oxidemod.com/account/api-keys
                  </a>
                  ).
                </>
              ) : updates.running || checking ? (
                'Проверка обновлений на oxidemod.com…'
              ) : updates.checkedAt ? (
                <>
                  Обновления oxidemod.com: проверено {formatDateTime(updates.checkedAt)} ({timeAgo(updates.checkedAt)})
                  {updates.error ? <span className="text-amber-300"> · {updates.error}</span> : null}
                </>
              ) : updates.error ? (
                <span className="text-amber-300">{updates.error}</span>
              ) : (
                'Обновления oxidemod.com ещё не проверялись'
              )}
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void checkUpdates()}
              disabled={!updates?.configured || updates?.running || checking}
              title="Одна общая проверка обновлений всех плагинов на oxidemod.com: в API запрашиваются только новые и устаревшие (старше 24 ч) плагины"
            >
              {updates?.running || checking ? <Spinner /> : <RefreshCw className="h-3.5 w-3.5" />} Проверить обновления
            </Button>
          </div>
          {progress ? (
            <div className="mt-2 flex items-center gap-2" data-oxide-progress={`${progress.done}/${progress.total}`}>
              <div className="h-1.5 min-w-24 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${Math.round((progress.done / progress.total) * 100)}%`, backgroundColor: '#38bdf8' }}
                />
              </div>
              <span className="text-[11px] tabular-nums text-muted-foreground">
                проверено {progress.done}/{progress.total} плагинов
              </span>
            </div>
          ) : null}
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            Плагины сверяются с каталогом oxidemod.com по названию и автору: для найденных показываются ссылка на страницу
            и доступность обновления, остальные не отмечаются. База плагинов общая для всех серверов: в API запрашиваются
            только плагины, которых в ней нет или которые проверялись больше 24 часов назад.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <Input
            placeholder="Загрузить плагин из файла: имя без .cs (например, Kits)"
            value={pluginFile}
            onChange={(e) => setPluginFile(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void loadPlugin();
            }}
            className="font-mono sm:max-w-96"
            maxLength={64}
            spellCheck={false}
            autoComplete="off"
          />
          <Button size="sm" variant="outline" disabled={busy != null || !pluginFile.trim()} onClick={() => void loadPlugin()}>
            {busy?.startsWith('load-') ? <Spinner /> : null} Загрузить плагин
          </Button>
        </div>
        <div className="flex flex-col gap-2 mb-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={pluginQuery}
              onChange={(e) => setPluginQuery(e.target.value)}
              placeholder="Поиск плагинов: название, автор, файл…"
              className="pl-8 pr-8"
              maxLength={80}
              spellCheck={false}
              autoComplete="off"
              aria-label="Поиск плагинов"
            />
            {pluginQuery ? (
              <button
                type="button"
                onClick={() => setPluginQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground"
                title="Очистить поиск"
                aria-label="Очистить поиск"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Фильтр плагинов">
              {PLUGIN_FILTERS.map((f) => {
                const active = pluginFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    data-plugin-filter={f.id}
                    onClick={() => setPluginFilter(f.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                      active
                        ? 'border-sky-500/60 bg-sky-500/15 text-sky-200'
                        : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                    }`}
                    style={
                      active
                        ? {
                            borderColor: 'hsl(199 89% 48% / 0.65)',
                            backgroundColor: 'hsl(199 89% 48% / 0.15)',
                            color: 'hsl(201 94% 86%)',
                          }
                        : undefined
                    }
                  >
                    {f.label}
                    <span className={`tabular-nums text-[11px] ${active ? 'text-sky-300/80' : 'opacity-70'}`}>
                      {filterCounts[f.id]}
                    </span>
                  </button>
                );
              })}
            </div>
            {pluginQuery.trim() || pluginFilter !== 'all' ? (
              <span className="text-[11px] text-muted-foreground" data-plugin-count="shown">
                Показано {visiblePlugins.length} из {plugins.length}
              </span>
            ) : null}
          </div>
        </div>
        {plugins.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Плагинов нет — или список не получен. Файлы плагинов должны лежать в{' '}
            <span className="font-mono">oxide/plugins</span> на сервере.
          </p>
        ) : visiblePlugins.length === 0 ? (
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-border px-3 py-3 text-sm text-muted-foreground">
            <span>Плагины не найдены по заданным условиям.</span>
            <Button
              size="xs"
              variant="outline"
              onClick={() => {
                setPluginQuery('');
                setPluginFilter('all');
              }}
            >
              Сбросить поиск и фильтр
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {visiblePlugins.map(({ p, status, upd, hasUpdate, upToDate, tone }) => (
              <div
                key={`${p.index}-${p.file}`}
                data-plugin={p.name}
                data-plugin-status={status}
                data-plugin-tone={tone}
                className={`rounded-md border px-3 py-2.5 transition-colors ${PLUGIN_TONE_CLASS[tone]}`}
                style={PLUGIN_TONE_STYLE[tone]}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-medium break-words">{p.name}</span>
                      {p.title && p.title !== p.name ? (
                        <span className="text-[11px] text-muted-foreground break-words">{p.title}</span>
                      ) : null}
                      {status === 'unloaded' ? (
                        <Badge tone="zinc" title="Плагин выгружен (oxide.unload) — не запущен">
                          отключён
                        </Badge>
                      ) : null}
                      {status === 'error' ? (
                        <Badge tone="red" title="Плагин есть на диске, но не запустился из-за ошибки">
                          ошибка запуска
                        </Badge>
                      ) : null}
                      {upd && hasUpdate ? (
                        <Badge
                          tone="amber"
                          title={`Установлена версия ${p.version || '—'}, на oxidemod.com — ${upd.latestVersion}`}
                        >
                          доступно обновление: {upd.latestVersion}
                        </Badge>
                      ) : null}
                      {upd && !hasUpdate && upToDate ? (
                        <Badge tone="green" title={`На oxidemod.com та же версия (${upd.latestVersion})`}>
                          актуально
                        </Badge>
                      ) : null}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                      <span>
                        Версия: <span className="font-mono">{p.version || '—'}</span>
                      </span>
                      <span>Автор: {p.author || '—'}</span>
                      <span className="font-mono">
                        {p.file}
                        {p.durationSeconds != null ? ` · ${p.durationSeconds.toFixed(2)} с` : ''}
                      </span>
                      {upd ? (
                        <a
                          href={upd.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sky-300 hover:underline"
                          title={`Страница плагина на oxidemod.com: ${upd.name} — ${upd.author}`}
                        >
                          <ExternalLink className="h-3 w-3" /> oxidemod.com
                        </a>
                      ) : null}
                    </div>
                    {status === 'error' && p.error ? (
                      <pre className="mt-1.5 max-h-40 overflow-auto whitespace-pre-wrap break-words rounded bg-black/25 px-2 py-1.5 font-mono text-[11px] leading-snug text-red-300">
                        {p.error}
                      </pre>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5 shrink-0">
                    {status === 'loaded' ? (
                      <>
                        <Button
                          size="xs"
                          variant="outline"
                          disabled={busy != null}
                          onClick={() => void reloadPlugin(p.name)}
                          title="oxide.reload <плагин>"
                        >
                          {busy === `reload-${p.name}` ? <Spinner className="h-3 w-3" /> : null} Перезагрузить
                        </Button>
                        <Button
                          size="xs"
                          variant="danger"
                          disabled={busy != null}
                          onClick={() => void unloadPlugin(p.name)}
                          title="oxide.unload <плагин>"
                        >
                          {busy === `unload-${p.name}` ? <Spinner className="h-3 w-3" /> : null} Выгрузить
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="xs"
                        variant="outline"
                        disabled={busy != null}
                        onClick={() => void startPlugin(p.name)}
                        title="oxide.load <плагин>"
                      >
                        {busy === `start-${p.name}` ? <Spinner className="h-3 w-3" /> : null} Запустить
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-2 text-[11px] text-muted-foreground">
          «Загрузить плагин» выполняет <span className="font-mono">oxide.load &lt;имя&gt;</span> для файла из{' '}
          <span className="font-mono">oxide/plugins</span>. «Перезагрузить» и «Выгрузить» действуют на запущенные плагины;
          «Запустить» загружает отключённый или не запустившийся плагин (<span className="font-mono">oxide.load &lt;имя&gt;</span>).
        </p>
      </Card>

      <Card>
        <CardTitle>
          <span className="flex items-center gap-2">
            <KeyRound className="h-4 w-4" /> Права и группы Oxide
          </span>
        </CardTitle>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> Группы ({groups.length})
            </div>
            {groups.length === 0 ? (
              <p className="text-xs text-muted-foreground">Группы не получены.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {groups.map((g) => (
                  <Badge key={g} tone="purple">
                    {g}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5" /> Зарегистрированные права ({perms.length})
            </div>
            {perms.length === 0 ? (
              <p className="text-xs text-muted-foreground">Список прав пуст или не получен.</p>
            ) : (
              <div className="max-h-40 overflow-y-auto rounded-md border border-border p-2 flex flex-wrap gap-1">
                {perms.map((p) => (
                  <span key={p} className="font-mono text-[11px] rounded bg-black/30 px-1.5 py-0.5">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="rounded-md border border-border p-3">
            <div className="text-sm font-medium mb-2">Выдать или отозвать право</div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <Select value={permOp} onValueChange={(v) => setPermOp(v === 'revoke' ? 'revoke' : 'grant')} placeholder="Операция">
                <SelectItem value="grant">Выдать (grant)</SelectItem>
                <SelectItem value="revoke">Отозвать (revoke)</SelectItem>
              </Select>
              <Select value={permKind} onValueChange={(v) => setPermKind(v === 'group' ? 'group' : 'user')} placeholder="Кому">
                <SelectItem value="user">Игроку (user)</SelectItem>
                <SelectItem value="group">Группе (group)</SelectItem>
              </Select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
              <Input
                placeholder={permKind === 'group' ? 'Имя группы (например, admin)' : 'SteamID игрока (17 цифр)'}
                value={permTarget}
                onChange={(e) => setPermTarget(e.target.value)}
                className="font-mono"
                spellCheck={false}
                autoComplete="off"
              />
              <Input
                placeholder="Право (например, kits.use)"
                value={permission}
                onChange={(e) => setPermission(e.target.value)}
                className="font-mono"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
            <Button size="sm" disabled={busy != null} onClick={() => submitPermission()}>
              {busy === 'permission' ? <Spinner /> : <KeyRound className="h-3.5 w-3.5" />}{' '}
              {permOp === 'grant' ? 'Выдать право' : 'Отозвать право'}
            </Button>
            <p className="mt-2 text-[11px] text-muted-foreground font-mono">oxide.{permOp} {permKind} &lt;цель&gt; &lt;право&gt;</p>
          </div>

          <div className="space-y-4">
            <div className="rounded-md border border-border p-3">
              <div className="text-sm font-medium mb-2">Группы</div>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  placeholder="Имя группы (например, vip)"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="font-mono"
                  maxLength={64}
                  spellCheck={false}
                  autoComplete="off"
                />
                <Button size="sm" variant="outline" disabled={busy != null} onClick={() => submitGroup('add')}>
                  {busy === 'group-add' ? <Spinner /> : null} Создать
                </Button>
                <Button size="sm" variant="danger" disabled={busy != null} onClick={() => submitGroup('remove')}>
                  {busy === 'group-remove' ? <Spinner /> : null} Удалить
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground font-mono">oxide.group add|remove &lt;группа&gt;</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="text-sm font-medium mb-2">Группа игрока</div>
              <div className="flex flex-col sm:flex-row gap-2 mb-2">
                <Input
                  placeholder="SteamID или имя игрока"
                  value={ugUser}
                  onChange={(e) => setUgUser(e.target.value)}
                  className="font-mono"
                  spellCheck={false}
                  autoComplete="off"
                />
                <Input
                  placeholder="Группа"
                  value={ugGroup}
                  onChange={(e) => setUgGroup(e.target.value)}
                  className="font-mono"
                  maxLength={64}
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" disabled={busy != null} onClick={() => submitUserGroup('add')}>
                  {busy === 'usergroup-add' ? <Spinner /> : null} Добавить в группу
                </Button>
                <Button size="sm" variant="danger" disabled={busy != null} onClick={() => submitUserGroup('remove')}>
                  {busy === 'usergroup-remove' ? <Spinner /> : null} Убрать из группы
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground font-mono">oxide.usergroup add|remove &lt;игрок&gt; &lt;группа&gt;</p>
            </div>
          </div>
        </div>
        {error ? <p className="mt-3 text-xs text-red-300">{error}</p> : null}
        <p className="mt-3 text-[11px] text-muted-foreground">
          Списки групп и прав читаются командами <span className="font-mono">oxide.show groups</span> и{' '}
          <span className="font-mono">oxide.show perms</span>. Поддерживаются только Oxide и uMod; плагины Carbon не
          управляются.
        </p>
      </Card>
    </div>
  );
}
