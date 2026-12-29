# Sidebar changelog

An unofficial fork of [T3 Code v0.1.18](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18), independent of T3 Tools, Inc. [Browse the source](https://github.com/mmun/t3code/tree/personal/group-sidebar).

Personal desktop frontend · v0.1.18 → [5d161e0ca69](https://github.com/mmun/t3code/commit/5d161e0ca69624a9a670d2372e15ede247885413) · December 29, 2026

## Thread groups in the sidebar

Groups now share the Active list with single threads. Follow a member into Working, check what needs your attention, or focus one group across projects.

| T3 Code v0.1.18 | Personal sidebar |
| --- | --- |
| ![T3 Code v0.1.18](screenshots/before-sidebar.png) | ![Personal sidebar](screenshots/after-sidebar.png) |
| Groups appear first. Build desktop stays under Release dashboard while it runs. | Find Build desktop in Working. The group picker sits above Search. |

## 01 · Order groups alongside single threads

[f2e916a7710](https://github.com/mmun/t3code/commit/f2e916a77108ca29873c9754689290b51d9c84d3)

Each thread goes to its own section. The most recent member needing attention sets the group’s position in Active. Drag a heading to move the group or reorder its members without shifting unrelated threads.

| Bundled sidebar | Shared order |
| --- | --- |
| ![Bundled sidebar](screenshots/before-sidebar.png) | ![Shared order](screenshots/step1-sidebar.png) |
| Build desktop is mixed in with work waiting for you. | Working has its own Release dashboard heading. The same group can expand independently in each section. |

## 02 · Use your row layout inside groups

[d852c9843ac](https://github.com/mmun/t3code/commit/d852c9843acf3a0f267d36073d599bc09f34e927)

Grouped threads follow Appearance → Sidebar thread rows. A single tree line connects visible members and stops at the last row. Keyboard navigation follows those same rows.

| Compact group rows | Configured rows |
| --- | --- |
| ![Compact group rows](screenshots/step1-sidebar.png) | ![Configured rows](screenshots/step2-sidebar.png) |
| Grouped rows use a separate compact layout. | Rows show timestamps and the Approval label alongside the branch details. |

## 03 · See who started a thread

[a7718ffb273](https://github.com/mmun/t3code/commit/a7718ffb2733cd3f8a97b4e948c42128e7e789c5)

Hover a thread to see its parent when available. Members stay at the same indentation, so you can move a child independently of its parent.

| Thread details | Parent context |
| --- | --- |
| ![Thread details](screenshots/step2-parent.png) | ![Parent context](screenshots/step3-parent.png) |
| Hovering Review navigation shows the project and branch. | The tooltip also names Coordinate release as its parent. |

## 04 · See what needs a response

[b5c90b9c3c8](https://github.com/mmun/t3code/commit/b5c90b9c3c8c8ec8255cfcde008a0f6c8f4f98b2)

Group headings summarize the threads in that section. Requests for input and approval come first. Hover the icons or total for a breakdown. Pull requests remain on individual rows.

| Member total | Status breakdown |
| --- | --- |
| ![Member total](screenshots/step3-sidebar.png) | ![Status breakdown](screenshots/step4-counts.png) |
| The heading gives a total for Release dashboard. | The tooltip separates the waiting approval from the two idle threads. |

## 05 · Pause a group on this desktop

[d1f436a2c28](https://github.com/mmun/t3code/commit/d1f436a2c28a0103505fab1411f38a29cd46643b)

A local timer moves the group into Snoozed. Wake group clears that timer and preserves each member’s own wake time. A new request or failure can wake the group early.

| Billing in Active | Billing snoozed |
| --- | --- |
| ![Billing in Active](screenshots/after-sidebar.png) | ![Billing snoozed](screenshots/after-snoozed.png) |
| Check invoice totals appears under Billing. | Billing moves to Snoozed. The alarm control wakes the group. |

## 06 · View individual threads without ungrouping them

[0fef8762771](https://github.com/mmun/t3code/commit/0fef87627714bd76c94a769340840478362c49c2)

Toggle Flat view beside Search. Both views use the same saved positions and pins. Drag threads in Active or Pinned, then switch back to see the new order in their groups.

| Grouped | Flat |
| --- | --- |
| ![Grouped](screenshots/after-sidebar.png) | ![Flat](screenshots/after-flat.png) |
| Group headings gather related threads together. | The same threads appear individually. Their group membership stays intact. |

## 07 · Focus one group across projects

[1c11c293fb9](https://github.com/mmun/t3code/commit/1c11c293fb93507da51dc041eb5100579e819121)

Open All threads or use ⌥⌘G on Mac and Ctrl+Alt+G elsewhere. Search for a group, then select it to narrow the list, search results and drafts. Return with the back arrow or All threads.

| Choose a group | Release dashboard |
| --- | --- |
| ![Choose a group](screenshots/after-menu.png) | ![Release dashboard](screenshots/after-focus.png) |
| The picker lists available groups even in Flat view. | Only members of Release dashboard remain. The other groups and unrelated threads are hidden. |

## 08 · Keep a new draft in the focused group

[5d161e0ca69](https://github.com/mmun/t3code/commit/5d161e0ca69624a9a670d2372e15ede247885413)

Use New thread or press ⇧⌘N on Mac and Ctrl+Shift+N elsewhere. The shortcut prefers the current project when it belongs to the group. Otherwise it uses the only available project or asks you to choose.

| Bundled shortcut | Focused shortcut |
| --- | --- |
| ![Bundled shortcut](screenshots/before-draft.png) | ![Focused shortcut](screenshots/after-draft.png) |
| The shortcut opens a project draft without a group. | With Release dashboard focused, the new draft belongs to that group. |

## About the captures

Captured in Chromium with sample threads. Changes 1–4 compare successive commits. Changes 5–7 show interactions on the final branch. The draft comparison uses the same shortcut on the release and the final branch with a simulated server. No message was sent.
