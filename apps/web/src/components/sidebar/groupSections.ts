import { scopedThreadKey, scopeThreadRef } from "@t3tools/client-runtime/environment";
import type { EnvironmentThreadShell as Thread } from "@t3tools/client-runtime/state/models";
import type { SidebarSection } from "../Sidebar.logic";

export const groupMemberKey = (thread: Thread) =>
  scopedThreadKey(scopeThreadRef(thread.environmentId, thread.id));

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
