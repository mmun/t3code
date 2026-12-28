import type { EnvironmentThreadShell as Thread } from "@t3tools/client-runtime/state/models";
import { effectiveSnoozed } from "@t3tools/client-runtime/state/thread-settled";
import type { ThreadGroup } from "@t3tools/contracts/orchestrationV2";
import * as Schema from "effect/Schema";
import { useEffect, useState } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useSnoozeWakeClock } from "../Sidebar.logic";
import { groupMemberKey } from "./groupSections";

const Timers = Schema.Array(
  Schema.Struct({
    groupId: Schema.String,
    snoozedAt: Schema.String,
    snoozedUntil: Schema.String,
  }),
);
type Timer = (typeof Timers.Type)[number];
const EMPTY_TIMERS: readonly Timer[] = [];

export function liveTimers(timers: readonly Timer[], threads: readonly Thread[], clock: number) {
  const now = new Date(clock).toISOString();
  const live = new Map<string, Timer>();
  for (const timer of timers) {
    if (Date.parse(timer.snoozedUntil) > clock) live.set(timer.groupId, timer);
  }
  // A new request or failure wakes the whole group. Never let an old timer hide it
  // again once the request is answered, even after a reload.
  for (const thread of threads) {
    if (live.size === 0) break;
    if (!thread.group || thread.archivedAt != null || thread.settledOverride === "settled")
      continue;
    const timer = live.get(thread.group.id);
    if (timer && !effectiveSnoozed({ ...thread, ...timer }, { now })) live.delete(timer.groupId);
  }
  return live;
}

export function useSidebarGroupRows(
  threads: readonly Thread[],
  promoted: readonly Thread[],
  flat: boolean,
  folders: boolean,
) {
  const [focusedId, setFocusedId] = useState<string | null>(null);
  // Read membership before Flat view or focus removes group metadata from the rows.
  const groups = new Map<string, ThreadGroup>();
  if (!folders) {
    for (const thread of threads) {
      if (thread.archivedAt === null && thread.group && !groups.has(thread.group.id)) {
        groups.set(thread.group.id, thread.group);
      }
    }
  }
  const focusedGroup = focusedId ? (groups.get(focusedId) ?? null) : null;
  if (focusedId !== null && !focusedGroup) setFocusedId(null);
  const [timers, setTimers] = useLocalStorage("t3code:sidebar:group-snoozes", EMPTY_TIMERS, Timers);
  const clock = useSnoozeWakeClock(timers);
  const live = liveTimers(timers, threads, clock);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- Remove expired or interrupted timers from browser storage so a remount cannot snooze the group again.
  useEffect(() => {
    if (live.size === timers.length) return;
    const expired = timers.filter((timer) => !live.has(timer.groupId));
    setTimers((current) =>
      current.filter(
        (timer) =>
          !expired.some(
            (old) => old.groupId === timer.groupId && old.snoozedAt === timer.snoozedAt,
          ),
      ),
    );
  }, [live, timers, setTimers]);
  const setGroupSnooze = (groupId: string, snoozedUntil: string | null) => {
    const snoozedAt = new Date().toISOString();
    setTimers((current) => {
      const next = current.filter(
        (timer) => timer.groupId !== groupId && timer.snoozedUntil > snoozedAt,
      );
      if (snoozedUntil) next.push({ groupId, snoozedAt, snoozedUntil });
      return next;
    });
  };
  // Focus looks inside a group, so only the members' own snoozes apply.
  const projection = focusedGroup
    ? projectGroupRows(
        promoted.filter((t) => t.group?.id === focusedGroup.id),
        new Map(),
        true,
      )
    : projectGroupRows(promoted, live, flat);
  return { timers: live, setGroupSnooze, ...projection, groups, focusedGroup, setFocusedId };
}

/** Apply a group timer to the displayed rows only. Individual snoozes survive waking the group. */
export function projectGroupRows(
  threads: readonly Thread[],
  timers: ReadonlyMap<string, Timer>,
  flat: boolean,
) {
  const wakeGroups = new Map<string, string>();
  if (!flat && !timers.size) return { rows: threads, wakeGroups };
  const rows = threads.map((thread) => {
    if (!thread.group) return thread;
    const timer = timers.get(thread.group.id);
    if (
      timer &&
      thread.settledOverride !== "settled" &&
      (thread.snoozedUntil == null || thread.snoozedUntil < timer.snoozedUntil)
    ) {
      wakeGroups.set(groupMemberKey(thread), timer.groupId);
      return {
        ...thread,
        group: flat ? null : thread.group,
        snoozedAt: timer.snoozedAt,
        snoozedUntil: timer.snoozedUntil,
      };
    }
    return flat ? { ...thread, group: null } : thread;
  });
  return { rows, wakeGroups };
}

export function shelfRowCount(threads: readonly Thread[]) {
  let rows = 0;
  const seen = new Set<string>();
  for (const thread of threads) {
    if (thread.group) {
      if (seen.has(thread.group.id)) continue;
      seen.add(thread.group.id);
    }
    rows++;
  }
  return rows;
}
