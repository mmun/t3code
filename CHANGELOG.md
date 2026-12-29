# mmun's T3 Code fork

[Install](https://mmun.github.io/t3code/#install) · [Changelog](https://mmun.github.io/t3code/#changelog)

## Changelog

### Thread groups in the sidebar

- **Working**<br>
  Running threads move to Working, even if other threads in the group need your attention.
- **Active**<br>
  Threads waiting for your input or approval stay in Active.
- **Group headings**<br>
  You can collapse a group in Active and leave it open in Working.

| T3 Code v0.1.18 | This fork |
| --- | --- |
| ![T3 Code v0.1.18](screenshots/before-sidebar.png) | ![This fork](screenshots/after-sidebar.png) |
| “Build desktop” is mixed in with review requests. | “Build desktop” now appears in Working. |

### Thread groups

#### Move a group anywhere in Active

[f2e916a7710](https://github.com/mmun/t3code/commit/f2e916a77108ca29873c9754689290b51d9c84d3)

- **Move a group**<br>
  Drag a group heading to move all of its threads together.
- **Reorder threads**<br>
  Drag a thread within its group. Threads outside the group stay in place.
- **New requests**<br>
  When a thread needs your attention, its group can move back to the top of Active.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-sidebar.png) | ![After](screenshots/step1-sidebar.png) |
| “Triage support queue” sits below both groups. | “Triage support queue” now appears above both groups. |

#### Show the same details on every thread

[d852c9843ac](https://github.com/mmun/t3code/commit/d852c9843acf3a0f267d36073d599bc09f34e927)

- **Row settings**<br>
  Choose what to show under Settings → Appearance → Sidebar thread rows.
- **Grouped threads**<br>
  The same layout now applies to individual threads and threads in groups.

| Before | After |
| --- | --- |
| ![Before](screenshots/step1-sidebar.png) | ![After](screenshots/step2-sidebar.png) |
| A shield marks the approval request on “Confirm rollout”. | The row also shows the Approval label. |

#### Find a thread’s parent

[a7718ffb273](https://github.com/mmun/t3code/commit/a7718ffb2733cd3f8a97b4e948c42128e7e789c5)

- **Parent thread**<br>
  Hover over a grouped thread to see which thread started it.
- **Reordering**<br>
  You can move a thread without moving its parent.

| Before | After |
| --- | --- |
| ![Before](screenshots/step2-parent.png) | ![After](screenshots/step3-parent.png) |
| “Review navigation” shows its project and branch. | The tooltip names “Coordinate release” as the parent thread. |

#### See which groups need a response

[b5c90b9c3c8](https://github.com/mmun/t3code/commit/b5c90b9c3c8c8ec8255cfcde008a0f6c8f4f98b2)

- **Requests first**<br>
  Group headings show input and approval requests ahead of other statuses.
- **Thread count**<br>
  Each heading counts only the threads in that section.
- **Status breakdown**<br>
  Hover over a heading’s icons or total to see how many threads are in each state.

| Before | After |
| --- | --- |
| ![Before](screenshots/step3-sidebar.png) | ![After](screenshots/step4-counts.png) |
| “Release dashboard” shows three threads. | One needs approval and two are idle. |

#### Snooze a group

[d1f436a2c28](https://github.com/mmun/t3code/commit/d1f436a2c28a0103505fab1411f38a29cd46643b)

- **Snooze group**<br>
  Open the group menu and pick a wake time. The group moves to Snoozed while its threads keep working.
- **Automatic wake-up**<br>
  A failure or a new request for input or approval can bring the group back early.
- **Wake group**<br>
  Bring the group back now. Threads you snoozed individually keep their own timers.
- **Other devices**<br>
  Group snoozes don’t sync across devices.

| Active | Snoozed |
| --- | --- |
| ![Active](screenshots/after-sidebar.png) | ![Snoozed](screenshots/after-snoozed.png) |
| “Billing” has one thread in Active. | “Billing” moves to Snoozed for an hour. |

### Group focus

#### Focus on one group across projects

[1c11c293fb9](https://github.com/mmun/t3code/commit/1c11c293fb93507da51dc041eb5100579e819121)

- **Choose a group**<br>
  Open All threads above Search and pick a group to see its threads from every project.
- **Keyboard shortcut**<br>
  Press ⌥⌘G on Mac or Ctrl+Alt+G on Windows and Linux. This also works in Flat view.
- **Search**<br>
  Search results include only threads in the selected group.
- **All threads**<br>
  Click the back arrow to return to your previous view.

| All threads | Focused group |
| --- | --- |
| ![All threads](screenshots/after-menu.png) | ![Focused group](screenshots/after-focus.png) |
| Select “Release dashboard” from All threads. | Only threads in “Release dashboard” appear. |

#### Start a thread in the focused group

[5d161e0ca69](https://github.com/mmun/t3code/commit/5d161e0ca69624a9a670d2372e15ede247885413)

- **New thread**<br>
  Choose New thread in the sidebar to open a draft in the focused group.
- **Keyboard shortcut**<br>
  Press ⇧⌘N on Mac or Ctrl+Shift+N on Windows and Linux.
- **Current project**<br>
  The draft uses your current project if it belongs to the focused group.
- **Other projects**<br>
  If the current project is outside the group, T3 Code uses the group’s only project or asks you to choose.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-draft.png) | ![After](screenshots/after-draft.png) |
| The shortcut opens a draft in the “render” project. | The draft also shows “In group Release dashboard”. |

### Sidebar

#### Use Flat view in the sidebar

[0fef8762771](https://github.com/mmun/t3code/commit/0fef87627714bd76c94a769340840478362c49c2)

- **Flat view**<br>
  Click Flat view beside Search to give each thread its own row in the sidebar.
- **Reordering**<br>
  Drag a thread to a new position in Active or Pinned.
- **Switching views**<br>
  Your pins and thread order carry over when you switch back. Threads keep their group membership.

| Grouped view | Flat view |
| --- | --- |
| ![Grouped view](screenshots/after-sidebar.png) | ![Flat view](screenshots/after-flat.png) |
| Three threads share the “Release dashboard” heading. | Each thread has its own row in the sidebar. |

### Links and files

#### Open HTML files and PDFs in your browser

[3a1978de8ff](https://github.com/mmun/t3code/commit/3a1978de8ff94da9b9e043ecf46e9701c7aac5fc)

- **Link menu**<br>
  Right-click a link in chat and choose Open in external browser.
- **File preview**<br>
  Use the same action in the toolbar while previewing an HTML file or PDF.
- **HTML files**<br>
  HTML files open in your browser even if your computer normally opens them in an editor.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-browser.png) | ![After](screenshots/after-browser.png) |
| The integrated browser opens the file inside T3 Code. | The new option opens it in your default browser. |
