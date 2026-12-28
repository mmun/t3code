import type { EnvironmentThreadShell as Thread } from "@t3tools/client-runtime/state/models";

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
