---
sidebar_label: Review and Push Docflows
---

# Review and Push Docflows

*In Public docs.*

Docflows allows technical writers to review, edit, and assign automated documentation suggestions generated directly from engineering activity - a Pull Request or a Jira ticket. See [Manage Docflows](doc-drift.md) for how a suggestion is generated and reviewed before it reaches this queue.

## Find the Docflows on a Release

To see your workload for a specific release, open **Release Dashboard** in the left menu, pick the release (the **Releases** tab lists them all) and open its **Docflows**. It shows how many are assigned to you, for example **Docflows: 2 for you**.

The list is grouped, with a count for each group:

* **Assigned to you** first.
* **Not assigned yet**: click **Claim** to make one yours. It stays in the release.
* **Others on this release**: assigned to other writers.

Each row shows:

* **Source PR** & **Target File**: Links back to the original engineering pull request and displays the destination file path.
* **Batch Updates**: If the AI detected that multiple files need updating (e.g., creating a new Markdown file and updating the navigation menu), it is marked with a **Batch** tag.
* **Review Status**: A **Reviewed** tag means the automated review found no blocking issues. A **Flagged** tag means it didn't fully resolve everything on its own - hover the badge for what's still open, and give those specific files a closer read before pushing. See [Manage Docflows](doc-drift.md#automated-review-before-it-reaches-you) for how this review works.
* **Release notes**: whether it's **queued** for the release notes, already **in draft**, **not needed**, or has **no decision yet** (approved before release-notes choices existed), with its section and category.
* **Writer**: who it's assigned to (**You**, a teammate, or **No writer**).
* **Screenshot Status**: If a preview environment screenshot capture failed or was unreachable, an alert tag is displayed on the dashboard suggestion card.

## Review and Push Workflow

You can push a draft directly from its Docflows card by clicking **Push to docs**, or click **Review** to inspect and edit the draft first.

### Push directly from a Docflows card

To open a pull request without opening full review details or approving the draft into a release first:

1. Click **Push to docs** on the Docflows card.
2. If you have multiple documentation repositories connected, select your destination repository.
3. If any files in the draft are already present in your documentation repository, SudoDocs lists them. Select **Push anyway** to include them in the pull request.
4. Click **Push to docs**. If any files in the draft are not marked as reviewed, SudoDocs prompts you to confirm before opening the pull request.

Nothing is published until the pull request in your documentation repository is merged.

### Review and edit before pushing

Click **Review** on any item to inspect and edit the draft before pushing. Like a pull request on GitHub, you see exactly what each file will change before it reaches your docs repository:

* **Target Repo Integration**: choose the documentation repository to publish to.
* **Files**: every file in the suggestion, with how many lines are added (green) and removed (red). Click a file in the list to jump to it. Images are marked **image**.
* **Changes**: each file's before and after. Removed lines are red and added lines green, with the exact words that changed highlighted. Long stretches of unchanged text are folded - click **Show N unchanged lines** to expand them.
  * **Split** shows the file before and after side by side; **Unified** shows them in one column with **+** and **−** markers. Your choice is remembered. Narrow screens always use Unified.
  * A new file shows only additions.
* **Edit**: change a file in place, in whatever format it uses (Markdown, reStructuredText, AsciiDoc, HTML, MDX or DITA XML). The editor holds the new version of the file - exactly what will be pushed - so removed text isn't in it and nothing is coloured; the original is kept separately for the comparison. Tip: click a line number on the after side to start editing at that line. Switch back to **Changes** to see your edits in the diff. You can also change the file's path here. Click **Save Draft** to save at any time.
* **Reviewed**: tick it once you're happy with a file. The count at the top (for example **2 of 3 reviewed**) tracks your progress, and **Push PR** asks you to confirm if any file isn't reviewed yet.
* **Screenshots**: captured screenshots are shown as images and committed with the text when you push - into your docs repository's image folder, with each page referencing them the way your docs site expects (see [What SudoDocs Learns About a Docs Repository](../admin/connect-repos.md#what-sudodocs-learns-about-a-docs-repository)).
  * Each screenshot shows whether it was checked for personal data. If SudoDocs covered something - or couldn't check the image - it's marked **⚠**: look over the whole image and tick **Reviewed**. **Push PR** won't go ahead until every flagged screenshot is reviewed. See [How SudoDocs Takes Screenshots](../admin/doc-drift.md#how-sudodocs-takes-screenshots).
  * A screenshot that **replaces** an image already in your docs is shown next to the current one. Switch between **Side by side**, **Slider** (drag to compare) and **Highlight changes** (marks what's different).
  * A screenshot re-taken because your UI changed says so: **Re-shot the same way as before**, or why SudoDocs chose what to show now. **⚠ Needs your eyes** means it wasn't sure - check it (use **Edit** or **Retake** if needed) and tick **Reviewed**; it can't be pushed until you do.
  * When the steps before a screenshot name controls in bold, SudoDocs has already boxed (or numbered) them and cropped to them - the image says **Pointed out from the text**. Your edits start from that.
  * **Edit** opens a small editor: draw a **Box** around a control, an **Arrow**, a **Number** callout, a **Cover** over anything private, or **Crop** to the part that matters. **Undo** and **Reset** are there too; click **Done** to use the result. Your annotations stay editable - open **Edit** again to change them. Colours follow your [Screenshot Style](../admin/kb-config.md#screenshot-style).
  * **Retake** captures the page again; **Discard** drops the screenshot (a new one is also removed from the text that uses it; a replacement just leaves the current image as it is).
  * **Alt text** can be changed here; SudoDocs updates it everywhere the image is used.
  * The counter at the top shows text files and images separately, for example **Text 2/3 · Images 1/2 reviewed**.

What a file looked like before the suggestion is kept as you edit, so the comparison always shows the change against your docs repository, not against your last save.

## Manage Engineering Changes

If an engineer pushes new commits to their Pull Request after the AI has already generated your documentation draft, you do not need to start over:

* **New commits since this draft**: this badge shows on the suggestion - on its Docflows card and in the release's Docflows list - when the engineer has pushed to the pull request since the draft was written.
* **Sync code**: fetches the pull request's newest code and adds a **Latest Engineering Updates** section with what the draft is missing, without overwriting your edits. SudoDocs' Technical Writer writes it following your [Roles](../admin/doc-team-roles.md) instructions and style guide, and its Editor reviews it. It's on the Docflows card (before or after approval) and in **Review & Push**. It only appears for suggestions from a pull request - a Jira-sourced one has no commits to sync from.

New pushes to the pull request don't redraft the suggestion, so your edits are never replaced; the badge tells you there's something to sync.

## Finalize the Update

* **Push PR**: Once you are satisfied with the draft, click **Push PR**. SudoDocs will automatically create a new branch, commit your edited files, and open a Pull Request directly in your documentation repository, against its [Docs branch](../admin/connect-repos.md#docs-branch) (or default branch). Files that [Check against your docs](doc-drift.md#is-a-suggestion-still-needed) found already in your docs are left out; the dialog lists them, and **Push them anyway** includes them. The suggestion moves to **In review**, and SudoDocs follows the pull request until it's merged (**Done**) or closed (**Rejected**) - see [Track work and pull requests](releases.md#track-work-and-pull-requests).
* **Dismiss**: If the documentation update is no longer relevant to this release, click **Dismiss** to permanently remove it from the release's assigned list. Its status becomes **Rejected**.
* **Dismiss as done**: If your docs already have the change, click **Dismiss as done** on the Docflows card. Its status becomes **Done** and its release notes stay queued. See [Is a Suggestion Still Needed?](doc-drift.md#is-a-suggestion-still-needed)

## Ask SudoDocs to Revise a Docs Pull Request

After a pull request is open in your docs repository, a reviewer can ask SudoDocs for changes right on GitHub: leave a comment that mentions `@sudodocs` and says what to change, for example "@sudodocs add a note that refunds take 5 days".

* SudoDocs' Technical Writer revises every documentation file in the pull request that the comment concerns, following your [Roles](../admin/doc-team-roles.md) instructions and style guide. Its Editor reviews the result.
* If the Editor approves, SudoDocs pushes the change to the pull request's branch and replies with the files it updated. If the Editor still has blocking issues, nothing is pushed; SudoDocs replies with the issues so you can comment again with more detail.
* Only the repository's owners, organization members and collaborators can ask; comments from anyone else are ignored.
* A repository accepts up to 10 requests an hour. On Basic and the trial each request uses [AI credits](../admin/plans.md#ai-credits-basic-and-the-trial-only).