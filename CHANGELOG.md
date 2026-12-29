# mmun's T3 Code fork

[Install](https://mmun.github.io/t3code/#install) · [Changelog](https://mmun.github.io/t3code/#changelog)

## Changelog

### Thread groups in the sidebar

See which threads need a reply while the rest of the group keeps working.

- Running threads move to **Working**.
- Threads waiting for your input or approval stay in **Active**.
- You can collapse a group in one section and leave it open in another.

| T3 Code v0.1.18 | This fork |
| --- | --- |
| ![T3 Code v0.1.18](screenshots/before-sidebar.png) | ![This fork](screenshots/after-sidebar.png) |
| “Build desktop” is mixed in with review requests. | “Build desktop” now appears in Working. |

### Thread groups

#### Move a group anywhere in Active

[f2e916a7710](https://github.com/mmun/t3code/commit/f2e916a77108ca29873c9754689290b51d9c84d3)

Put your most important work first, whether it’s a single thread or a whole group.

- Drag a group heading between individual threads in **Active**.
- Reorder threads inside a group without moving anything outside it.
- A new request for your attention can bring the group back to the top.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-sidebar.png) | ![After](screenshots/step1-sidebar.png) |
| “Triage support queue” sits below both groups. | “Triage support queue” now appears above both groups. |

#### Show the same details on every thread

[d852c9843ac](https://github.com/mmun/t3code/commit/d852c9843acf3a0f267d36073d599bc09f34e927)

See the same details on grouped and ungrouped threads. Choose what appears in **Settings → Appearance → Sidebar thread rows**.

| Before | After |
| --- | --- |
| ![Before](screenshots/step1-sidebar.png) | ![After](screenshots/step2-sidebar.png) |
| A shield marks the approval request on “Confirm rollout”. | The row also shows the Approval label. |

#### Find the original conversation

[a7718ffb273](https://github.com/mmun/t3code/commit/a7718ffb2733cd3f8a97b4e948c42128e7e789c5)

Hover over a thread to see which conversation it came from and where to look for the original request.

| Before | After |
| --- | --- |
| ![Before](screenshots/step2-parent.png) | ![After](screenshots/step3-parent.png) |
| “Review navigation” shows its project and branch. | The tooltip names “Coordinate release” as the parent thread. |

#### Check a group’s status

[b5c90b9c3c8](https://github.com/mmun/t3code/commit/b5c90b9c3c8c8ec8255cfcde008a0f6c8f4f98b2)

Find out which groups need your input without expanding each one.

- Group headings show requests for input and approval first.
- Hover over the icons or the thread count to see a breakdown for that section.

| Before | After |
| --- | --- |
| ![Before](screenshots/step3-sidebar.png) | ![After](screenshots/step4-counts.png) |
| “Release dashboard” shows three threads. | One needs approval and two are idle. |

#### Snooze a group

[d1f436a2c28](https://github.com/mmun/t3code/commit/d1f436a2c28a0103505fab1411f38a29cd46643b)

Clear a group out of **Active** until you’re ready to come back to it. Its threads keep running.

- Choose **Snooze group** and pick a wake time.
- A failure or a new request for input or approval can wake the group early.
- Use **Wake group** to bring it back without changing individual thread timers.
- Group snoozes don’t sync across devices.

| Active | Snoozed |
| --- | --- |
| ![Active](screenshots/after-sidebar.png) | ![Snoozed](screenshots/after-snoozed.png) |
| “Billing” has one thread in Active. | “Billing” moves to Snoozed for an hour. |

### Group focus

#### Focus on one group across projects

[1c11c293fb9](https://github.com/mmun/t3code/commit/1c11c293fb93507da51dc041eb5100579e819121)

Follow one task across projects without seeing unrelated threads in the sidebar or search results.

- Choose a group from **All threads** above Search. This also works in Flat view.
- Open the same menu with **⌥⌘G** on Mac or **Ctrl+Alt+G** on Windows and Linux.
- Use the back arrow to return to your previous view.

| All threads | Focused group |
| --- | --- |
| ![All threads](screenshots/after-menu.png) | ![Focused group](screenshots/after-focus.png) |
| Select “Release dashboard” from All threads. | Only threads in “Release dashboard” appear. |

#### Start a thread in the focused group

[5d161e0ca69](https://github.com/mmun/t3code/commit/5d161e0ca69624a9a670d2372e15ede247885413)

Start a related conversation without having to add it to the group afterward.

- Choose **New thread** in the sidebar, or press **⇧⌘N** on Mac or **Ctrl+Shift+N** on Windows and Linux.
- The draft opens in the current project if it belongs to the group. Otherwise, T3 Code uses the group’s only project or asks you to choose.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-draft.png) | ![After](screenshots/after-draft.png) |
| The shortcut opens a draft in the “render” project. | The draft also shows “In group Release dashboard”. |

### Sidebar

#### Use Flat view

[0fef8762771](https://github.com/mmun/t3code/commit/0fef87627714bd76c94a769340840478362c49c2)

Hide group headings so you can scan all your threads in one list.

| Grouped view | Flat view |
| --- | --- |
| ![Grouped view](screenshots/after-sidebar.png) | ![Flat view](screenshots/after-flat.png) |
| Three threads share the “Release dashboard” heading. | Each thread has its own row in the sidebar. |

### Links and files

#### Open HTML files and PDFs in your browser

[3a1978de8ff](https://github.com/mmun/t3code/commit/3a1978de8ff94da9b9e043ecf46e9701c7aac5fc)

Preview an HTML file or PDF in your default browser, even if your computer normally opens HTML files in an editor.

- In chat, right-click the file link and choose **Open in external browser**.
- In a file preview, use the external link icon in the toolbar.

| Before | After |
| --- | --- |
| ![Before](screenshots/before-browser.png) | ![After](screenshots/after-browser.png) |
| The integrated browser opens the file inside T3 Code. | The new option opens it in your default browser. |
