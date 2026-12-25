/**
 * Rust Admin — idle connection tracker.
 *
 * The live WebRCON socket exists only while somebody looks at the tab. The
 * frontend polls its data every 15 seconds while the tab is visible; every
 * plugin request for a server calls `touch(serverId)`. When a server has an
 * active socket but nothing has touched it for longer than the idle timeout,
 * `onIdle(serverId)` fires and the backend closes the socket (the next visit
 * to the tab reopens it on demand).
 *
 * Pure timer logic with injectable clock, so it is unit-testable without the
 * panel. When nobody has the tab open the only background cost left is one
 * sweep every `sweepIntervalMs` over an in-memory map (microseconds).
 */

export const DEFAULT_IDLE_TIMEOUT_MS = 180_000;
export const DEFAULT_SWEEP_INTERVAL_MS = 30_000;

/**
 * @param {object} opts
 * @param {() => string[]} [opts.getActiveIds]  Ids that currently hold a live socket.
 * @param {(serverId: string) => void} [opts.onIdle]  Called once per server that exceeded the timeout.
 * @param {number | (() => number)} [opts.timeoutMs]  Idle timeout; 0 disables expiry.
 * @param {number} [opts.sweepIntervalMs]
 * @param {() => number} [opts.now]
 */
export function createIdleTracker({
  getActiveIds = () => [],
  onIdle = () => {},
  timeoutMs = DEFAULT_IDLE_TIMEOUT_MS,
  sweepIntervalMs = DEFAULT_SWEEP_INTERVAL_MS,
  now = () => Date.now(),
} = {}) {
  /** serverId -> last activity timestamp */
  const lastSeen = new Map();
  let timer = null;

  const resolveTimeout = () => {
    const raw = typeof timeoutMs === 'function' ? timeoutMs() : timeoutMs;
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  /** Record activity for a server (any API request or command for it). */
  function touch(serverId) {
    if (serverId === undefined || serverId === null) return;
    lastSeen.set(String(serverId), now());
  }

  /** Drop the activity record for a server (disconnect/settings change). */
  function forget(serverId) {
    lastSeen.delete(String(serverId));
  }

  /** Check every active connection once; returns the ids that were closed. */
  function sweep() {
    const t = now();
    const timeout = resolveTimeout();
    let active;
    try {
      active = (getActiveIds() ?? []).map(String);
    } catch {
      active = [];
    }
    const activeSet = new Set(active);
    if (timeout <= 0) return [];

    // Prune records of servers without a live socket so the map cannot grow forever.
    for (const id of [...lastSeen.keys()]) {
      if (!activeSet.has(id)) lastSeen.delete(id);
    }

    const expired = [];
    for (const id of activeSet) {
      if (!lastSeen.has(id)) {
        // Unknown connection (opened outside the normal request path): give it a full grace period.
        lastSeen.set(id, t);
        continue;
      }
      if (t - lastSeen.get(id) >= timeout) expired.push(id);
    }

    for (const id of expired) {
      lastSeen.delete(id);
      try {
        onIdle(id);
      } catch {
        /* a failing listener must never stop the sweeper */
      }
    }
    return expired;
  }

  function start() {
    if (timer) return;
    timer = setInterval(() => {
      try {
        sweep();
      } catch {
        /* keep sweeping */
      }
    }, Math.max(10, Number(sweepIntervalMs) || DEFAULT_SWEEP_INTERVAL_MS));
    if (typeof timer.unref === 'function') timer.unref();
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    lastSeen.clear();
  }

  return {
    touch,
    forget,
    sweep,
    start,
    stop,
    isRunning: () => timer !== null,
    trackedCount: () => lastSeen.size,
  };
}
