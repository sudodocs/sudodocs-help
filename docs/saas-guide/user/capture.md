# Capture

*In Public docs. Team docs: [Captures in Team docs](../team/user/captures-and-tools.md#captures).*

:::note[On-premises]
On an on-premises installation, load the Chrome extension unpacked and point it at your installation's address. See the [Deployment Guide](../../deployment-guide/index.md).
:::

Capture is the **SudoDocs Capture** Chrome extension plus its dashboard - a way to turn what you actually do in a live product into something you can share with a link. It supports four different modes, each producing a different kind of result:

* **Interactive**: click through a workflow yourself; SudoDocs turns each click into a captioned step with an on-image hotspot.
* **Recording**: a continuous screen recording of the tab, with the tab's own audio and, optionally, your narration mixed in, Loom-style.
* **Screenshot**: one screenshot, annotated (arrows, boxes, highlights, text) and cropped in a built-in editor before upload.
* **Audio**: a narration or voice note on its own, with an optional "Include tab sound", for voice-overs and spoken explanations.

All of them live under **Capture** in the left menu, and are captured entirely from the extension - not from this dashboard page, which is for editing, redacting, and sharing what you've already captured.

Captures live in a **library** and open in one editor, whatever their kind. See [The library and the editor](#the-library-and-the-editor).

Capture has **no approval workflow**: every capture is shareable the moment it finishes, for every mode. It's fully user-controlled - you own editing, redacting, and deleting whatever you captured directly, the same way you would any other file. AI still flags likely PII on Interactive and Screenshot captures so it's easy to spot (see [Redaction](#redaction) below), but nothing blocks on that flag - if you need to hide something, you redact it whenever you notice, not before anyone can see the capture at all.

## The library and the editor

**Capture** in the left menu opens the **library**: your captures as cards with a picture, in three columns, twelve to a page. The left side filters by **type** (Interactive, Recording, Screenshot, Audio), **needs attention** (captures that failed, are partial or may hold personal data), **release** and **narration**, with counts, a search box and sorting. A card shows its type, length or step count and size; hover it for **Copy link**, **Rename**, **Tag** and **Delete**. Tag captures with a release and a writer: see [Tag work with a release and a writer](releases.md#tag-work-with-a-release-and-a-writer).

Open a card and every kind of capture opens in the same editor: a **Library** link back, a name you can change, a **release** chip, **Save**, **Download**, copy and preview of the embed, and **Review** (see [Reviews](reviews.md)).

- **Interactive**: a rail of **slides** on the left (drag to reorder, arrow keys to move), one step at a time in the middle and a **properties** panel on the right (caption, hotspot, redaction). Voice-over and **Export video** are in the bar. You can add a **note slide**. Deleted steps stay for 7 days under **Deleted steps** and can be restored with their caption, hotspot, redactions and voice-over. Most edits can be undone (not redactions, which are permanent by design).
- **Screenshot**: the annotation editor with a tool rail, including a **Redact** tool that is burned into the image when you save.
- **Recording**: a small timeline. **Split**, **delete** and **trim** pieces, set the **volume** or mute, then **Export edits**. Edits are non-destructive: the original is kept and nothing is rendered until you export, which creates a new video. The anonymous embed plays the last export, or the original if you have not exported.
- **Audio**: a waveform, trimming and the embed. If a recording has separate **microphone** and **tab sound** tracks, each shows as a lane with its own mute and volume, and the export mixes them.

With extension version 1.2.0 or later, the popup shows icons for each mode, and microphone and tab audio are recorded as separate tracks. Update from the Chrome Web Store to get it; older versions keep working.

You can manage captures from a terminal: see [Capture commands](../../cli-guide/user/capture-diagrams.md).

## Install and Connect the Extension

1. Install **SudoDocs Capture** from the [Chrome Web Store](https://chromewebstore.google.com/detail/sudodocs-capture/kcjmfohocapknbkdnecfenjfibfidadk).
2. Click the new SudoDocs Capture icon in your toolbar, then **Connect to SudoDocs**. This opens a tab to approve the connection - confirm the code shown matches the popup, then **Approve**.
3. Back in the popup, click **I approved it - check again**.

This is a one-time setup. The extension links to your SudoDocs organization the same way `sudodocs login` links the CLI - a personal, revocable API key, listed as **SudoDocs Capture** in the **History** drawer of [Admin > Organization](../admin/settings.md#api-keys), where an administrator can revoke it.

If you're pointing the extension at a non-default SudoDocs deployment (a test instance, for example), set that first under the extension's **Options** page before connecting.

## Interactive: Click-Through Walkthroughs

1. Switch to the tab you want to capture, open the extension popup, and select **Interactive**.
2. Optional - give it a short title. Leave it blank and SudoDocs auto-names it for you (see [Auto-Naming](#auto-naming) below).
3. Optional - **Follow tabs**: off by default. With it on, the recording follows wherever you click next, even in a different tab or window, instead of staying pinned to the tab you started on. Leave it off if you don't want a stray click somewhere unrelated (checking email mid-recording) captured as a step.
4. Either click **Start** and use the product normally, **or** optionally click **Region** first to draw a rectangle constraining every step's screenshot to that area instead of the full tab - confirming the region starts the capture immediately, the same as clicking Start, so there's no separate Start click needed afterward. Either way, every click becomes a step, screenshot and all, and the recorder survives real page navigations and reloads.
5. Click **Finish** when done. AI captions each step and flags likely PII in the background; the capture appears in the Capture library right away and is shareable immediately - editing continues to work for as long as the capture exists, there's no lock-out point.

With extension version 1.1.0 or later, each step also records what you clicked - the control's role (such as button or link), the name it shows, and a way to find it again - not just where you clicked. SudoDocs uses this to find the same control after your product's layout changes. Update the extension from the Chrome Web Store to get it.

### Auto-Naming

The title field is optional in every mode. Leave it blank and SudoDocs names it for you based on mode and how many captures of that mode your organization already has - e.g. **"Interactive Walkthrough 3"**, **"Screen Recording 12"**, **"Screenshot 1"**. This count is tracked server-side across your whole organization, not per person, so numbering stays correct even with several teammates capturing at once.

### Editing Steps

Writers, Walkthrough Auditors and System Administrators can edit an Interactive capture at any time. Select a slide in the rail on the left; the **properties** panel on the right shows its settings, and changes save by themselves (the editor shows **Saving** and **Saved**):

* **Caption**: edit the AI-generated text.
* **Hotspot**: a red box drawn on the screenshot. Drag it to reposition, drag its corner handle to resize. A step with no hotspot yet shows **Add hotspot**; an existing one shows a small **×** handle in its corner to remove it entirely.
* **Redact**: see [Redaction](#redaction) below.
* **Zoom**: for a step with a hotspot, choose whether the player zooms in on it - see [Zoom on Clicks](#zoom-on-clicks) below.
* **Reorder, add a note, delete**: drag a slide in the rail (or use the arrow keys) to reorder, **Add note** for a slide with only text, and delete a step you do not need. A deleted step goes to **Deleted steps** for seven days: restore it from there, or use **Undo**. **Undo** and **Redo** also cover caption, hotspot and zoom edits.

## Redaction

Interactive and Screenshot mode both support redacting sensitive content directly on the stored image - an API key, a customer name, anything AI flagged or you noticed yourself:

1. Click **Draw redaction**.
2. Drag a box over the area to hide.
3. Confirm **Black out** - this **permanently** blacks out that area of the stored image; there's no undo. (Everything else in the editor can be undone; this cannot.)

The image updates in place immediately (no page reload) and a **Redacted** badge appears once at least one redaction has been applied. Interactive mode redacts per step; Screenshot mode redacts the one whole-image capture the same way.

Recording mode has no redaction control - there's no video editor to black out a region of a video after the fact, so review what's in frame before you start recording.

### AI PII Flagging

Interactive (per step) and Screenshot (the whole image) both get an automatic **Possible PII** tag from AI - a real name, email address, API token/secret, or another user's data it noticed in the screenshot. It's advisory, not a gate: it doesn't block sharing, it just makes something worth redacting easy to spot in the sidebar and on the capture itself. Recording mode has no PII detection (matching its lack of a redaction tool - flagging something you can't act on wouldn't help).

## Voiceover, Video Export, and Embedding (Interactive mode)

Available as soon as an Interactive capture finishes - no approval needed:

* **Generate Voiceover**: narrates each step's caption using one of four AI voices - **Ava** (US, Female), **Andrew** (US, Male), **Sonia** (UK, Female), or **Ryan** (UK, Male). Once generated, each step gets an inline audio player to preview its narration right next to its caption. Pick a different voice and click **Regenerate Voiceover** at any time to replace every step's narration - there's no separate "include voiceover" toggle, export automatically narrates whatever's been generated and holds silently on any step that hasn't.
* **Export Video**: stitches every step into one downloadable `.mp4`, held on each frame for its voiceover's duration (or a fixed 3 seconds per step where there's none, 4 when the step zooms). It zooms the same way as the embed player - see [Zoom on Clicks](#zoom-on-clicks). A progress bar (with elapsed time, and percent-complete once per-step progress is available) shows above the buttons while either job runs, with a **Stop** button to cancel it - both action buttons gray out while a job is in flight so you can't start a second one against the same steps. Once it finishes, the video plays inline right there on the dashboard - it also keeps showing up on later visits, not just right after the export completes.
* **Export for Resolve/Premiere/Final Cut (FCPXML) / Export for Kdenlive**: builds an editable timeline project - each step's screenshot and voiceover as separate clips on the timeline, not a flattened video - for finishing in a real editor. These keep the full screenshots (no zoom), so you can frame each clip yourself.
* **Copy embed code** / **Preview embed**: the `<iframe>` snippet for the interactive click-to-advance player (see [Sharing and Embedding](#sharing-and-embedding)) - **Preview embed** expands an inline preview of exactly what that snippet renders, without leaving the dashboard.

### Zoom on Clicks

The embed player zooms toward what each step clicks, so readers can see it - especially on a phone, where a full desktop screenshot makes buttons tiny. Each step opens on the whole screen for a moment, so the reader sees where they are, then zooms in on the hotspot; it zooms back out before the next step. Nothing is cropped: readers can click **Whole screen** in the player to see everything, and **Zoom in** to go back. People who've turned on reduced motion in their system settings get the zoomed view without the animation.

Choose how it works for the whole capture with **Zoom on clicks** next to the embed buttons:

* **Auto** (default): zooms only when the clicked element is small on screen - a button or a menu item, not a large panel. The same capture may zoom on a phone and not on a wide screen.
* **Always**: zooms in on every step with a hotspot.
* **Off**: always shows the whole screen.

To change one step, use its **Zoom** setting: **Walkthrough setting**, **Zoom in on the hotspot**, or **Show the whole screen**. Steps without a hotspot always show the whole screen.

The exported video zooms the same way. To override the setting on one embed, add `zoom=auto`, `zoom=always` or `zoom=off` to the embed URL, for example `/embed/capture/42?k=<key>&zoom=off`. From the CLI or API, see [Zoom on Clicks for a Capture](../../cli-guide/user/items.md#zoom-on-clicks-for-a-capture).

## Recording: Narrated Screen Recordings

1. Select **Recording** in the popup, optionally give it a title (see [Auto-Naming](#auto-naming) above).
2. Optional - click **Allow mic** for narration (see [Allow the Microphone](#allow-the-microphone)). This is a one-time browser permission grant, and it's entirely skippable: a recording works fine with just the tab's own video and audio and no mic input at all, e.g. for capturing something already playing in the tab with no narration.
3. Optional - **Region** and **Follow tabs** work the same as in Interactive mode (see above). With following on, switching tabs or windows mid-recording doesn't cut the recording short - it's stitched into one continuous video across every tab/window you visited, even ones at different resolutions.
4. Click **Record**, narrate and act normally (if you granted mic access). **Pause**/**Resume** are available throughout.
5. Click **Stop**. The video uploads directly and is shareable the moment the upload finishes.

Recording length is capped by your plan: **5 minutes** on Basic, **10 minutes** on the trial and the paid plans. A recording longer than your plan's limit is rejected at upload. Uploaded recordings also have a flat 300MB file size cap.

## Audio: Voice Recordings

Audio mode records your voice, and optionally the tab's sound, without any video. It needs extension version 1.2.0 or later. Use it for narration you want to add to a screen recording, or on its own as a shareable audio file.

1. Open the page you want to capture, then open the extension and select **Audio**. The popup uses the page you are on as the source, so it must be an ordinary web page: browser pages such as `chrome://` or `brave://`, and extension pages, can't be used.
2. If the button says **Allow mic**, follow [Allow the Microphone](#allow-the-microphone) once.
3. Optional - tick **Include tab sound** to record what the page plays, such as a video, together with your voice.
4. Click **Record**, speak, and click **Stop**. The audio uploads and appears in the library with a waveform, a player and an embed. See [The library and the editor](#the-library-and-the-editor).

Audio recordings follow the same length limit as screen recordings.

### Allow the Microphone

Your browser asks for microphone access once, the first time you use it.

1. In the popup, click **Allow mic**. A new browser tab opens and your browser shows a prompt near the address bar.
2. Choose **Allow**. If the prompt lets you choose how long to remember the decision, choose the longest option so it doesn't ask again. If it offers a choice of microphone, check that it's the one you want.
3. The tab closes by itself. Open the extension again on the page you want to capture. The button now says **Mic on**.

If the tab doesn't close, close it yourself before you open the extension again. The extension captures the tab you are on, so with its own tab in front you would see an "Invalid or unsafe target URL" message.

If the prompt doesn't appear or you chose **Block**, allow the microphone for SudoDocs Capture in your browser's site settings for microphone access. On a Mac, the browser also needs permission under **System Settings**, **Privacy & Security**, **Microphone**.

## Editing a Recording: Timeline, Replace Audio, and Export

A finished Recording-mode capture opens in the editor with a small **timeline**, so there is no need to re-record for a rough start or end or a flubbed narration. Edits are **non-destructive**: the original recording is kept, and nothing is rendered until you export.

* **Split, delete and trim**: split the recording at the playhead, delete the pieces you do not want and trim the ends. **Undo**, **Redo** and **Reset edits** are in the editor, and edits save by themselves.
* **Volume and mute**: set the volume or mute the audio. If the recording has separate **microphone** and **tab sound** tracks (extension 1.2.0 and later), each shows as a lane with its own mute and volume.
* **Export edits**: renders your edits into a new video. The original is not changed. The embed and the sharing link use the latest export; until you export they show the original.
* **Replace audio**: swaps out the *entire* audio track with new audio, either typed as a script (up to 5,000 characters) and narrated with AI voiceover, or a direct audio file upload. This one **changes the original** recording, and the editor asks you to confirm. There's no way to replace just the narration and keep the tab's original sound.
* **Export for Resolve/Premiere/Final Cut (FCPXML) / Export for Kdenlive**: the same editable-timeline export offered for Interactive mode (see above), for finishing in a real video editor.

## Screenshot: Annotated Screenshots

1. Select **Screenshot** in the popup, optionally give it a title (see [Auto-Naming](#auto-naming) above). Either click **Capture** directly, or optionally click **Region** first to draw a rectangle constraining the screenshot to just that area - confirming the region captures immediately, the same as clicking Capture. Either way, this opens a new editor tab with the captured image.
2. In the editor, use the toolbar to mark up the image:
   * **Select** - click an existing annotation to select it, then drag to move it or use its handle to resize it.
   * **Arrow** / **Box** / **Highlight** (a translucent color, for drawing attention *to* something) / **Text** - drag or click to place, pick a color with the swatch.
   * **Crop** - drag a rectangle, and the canvas resizes to it. This clears other annotations already on the image, so crop first if you're using it.
   * **Undo** - steps back one annotation at a time.
3. Click **Save**. It's shareable the moment it uploads. AI flags likely PII on the image shortly after (see [Redaction](#redaction) above) - you can also redact it directly from the dashboard at any time.

## Cross-Tab and Window Following

The **Follow tabs** toggle (Interactive and Recording modes, off by default) is the one setting that changes what "the recording" actually covers:

* **Off** (default): pinned to the one tab you started on. Real page navigations and reloads of that tab are still followed; switching to a different tab or window is not.
* **On**: the capture follows your focus anywhere in the browser. For Interactive mode this just means the click listener moves with you. For Recording mode, since there's no way to redirect a single video stream to a different tab, a followed recording is actually several segments stitched into one video at upload time - segments from different tabs or window sizes are automatically normalized to a common resolution first, so the result still plays back as one clean video.

### Clicks Inside Embedded Content (Interactive mode)

A click inside an `<iframe>` embedded in the page you're capturing is handled based on whether that iframe is same-origin with the page or not:

* **Same-origin** (an iframe serving content from the same site): captured with a correctly positioned hotspot, same as any other click.
* **Cross-origin** (a genuinely third-party embed - a payment widget, an embedded viewer from another domain): the step is still captured - the screenshot and caption are correct either way - but without a precise hotspot marker for that one step. This is a hard browser security boundary, not a bug: a browser permanently blocks an embedded frame from a different origin from ever learning its own position on the page, for the same reason it blocks that frame from reading the rest of the page's content.

## Sharing and Embedding

Every capture, shareable the moment it finishes for every mode, gets the same **Copy embed code** button, producing:

```html
<iframe src="https://app.sudodocs.com/embed/capture/<id>?k=<key>" width="800" height="600" frameborder="0"></iframe>
```

Paste this into any page that allows iframes. The embed needs no sign-in, and renders the right player automatically (the interactive click-through player for Interactive mode, a plain video player for Recording, a plain image for Screenshot). Use **Preview embed** to see exactly what that snippet renders before copying it anywhere.

The address carries a key (`k=`) that belongs to that one capture. Without the right key the embed does not open. Always copy the embed code from SudoDocs rather than typing the address.

### Replace the embed link

If an embed address was shared somewhere it should not be, click **Replace embed link** in the editor and confirm. SudoDocs makes a new key at once. Pages that already embed the capture stop showing it until you paste the new embed code, so copy it again and update those pages.

### Captures in Team docs

A capture in Team docs has no public address: it opens only for signed-in members of your organization. Inside a Team document it plays as an embed. See [Team docs](../team/index.md).

## AI Credit Costs

On Basic and the trial, AI work in Capture (captions and the personal-data check for each step, voiceovers, exported videos, recordings and their edits, screenshots) uses [AI credits](../admin/plans.md#ai-credits-basic-and-the-trial-only). The cost is shown before it runs. Exports for a video editor (FCPXML, Kdenlive) are free. On a paid plan, AI runs on your own provider and uses no credits.

## Availability

Capture is available on every plan, including Basic. Recording is browser-first by design (a Chrome extension plus a review dashboard) - a screen recording or an annotated screenshot has no terminal equivalent. A few things can be done from the CLI: list, rename, tag or delete captures (`sudodocs items ... captures`) and set an interactive capture's zoom (`sudodocs capture zoom`) - see [CLI Tasks](../../cli-guide/user/items.md).
