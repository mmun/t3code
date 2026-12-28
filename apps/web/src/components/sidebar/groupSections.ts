import { scopedThreadKey, scopeThreadRef } from "@t3tools/client-runtime/environment";
import type { EnvironmentThreadShell as Thread } from "@t3tools/client-runtime/state/models";
import type { ThreadId } from "@t3tools/contracts/baseSchemas";
import type { ScopedThreadRef } from "@t3tools/contracts/environment";
import type { SidebarSection } from "../Sidebar.logic";

export const groupMemberKey = (thread: Thread) =>
  scopedThreadKey(scopeThreadRef(thread.environmentId, thread.id));

export function launchParent(
  thread: Thread,
  transcript: {
    readonly items: readonly {
      readonly item: {
        readonly type: string;
        readonly senderThreadId?: ThreadId | undefined;
        readonly linkedSender?: ScopedThreadRef | undefined;
      };
    }[];
  },
) {
  // Later messages can come from reviewers and siblings. Only the first prompt identifies a launcher.
  const first = transcript.items.find(({ item }) => item.type === "user_message")?.item;
  if (first?.type !== "user_message") return null;
  if (first.linkedSender) return scopedThreadKey(first.linkedSender);
  return first.senderThreadId
    ? scopedThreadKey(scopeThreadRef(thread.environmentId, first.senderThreadId))
    : null;
}

export function directParent(thread: Thread) {
  if (thread.delegatedFrom) return scopedThreadKey(thread.delegatedFrom);
  const parent =
    thread.lineage.parentThreadId ??
    (thread.forkedFrom?.type === "run" ? thread.forkedFrom.threadId : null);
  return parent ? scopedThreadKey(scopeThreadRef(thread.environmentId, parent)) : null;
}

export function groupRows(input: {
  id: string;
  section: SidebarSection;
  members: readonly Thread[];
  collapsed: boolean;
  routeKey: string | null;
}) {
  return input.members.map((thread) => {
    const key = groupMemberKey(thread);
    return {
      key,
      thread,
      section: input.section,
      navigationParent: input.id,
      hidden: input.collapsed && key !== input.routeKey,
    };
  });
}

export type GroupMember = ReturnType<typeof groupRows>[number];
