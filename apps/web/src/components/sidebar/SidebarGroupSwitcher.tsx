import type { ThreadGroup } from "@t3tools/contracts/orchestrationV2";
import { createKeybindingShortcutMatcher } from "@t3tools/shared/keybindings";
import { getKeyboardLayoutMap } from "@t3tools/shared/keyboardLayout";
import { T, useGT } from "gt-react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { useState, type Ref } from "react";
import { formatShortcutLabel } from "../../keybindings";
import {
  Combobox,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxSearchInput,
  ComboboxTrigger,
} from "../ui/combobox";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";
import { SidebarMenuButton, useSidebar } from "../ui/sidebar";

const shortcut = {
  key: "g",
  modKey: true,
  altKey: true,
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
} as const;

export function isGroupSwitcherShortcut(event: KeyboardEvent) {
  return (
    event.altKey &&
    (event.metaKey || event.ctrlKey) &&
    createKeybindingShortcutMatcher(event, navigator.platform, getKeyboardLayoutMap()).matches(
      shortcut,
    )
  );
}

// Groups have non-empty ids. Use a string for All threads too, so a cleared search
// (null) never changes the scope, and similarly named groups stay distinct.
const ALL = "";

export function SidebarGroupSwitcher({
  groups,
  focusedGroup,
  onFocusGroup,
  triggerRef,
}: {
  groups: ReadonlyMap<string, ThreadGroup>;
  focusedGroup: ThreadGroup | null;
  onFocusGroup: (id: string | null) => void;
  triggerRef: Ref<HTMLButtonElement>;
}) {
  const gt = useGT();
  const sidebar = useSidebar();
  const [open, setOpen] = useState(false);
  const selected = focusedGroup?.id ?? ALL;
  const allThreads = gt`All threads`;
  const label = gt`Switch group`;
  const name = (id: string) => groups.get(id)?.name ?? allThreads;
  const items = open
    ? [ALL, ...Array.from(groups.keys()).sort((a, b) => name(a).localeCompare(name(b)))]
    : [selected];

  return (
    <Combobox
      items={items}
      itemToStringLabel={name}
      value={selected}
      autoHighlight
      open={open}
      onOpenChange={(next) => {
        if (next) {
          if (sidebar.isMobile && !sidebar.openMobile) sidebar.setOpenMobile(true);
          if (!sidebar.isMobile && !sidebar.open) sidebar.setOpen(true);
        }
        setOpen(next);
      }}
      onValueChange={(id) => {
        if (id !== null && id !== selected) onFocusGroup(id === ALL ? null : id);
      }}
    >
      <SharedTooltipTrigger
        label={`${label}  ${formatShortcutLabel(shortcut)}`}
        render={
          <ComboboxTrigger
            ref={triggerRef}
            aria-label={`${label} · ${name(selected)}`}
            render={<SidebarMenuButton className="min-w-0 flex-1" />}
          />
        }
      >
        <span className="min-w-0 flex-1 truncate text-start" dir="auto">
          {name(selected)}
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-icon-muted" />
      </SharedTooltipTrigger>
      <ComboboxPopup
        aria-label={label}
        align="start"
        className="w-[min(max(18rem,var(--anchor-width)),var(--available-width))] overflow-hidden"
        finalFocus={(closeType) => closeType === "keyboard"}
      >
        <ComboboxSearchInput placeholder={gt`Search groups`} />
        <ComboboxEmpty>
          <T>No matches found.</T>
        </ComboboxEmpty>
        <ComboboxList scrollAreaClassName="max-h-72">
          {(id: string) => (
            <ComboboxItem key={id} value={id}>
              <span className="min-w-0 flex-1 truncate" dir="auto">
                {name(id)}
              </span>
              {id === selected ? <CheckIcon className="size-4" /> : null}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
