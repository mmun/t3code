# mmun's T3 Code fork

[Install](https://mmun.github.io/t3code/#install) · [Changelog](https://mmun.github.io/t3code/#changelog)

## Changelog

### Thread groups in the sidebar

Running threads move to Working. Threads waiting for you stay in Active. Each section has its own group headings, so you can collapse a group in one section and leave it open in another.

| T3 Code v0.1.18 | This fork |
| --- | --- |
| ![T3 Code v0.1.18](screenshots/before-sidebar.png) | ![This fork](screenshots/after-sidebar.png) |
| Build desktop appears alongside threads waiting for review. | Build desktop moves to Working under Release dashboard. |

### Sidebar and groups

#### Move groups between threads

[f2e916a7710](https://github.com/mmun/t3code/commit/f2e916a77108ca29873c9754689290b51d9c84d3)

Drag a group heading to place it anywhere in Active. Reorder threads inside a group without moving other threads. A new request for attention can bring the group back to the top.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-sidebar.png) | ![After](screenshots/step1-sidebar.png) |
| Triage support queue follows both groups. | Triage support queue comes first in Active. |

#### Use one layout for every thread

[d852c9843ac](https://github.com/mmun/t3code/commit/d852c9843acf3a0f267d36073d599bc09f34e927)

Choose which details to show in Settings → Appearance → Sidebar thread rows. The same settings now apply inside groups.

| Before | After |
| --- | --- |
| ![Before](screenshots/step1-sidebar.png) | ![After](screenshots/step2-sidebar.png) |
| A shield marks the request on Confirm rollout. | The row also shows the Approval label. |

#### Find the parent of a thread

[a7718ffb273](https://github.com/mmun/t3code/commit/a7718ffb2733cd3f8a97b4e948c42128e7e789c5)

Hover over a grouped thread to see which thread started it. You can still move either thread independently.

| Before | After |
| --- | --- |
| ![Before](screenshots/step2-parent.png) | ![After](screenshots/step3-parent.png) |
| Review navigation shows its project and branch. | The tooltip names Coordinate release as its parent. |

#### See which groups need a response

[b5c90b9c3c8](https://github.com/mmun/t3code/commit/b5c90b9c3c8c8ec8255cfcde008a0f6c8f4f98b2)

Group headings show requests for input and approval first. Hover over the icons or the total to see how many threads are in each state.

| Before | After |
| --- | --- |
| ![Before](screenshots/step3-sidebar.png) | ![After](screenshots/step4-counts.png) |
| Release dashboard shows a total of three threads. | One needs approval and two are idle. |

#### Snooze a group on this desktop

[d1f436a2c28](https://github.com/mmun/t3code/commit/d1f436a2c28a0103505fab1411f38a29cd46643b)

Choose Snooze group and pick a time. A new request or failure can wake the group early. Wake group leaves individual thread timers intact.

| Active | Snoozed |
| --- | --- |
| ![Active](screenshots/after-sidebar.png) | ![Snoozed](screenshots/after-snoozed.png) |
| Billing appears in Active with one thread. | Billing moves to Snoozed for an hour. |

#### Hide group headings

[0fef8762771](https://github.com/mmun/t3code/commit/0fef87627714bd76c94a769340840478362c49c2)

Toggle Flat view beside Search to see individual threads. Both views share the same pins and order, so you can rearrange threads without changing their groups.

| Grouped view | Flat view |
| --- | --- |
| ![Grouped view](screenshots/after-sidebar.png) | ![Flat view](screenshots/after-flat.png) |
| Release dashboard groups three threads together. | The same threads appear as individual rows. |

### Group focus

#### Focus on one group across projects

[1c11c293fb9](https://github.com/mmun/t3code/commit/1c11c293fb93507da51dc041eb5100579e819121)

Open All threads above Search (⌥⌘G on Mac, Ctrl+Alt+G elsewhere). Choose a group to limit the sidebar and search results to its threads. New threads join that group. Use the back arrow to see all threads again.

| All threads | Focused group |
| --- | --- |
| ![All threads](screenshots/after-menu.png) | ![Focused group](screenshots/after-focus.png) |
| Choose Release dashboard, even in Flat view. | Only threads in Release dashboard appear. |

#### Start a thread in the focused group

[5d161e0ca69](https://github.com/mmun/t3code/commit/5d161e0ca69624a9a670d2372e15ede247885413)

Choose New thread (⇧⌘N on Mac, Ctrl+Shift+N elsewhere). T3 uses the current project if it belongs to the group. Otherwise, it picks the group’s only project or asks you to choose.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-draft.png) | ![After](screenshots/after-draft.png) |
| The shortcut opens a draft in the render project. | The draft names Release dashboard below the title. |

### Browser

#### Open HTML files and PDFs in your browser

[3a1978de8ff](https://github.com/mmun/t3code/commit/3a1978de8ff94da9b9e043ecf46e9701c7aac5fc)

Choose Open in external browser from a link’s context menu or the file preview toolbar. T3 opens a web address, so HTML files reach your browser even if they normally open in an editor.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-browser.png) | ![After](screenshots/after-browser.png) |
| Open in integrated browser keeps the file in T3. | The new option uses your default browser. |
