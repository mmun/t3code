import { threadWokeAt } from "@t3tools/client-runtime/state/thread-settled";
import { useGT } from "gt-react";
import { CircleCheckIcon, CircleIcon, ClockIcon } from "lucide-react";
import { type ReactNode } from "react";

import { cn } from "~/lib/utils";
import { useUiStateStore } from "../../uiStateStore";
import { resolveThreadLastVisitedAt } from "../Sidebar.logic";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";
import type { GroupMember } from "./groupSections";
import { resolveSidebarThreadStatus, TopStatusIcon } from "./SidebarThreadRow";

const priority = [
  "input",
  "approval",
  "action",
  "request",
  "limited",
  "failed",
  "connection",
  "woke",
  "done",
  "working",
  "waiting",
  "snoozed",
  "settled",
  "idle",
] as const;

type State = (typeof priority)[number];
type Count = { state: State; label: string; icon: ReactNode; count: number };

function countStates(
  rows: readonly GroupMember[],
  localVisits: Readonly<Record<string, string>>,
  now: string,
  gt: ReturnType<typeof useGT>,
) {
  const counts = new Map<State, Count>();
  const add = (state: State, label: string, icon: ReactNode) => {
    const existing = counts.get(state);
    if (existing) existing.count++;
    else counts.set(state, { state, label, icon, count: 1 });
  };
  for (const row of rows) {
    if (row.section === "settled") {
      add(
        "settled",
        gt({ context: "sidebar section" })`Settled`,
        <CircleCheckIcon className="size-3.5 text-muted-foreground" />,
      );
      continue;
    }
    if (row.section === "snoozed") {
      add(
        "snoozed",
        gt({ context: "sidebar section" })`Snoozed`,
        <ClockIcon className="size-3.5 text-info-foreground" />,
      );
      continue;
    }
    const { thread, key } = row;
    const { status, topStatus } = resolveSidebarThreadStatus(
      thread,
      resolveThreadLastVisitedAt(thread.lastVisitedAt, localVisits[key]),
      threadWokeAt(thread, { now }),
      gt,
    );
    if (!topStatus) {
      add("idle", gt`Idle`, <CircleIcon className="size-3 text-muted-foreground" />);
      continue;
    }
    const state = status === "limited" ? status : topStatus.icon;
    const label = state === "working" ? gt({ context: "thread status" })`Working` : topStatus.label;
    add(state, label, <TopStatusIcon icon={topStatus.icon} className={topStatus.className} />);
  }
  return priority.flatMap((state) => counts.get(state) ?? []);
}

export function GroupStateCounts(props: {
  rows: readonly GroupMember[];
  total: number;
  partial: boolean;
  now: string;
  menuOpen: boolean;
  disabled: boolean;
}) {
  const gt = useGT();
  const visits = useUiStateStore((state) => state.threadLastVisitedAtById);
  const counts = countStates(props.rows, visits, props.now, gt);
  const total = `${props.total}${props.partial ? "+" : ""}`;
  return (
    <SharedTooltipTrigger
      render={
        <span className="flex max-w-[56%] min-w-0 shrink-0 items-center gap-2 text-xs font-normal text-secondary-label tabular-nums" />
      }
      side="right"
      disabled={props.disabled}
      label={
        <span className="grid gap-1 py-0.5 text-xs tabular-nums">
          {counts.map(({ state, label, count, icon }) => (
            <span className="flex items-center gap-2" key={state}>
              {icon}
              {label}
              <span className="ms-auto ps-3">
                {count}
                {props.partial && state === "settled" ? "+" : ""}
              </span>
            </span>
          ))}
        </span>
      }
    >
      <span className="sr-only">
        {counts.map(({ label, count }) => `${label} ${count}`).join(", ")}
      </span>
      <span aria-hidden className="flex h-5 min-w-0 flex-wrap justify-end gap-x-2 overflow-hidden">
        {counts.map(({ state, icon, count }) =>
          state === "idle" ? null : (
            <span
              key={state}
              data-thread-state={state}
              className="inline-flex h-5 shrink-0 items-center gap-0.5"
            >
              {icon}
              {counts.length > 1 ? count : null}
            </span>
          ),
        )}
      </span>
      <span
        aria-hidden
        className={cn(
          "min-w-3 shrink-0 text-center not-any-pointer-coarse:group-has-[[data-sidebar-action-for]:focus-visible]/thread-group:opacity-0 not-any-pointer-coarse:group-any-hover/thread-group:opacity-0",
          props.menuOpen && "not-any-pointer-coarse:opacity-0",
        )}
      >
        {total}
      </span>
    </SharedTooltipTrigger>
  );
}
