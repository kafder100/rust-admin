/**
 * Rust Admin — игроки онлайн: кик, бан (бессрочный и временный), мут.
 */
import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, RefreshCw, Users } from 'lucide-react';
import * as api from '../api';
import type { RustPlayer } from '../api';
import { Button, Card, CardTitle, Input, Spinner } from '../ui';
import { errMsg, formatDuration, timeAgo } from '../format';

interface Notice {
  tone: 'ok' | 'err';
  text: string;
}

export function PlayersPanel({
  serverId,
  players,
  playersAt,
  connected,
  liveError,
  onRefresh,
  onChanged,
  now,
}: {
  serverId: string;
  players: RustPlayer[];
  playersAt: string | null;
  connected: boolean;
  liveError: string | null;
  onRefresh: () => Promise<void> | void;
  onChanged: () => void;
  /** Текущее время (обновляется родителем), чтобы «В игре» тикало без нового запроса. */
  now?: number;
}) {
  const [query, setQuery] = useState('');
  const [reason, setReason] = useState('');
  const [days, setDays] = useState('');
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [enrichment, setEnrichment] = useState<Record<string, api.RustPlayerEnrichment>>({});
  const [geoBusy, setGeoBusy] = useState(false);
  const [banError, setBanError] = useState<string | null>(null);
  const nowMs = now ?? Date.now();
  // Секунды, прошедшие с момента получения снимка playerlist: прибавляем их к
  // ConnectedSeconds каждого игрока, чтобы время в игре шло в формате ЧЧ:ММ:СС.
  const parsedAt = playersAt ? Date.parse(playersAt) : NaN;
  const elapsedSeconds = Number.isFinite(parsedAt) ? Math.max(0, Math.floor((nowMs - parsedAt) / 1000)) : 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return players;
    return players.filter(
      (p) => p.name.toLowerCase().includes(q) || p.steamId.toLowerCase().includes(q) || p.address.toLowerCase().includes(q),
    );
  }, [players, query]);

  // Страна игрока по IP: спрашиваем бэкенд после загрузки списка игроков.
  // Если в ответе остались необработанные IP (pending > 0) — дочитываем.
  const playersKey = useMemo(() => players.map((p) => `${p.steamId}:${p.address}`).join('|'), [players]);
  useEffect(() => {
    let cancelled = false;
    if (players.length === 0) {
      setEnrichment({});
      setGeoBusy(false);
      return;
    }
    const payload = players.map((p) => ({ steamId: p.steamId, address: p.address }));
    setGeoBusy(true);
    (async () => {
      for (let round = 0; round < 8 && !cancelled; round += 1) {
        try {
          const res = await api.fetchPlayersEnrichment(serverId, payload);
          if (cancelled) return;
          setEnrichment((prev) => ({ ...prev, ...res.players }));
          setBanError(res.banError ?? null);
          if (res.pending <= 0) break;
        } catch {
          break;
        }
        await new Promise((r) => setTimeout(r, 1500));
      }
      if (!cancelled) setGeoBusy(false);
    })();
    return () => {
      cancelled = true;
    };
    // playersKey/playersAt покрывают изменения списка игроков и его обновления.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serverId, playersKey, playersAt]);

  const run = async (key: string, fn: () => Promise<api.RustSendResult>) => {
    setBusyKey(key);
    setNotice(null);
    try {
      const res = await fn();
      const firstOut = res.output.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)[0];
      setNotice({
        tone: 'ok',
        text: `Команда отправлена: ${res.sent}${firstOut ? ` → ${firstOut.slice(0, 200)}` : ''}`,
      });
      await Promise.resolve(onRefresh());
      onChanged();
    } catch (e) {
      setNotice({ tone: 'err', text: errMsg(e, 'Не удалось выполнить действие') });
    } finally {
      setBusyKey(null);
    }
  };

  const kick = (p: RustPlayer) =>
    run(`kick-${p.steamId}`, () => api.kickPlayer(serverId, { steamId: p.steamId, reason: reason.trim() || undefined }));

  const ban = (p: RustPlayer) => {
    const rawDays = days.trim();
    if (rawDays !== '') {
      const n = Number(rawDays);
      if (!Number.isInteger(n) || n < 1 || n > 3650) {
        setNotice({ tone: 'err', text: 'Срок бана должен быть целым числом от 1 до 3650 дней (или оставьте поле пустым для бессрочного бана)' });
        return;
      }
      return run(`ban-${p.steamId}`, () =>
        api.tempbanPlayer(serverId, { steamId: p.steamId, name: p.name, reason: reason.trim() || undefined, days: n }),
      );
    }
    return run(`ban-${p.steamId}`, () =>
      api.banPlayer(serverId, { steamId: p.steamId, name: p.name, reason: reason.trim() || undefined }),
    );
  };

  const mute = (p: RustPlayer, muted: boolean) =>
    run(`mute-${p.steamId}`, () => api.mutePlayer(serverId, p.steamId, muted));

  const refresh = async () => {
    setRefreshing(true);
    try {
      await Promise.resolve(onRefresh());
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <CardTitle>
          <span className="flex items-center gap-2 mb-0">
            <Users className="h-4 w-4" /> Игроки онлайн ({filtered.length}
            {filtered.length !== players.length ? ` из ${players.length}` : ''})
            {playersAt ? (
              <span className="font-normal text-xs text-muted-foreground">
                · обновлено {timeAgo(playersAt, nowMs)}
              </span>
            ) : null}
          </span>
        </CardTitle>
        <Button size="sm" variant="outline" onClick={() => void refresh()} disabled={refreshing}>
          {refreshing ? <Spinner /> : <RefreshCw className="h-3.5 w-3.5" />} Обновить список
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_180px] gap-2 mb-3">
        <Input placeholder="Фильтр по имени, SteamID или IP…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Input placeholder="Причина кика или бана (необязательно)" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={128} />
        <Input
          placeholder="Срок бана, дней (пусто = навсегда)"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          inputMode="numeric"
        />
      </div>

      {!connected && players.length === 0 ? (
        <p className="text-sm text-muted-foreground mb-3">
          RCON не подключён. Как только соединение установится, список игроков загрузится автоматически.
        </p>
      ) : null}
      {liveError ? <p className="mb-3 text-xs text-amber-300">Не удалось обновить данные: {liveError}</p> : null}

      {players.length === 0 ? (
        connected ? (
          <p className="text-sm text-muted-foreground">
            На сервере сейчас нет игроков — или данные ещё не получены. Нажмите «Обновить список».
          </p>
        ) : null
      ) : filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground">Нет игроков, подходящих под фильтр «{query}».</p>
      ) : (
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-2">Игрок</th>
                <th className="px-3 py-2">Страна</th>
                <th className="px-3 py-2">Бан-лист</th>
                <th className="px-3 py-2">SteamID</th>
                <th className="px-3 py-2 hidden md:table-cell">Пинг</th>
                <th className="px-3 py-2 hidden md:table-cell">Здоровье</th>
                <th className="px-3 py-2 text-right">Действия</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const key = p.steamId;
                const info = enrichment[p.steamId];
                const geo = info?.geo ?? null;
                const banInfo = info?.ban ?? null;
                const banLink = `https://rust-admin.ru/ban-list?q=${encodeURIComponent(p.steamId)}&status=active`;
                return (
                  <tr key={key} className="border-t border-border align-top">
                    <td className="px-3 py-2">
                      <div className="font-medium">{p.name || <span className="text-muted-foreground">Без имени</span>}</div>
                      {p.address ? <div className="font-mono text-[11px] text-muted-foreground">{p.address}</div> : null}
                      {/* Время в игре — всегда видно, без привязки к ширине экрана (раньше колонка скрывалась на < lg). */}
                      <div
                        className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground"
                        title="Время игрока на сервере: часы:минуты:секунды"
                      >
                        В игре: {formatDuration(p.connectedSeconds + elapsedSeconds)}
                      </div>
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap" data-player-country={p.steamId}>
                      {geo ? (
                        <span
                          className="inline-flex max-w-[11rem] items-center gap-1.5"
                          title={`${geo.country} (${geo.countryCode})`}
                          data-country-code={geo.countryCode}
                        >
                          {geo.flagUrl ? (
                            <img
                              src={geo.flagUrl}
                              alt={geo.countryCode}
                              width={18}
                              height={13}
                              loading="lazy"
                              className="h-[13px] w-[18px] shrink-0 rounded-sm object-cover"
                            />
                          ) : (
                            <span aria-hidden="true">{geo.flag || geo.countryCode}</span>
                          )}
                          <span className="truncate">{geo.country}</span>
                        </span>
                      ) : (
                        <span
                          className="text-muted-foreground"
                          title={
                            !info
                              ? 'Определяется…'
                              : 'Страна не определена (локальный IP или нет данных)'
                          }
                        >
                          {!info && geoBusy ? '…' : '—'}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 align-top" data-player-ban={p.steamId} data-ban-status={banInfo?.status ?? 'unknown'}>
                      <div className="flex min-w-[10rem] max-w-[17rem] flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {banInfo?.status === 'banned' ? (
                            <span
                              className="inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium"
                              style={{
                                borderColor: 'hsl(0 84% 60% / 0.8)',
                                backgroundColor: 'hsl(0 84% 60% / 0.14)',
                                color: 'hsl(0 93% 82%)',
                              }}
                              title={`Активных банов на других проектах: ${banInfo.items.length}`}
                            >
                              Забанен{banInfo.items.length > 1 ? ` (${banInfo.items.length})` : ''}
                            </span>
                          ) : banInfo?.status === 'clean' ? (
                            <span
                              className="inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium"
                              style={{
                                borderColor: 'hsl(160 84% 39% / 0.7)',
                                backgroundColor: 'hsl(160 84% 39% / 0.12)',
                                color: 'hsl(152 76% 80%)',
                              }}
                            >
                              Нет банов
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center rounded border border-border px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                              title={banError || 'Проверка в бан-листе ещё не завершена'}
                            >
                              {!info && geoBusy ? 'Проверка…' : 'Нет данных'}
                            </span>
                          )}
                          <a
                            href={banLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-sky-300 hover:underline"
                            title="Открыть игрока в бан-листе rust-admin.ru"
                          >
                            бан-лист <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                        {banInfo?.status === 'banned' && banInfo.items.length > 0 ? (
                          <ul className="space-y-0.5 text-[11px] text-muted-foreground">
                            {banInfo.items.slice(0, 2).map((b, i) => (
                              <li
                                key={`${b.project}-${i}`}
                                className="truncate"
                                title={`${b.project ? `${b.project}: ` : ''}${b.reason}${b.date ? ` (${b.date})` : ''}`}
                              >
                                <span className="text-red-300">{b.reason || 'Причина не указана'}</span>
                                {b.project ? <span> · {b.project}</span> : null}
                              </li>
                            ))}
                            {banInfo.items.length > 2 ? <li>ещё {banInfo.items.length - 2}…</li> : null}
                          </ul>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-3 py-2 font-mono text-xs">{p.steamId}</td>
                    <td className="px-3 py-2 hidden md:table-cell font-mono text-xs">{p.ping} мс</td>
                    <td className="px-3 py-2 hidden md:table-cell font-mono text-xs">
                      {p.health > 0 ? Math.round(p.health) : '—'}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <Button
                          size="xs"
                          variant="outline"
                          disabled={busyKey != null}
                          onClick={() => void kick(p)}
                          title="Кикнуть игрока с сервера (kick)"
                        >
                          {busyKey === `kick-${p.steamId}` ? <Spinner className="h-3 w-3" /> : null} Кик
                        </Button>
                        <Button
                          size="xs"
                          variant="danger"
                          disabled={busyKey != null}
                          onClick={() => void ban(p)}
                          title={days.trim() ? `Забанить на ${days.trim()} дн.` : 'Забанить навсегда'}
                        >
                          {busyKey === `ban-${p.steamId}` ? <Spinner className="h-3 w-3" /> : null}{' '}
                          {days.trim() ? 'Бан на срок' : 'Бан'}
                        </Button>
                        <Button
                          size="xs"
                          variant="outline"
                          disabled={busyKey != null}
                          onClick={() => void mute(p, true)}
                          title="Запретить игроку писать в чат (mute)"
                        >
                          {busyKey === `mute-${p.steamId}` ? <Spinner className="h-3 w-3" /> : null} Мут
                        </Button>
                        <Button
                          size="xs"
                          variant="ghost"
                          disabled={busyKey != null}
                          onClick={() => void mute(p, false)}
                          title="Разрешить игроку снова писать в чат (unmute)"
                        >
                          Размут
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {notice ? (
        <p className={`mt-3 text-xs ${notice.tone === 'ok' ? 'text-emerald-300' : 'text-red-300'}`}>{notice.text}</p>
      ) : null}

      <div className="mt-3 text-[11px] text-muted-foreground space-y-1">
        <p>
          <span className="font-mono">Кик</span> — <span className="font-mono">kick &lt;SteamID&gt; &quot;причина&quot;</span>.
          <span className="ml-2 font-mono">Бан</span> — <span className="font-mono">banid &lt;SteamID&gt; &quot;имя&quot; &quot;причина&quot;</span>
          {days.trim() ? ' с указанием срока в днях' : ''}; после бана игрок кикается и конфигурация сохраняется
          (<span className="font-mono">server.writecfg</span>).
        </p>
        <p>
          <span className="font-mono">Мут / Размут</span> — <span className="font-mono">mute</span> /{' '}
          <span className="font-mono">unmute</span> (встроенное ограничение текстового чата Rust). Поле «Срок бана» применяется к
          кнопке бана, поле «Причина» — к кику и бану.
        </p>
      </div>
    </Card>
  );
}
