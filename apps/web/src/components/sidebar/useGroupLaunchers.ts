import { useEffect, useState } from "react";
import type { EnvironmentThreadShell as Thread } from "@t3tools/client-runtime/state/models";
import { useStableCallback } from "../../hooks/useStableCallback";
import { orchestrationEnvironment } from "../../state/orchestration";
import { useAtomCommand } from "../../state/use-atom-command";
import { directParent, groupMemberKey, launchParent } from "./groupSections";

// A top-level MCP thread may only identify its launcher in the first message.
// Resolve just the visible agent rows, one at a time. Keep only scoped IDs in memory.
export function useGroupLaunchers() {
  const [parents, setParents] = useState<ReadonlyMap<string, string | null>>(() => new Map());
  const read = useStableCallback(
    useAtomCommand(orchestrationEnvironment.threadTranscript, {
      reportFailure: false,
    }),
  );
  return { parents, read, setParents };
}

export function useResolveGroupLaunchers(
  visible: readonly Thread[],
  { parents, read, setParents }: ReturnType<typeof useGroupLaunchers>,
) {
  const next = visible.find(
    (thread) =>
      thread.source?.createdBy === "agent" &&
      thread.source.creationSource === "mcp" &&
      thread.itemCount > 0 &&
      !directParent(thread) &&
      !parents.has(groupMemberKey(thread)),
  );
  const key = next ? groupMemberKey(next) : null;
  const resolve = useStableCallback(async (thread: Thread, signal: AbortSignal) => {
    const result = await read(
      { environmentId: thread.environmentId, input: { threadId: thread.id } },
      { signal },
    );
    if (signal.aborted) return;
    const parent = result._tag === "Success" ? launchParent(thread, result.value) : null;
    setParents((prev) => new Map(prev).set(groupMemberKey(thread), parent));
  });
  const start = useStableCallback((signal: AbortSignal) => {
    if (next) void resolve(next, signal);
  });
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- one cancellable lookup per visible launcher, independent of streaming updates
  useEffect(() => {
    if (key === null) return;
    const controller = new AbortController();
    start(controller.signal);
    return () => controller.abort();
  }, [key, start]);
}
