---
title: Connections
description: Connect GitHub once, with the SudoDocs GitHub App or a token, then pick the repositories SudoDocs works with. Jira and Slack, expiry reminders and Reconnect.
---

# Connections

*In Public docs. For administrators. Team docs has its own connections: see [Team docs](../team/index.md).*

**Admin > Connections** holds the outside accounts SudoDocs works with, and the repositories picked from them. Connections are kept per mode: what you connect in Public docs is not used by Team docs, and the other way round.

The page has three parts:

1. **GitHub**: the GitHub accounts SudoDocs can reach, each one a connection.
2. **Services**: Jira and Slack. See [Connect Jira and Slack](integrations.md).
3. **Connected repositories**: the repositories and websites SudoDocs reads, each with its type, sync state, **Used by** (the sites built from it), a **Writers may edit** switch, **Sync now** and **Manage**.

You connect an account once, then add as many of its repositories as you need. A repository holds no token of its own: it uses its connection's.

## Connect GitHub (recommended)

The SudoDocs GitHub App is the quickest way. There is nothing to copy, and its access does not expire.

1. On **Admin > Connections**, under **GitHub**, click **Connect GitHub**.
2. On GitHub, choose the account or organization, select which repositories SudoDocs can access, and install the app.
3. Back in SudoDocs, **Choose repositories** opens: see [Add repositories](#add-repositories).

If the app is already installed on your account, GitHub asks you to authorize it, and the connection is made.

To give SudoDocs access to more repositories later, change the installation's repository list on GitHub, then click **Connect GitHub** again.

## Add a GitHub token

If you can't install the GitHub App, connect with a token instead:

1. Under **GitHub**, click **Add token**.
2. Enter a **Name** you will recognize (for example "Docs bot").
3. Paste the token. SudoDocs recognizes its type as you paste: see the table below.
4. Optional: enter the date the token ends in **Expires on**. SudoDocs reminds you before it does (see [Expiry and Reconnect](#expiry-and-reconnect)).
5. Click **Verify**. The result shows the GitHub account the token belongs to and any missing access. Then save.

| Token | Starts with | Notes |
|---|---|---|
| Fine-grained token | `github_pat_` | Recommended. Give it **Contents** and **Pull requests** read & write on the repositories. |
| Classic token | `ghp_` | Needs the `repo` scope for private repositories. |
| GitHub CLI token | `gho_` | The output of `gh auth token`. It is tied to your personal `gh` login and stops working after `gh auth logout`. |

If a token is valid but lacks write access, SudoDocs warns you. You can still save it, but features that open pull requests won't work with it.

## Add repositories

1. Under a connection, click **Add repository** (or, in **Connected repositories**, click **Add repository** and pick the connection).
2. **Choose repositories** lists what that connection can see, marked **Private** or **Public**, and **Already added** for repositories you have. Use **Search repositories** to find one.
3. Tick the repositories to add. For each, set the **Repository type**: **Docs** (Markdown, MDX, reStructuredText, AsciiDoc, HTML, DITA XML or plain text), **Code**, or **API specs**. If your team works on another branch than the default, enter the **Branch**.
4. Click **Add selected**.

You never type a repository address or a token here. A public GitHub repository is added the same way, through a connection.

To change a type later, open **Manage** on the repository and use **Repository type**.

To write documentation from scratch with [Start from code](../user/start-from-code.md), add your code repository as **Code** and a new, empty repository as **Docs**. Start from code lists only repositories of the right type, and it reads the code without a sync. A repository with no files yet has nothing to sync, so it shows no **Sync now** button.

A repository named **Held by SudoDocs** holds pages that are not on GitHub yet: see [Docs held by SudoDocs](../user/start-from-code.md#docs-held-by-sudodocs).

## Check a connection

Each connection shows its kind (**SudoDocs GitHub App** or **GitHub token**), its status and how many repositories use it. **Manage** on a connection lets you:

- **Check again**: test it with GitHub now.
- **Update token** (token connections): paste a **New token**. It is checked with GitHub before it replaces the current one; every repository on the connection uses the new token at once.
- **Remove**: deletes the saved credential. Nothing on GitHub changes. A connection that repositories still use cannot be removed: remove those repositories first.

Each repository also shows a tag for its access through the connection:

| Status | Meaning |
|---|---|
| **Working** | The access works. |
| **Limited access** | It works, but is missing permissions some features need. |
| **Invalid** or **Revoked** | GitHub refuses it. Update the connection's token, or connect with GitHub again. |
| **Not checked** | SudoDocs has not checked it yet. |

Hover over the tag to see when it was last checked and any error. SudoDocs also re-checks access that is more than a day old when an administrator opens Admin.

## Expiry and Reconnect

A token connection (GitHub, Jira, Slack) can carry the date it expires. From 14 days before that date until 14 days after it, **Admin > Connections** shows a notice ("sign-in valid until ...") and the administrators get one email.

When GitHub refuses a connection (a revoked token, or the GitHub App removed from the account), the connection shows **Reconnect**. Click it to connect again or give a new token; the repositories keep their settings.

## Add a public website

To read a public documentation site:

1. In **Connected repositories**, click **Add website**.
2. Enter the root address in **Website URL (root)** (for example `https://docs.example.com`). SudoDocs looks for an `/llms.txt` file or a `sitemap.xml` to discover the pages.
3. Save.

## Sync a Repository (RAG)

After adding a repository, you must sync it to index the content into the Vector Database. This creates a RAG pipeline.

1.  Find the repository on **Admin > Connections**.
2.  Click **Sync now**.
    * The button shows the state: **Queued**, **Syncing 40%** with a progress bar, then **Synced** (or **Sync failed**, with the reason). If you reload the page, it reconnects to a sync that is still running.
3.  Wait for it to say **Synced**.

> **Note**: Docflows' [Check against your docs](../user/doc-drift.md#which-version-of-your-docs-is-checked) doesn't depend on syncing: it reads the documentation repository's default branch live from GitHub. Syncing keeps the copy SudoDocs drafts from up to date.

> **Note**: Initial sync times vary by repository size. A typical documentation repo (50-100 pages) takes 2-5 minutes. Large codebases may take longer. You can navigate away from the page while the sync runs in the background.

### What Syncing Is Used For

A sync gives SudoDocs its own searchable copy of a repository: the text of every file, how your components relate, and - for a documentation repository - its layout. These tools read that copy, so they only know what was in the repository at the last sync:

| Tool | What it uses the synced copy for |
|---|---|
| [Docflows](../user/doc-drift.md) | Which of your pages a change affects, what they say now, and whether a file is new or an update. Also where screenshots go and which existing screenshots a new one replaces. |
| [Author mode](../user/author-mode.md) | Your existing pages and related code, so drafts fit what's there. |
| [Sync Latest Code](../user/assign-pr.md#manage-engineering-changes) | Related docs, for context. |
| [Changelog](../user/release-composer.md) | Context for writing each entry, and your docs framework when pushing release notes. |
| [Doc Assistant](../user/index.md) | Searching your docs and code to answer questions and find gaps. |
| [Knowledge Base Auto-Learn](kb-config.md) | Your writing style and screenshot style. |

If a documentation repository hasn't been synced since people changed it, Docflows drafts against the older pages. A page added since the last sync can even look like a new file, so the review shows all of it as added. Sync after big changes to your docs.

These don't depend on syncing - they read GitHub directly when you use them: Docflows' [Check against your docs](../user/doc-drift.md#is-a-suggestion-still-needed), pushing pull requests to your repositories, and where release notes go in your docs. Capture, Diagrams, API Specs and the Converter don't use synced repositories.

How often SudoDocs refreshes its copy is up to you - see [Keep in Sync](#keep-in-sync).

### What SudoDocs Learns About a Docs Repository

When a **documentation** repository syncs, SudoDocs also works out how it's laid out, from its files alone:

* **Docs framework**: Docusaurus, Mintlify, MkDocs, Antora, Sphinx, Hugo, Jekyll, GitBook, or plain Markdown files.
* **Image folder**: where most of its images live (for example `static/img/billing`), or the framework's usual folder if it has none yet.
* **How pages reference images**: from the site's root (`/img/x.png`), relative to the page (`../images/x.png`), or by name (Antora).
* **File naming**: for example `refund-dialog.png` or `refund_dialog.png`.

Docflows uses this to save screenshots in the right folder and to write each image reference the way that page needs, in its own format (Markdown, MDX, reStructuredText, AsciiDoc, HTML or DITA).

To see it, look under **Docs layout** on the repository: for example **Docusaurus · images in static/img**. To choose a different **image folder**, open **Docs layout settings** at the bottom of the repository; leave it blank to go back to the detected one. Your choice is kept when the repository syncs again.

## Cancel a Running Sync

If a sync is taking longer than expected or was started by mistake, click **Stop sync** while the repository is syncing on **Admin > Connections**, and confirm. Progress is saved. If a sync is stuck, for example after a worker stopped, open **Manage** and click **Reset sync** to release it, then start again. A failed sync does not keep the repository locked. This works for any in-progress job, not just syncs - see [CLI Tasks → Organization](../../cli-guide/admin/settings.md#cancel-a-running-job) for the command-line equivalent.

## Keep in Sync

Each repository has a **Keep in sync** setting that decides when SudoDocs re-reads it. Click **Manage** > **Keep in sync** on the repository, then choose under **Sync**:

* **When it changes** (the default for documentation repositories): SudoDocs syncs after a pull request is merged into the repository - including the docs pull requests SudoDocs opens - and, within the hour, after any other change, such as a commit pushed straight to the branch. Merges close together are grouped: at most one sync every 30 minutes.
* **On a schedule** (the default for code repositories: daily): every day, week, month, or a number of hours you choose - and only when the repository has new commits.
* **Only when I click Sync now**: nothing happens on its own.

Websites can sync on a schedule or by hand.

> **Note**: Keep in sync isn't shown for spec/OpenAPI repositories - API Readiness reads the spec directly, so they don't need syncing.

### Sync Status

Under **Sync**, each repository shows whether SudoDocs' copy is current, checked every hour:

* **Up to date**: nothing new since the last sync.
* **Behind GitHub: 12 commits**: the repository has changed since SudoDocs last read it.
* **Not synced yet**: click **Sync now** to read it for the first time.

It also shows when the repository was last synced and its Keep in sync setting. **Admin > Overview** lists the repositories that need a sync.

Writers see a notice on **Docflows** and the **Release Dashboard** when a documentation repository is behind (for a repository set to **When it changes**, only if it hasn't caught up within the hour) or hasn't been synced yet - or when a code repository has been behind for a week. They can click **Let admins know**, which emails your organization's System Administrators (at most once a day per repository). Admins see **Sync now** in the notice instead.

### What a Sync Costs

A sync only reads what changed since the last one. A sync with nothing new is free. On Basic and the trial, a sync uses [AI credits](../admin/plans.md#ai-credits-basic-and-the-trial-only) in proportion to the files it reads, with a cap; a first sync, a change of branch and a website read everything. The sync's result says what it read and what it cost.

### Docs Branch

By default SudoDocs works with a documentation repository's default branch on GitHub, usually `main`. If your team writes docs on another branch, set it in **Manage** > **Keep in sync** under **Docs branch**. SudoDocs then uses that branch for everything:

* syncing,
* Docflows' [Check against your docs](../user/doc-drift.md#which-version-of-your-docs-is-checked),
* and every pull request it opens - Docflows, Author mode, release notes and API Readiness pull requests to this repository.

Leave it blank to go back to the default branch. After you change the branch, the next sync reads the whole repository.

## Remove a Repository

Click **Manage** > **Remove** on the repository and confirm. SudoDocs deletes its copy of the repository; the repository itself isn't changed.

## See Also

* [CLI Tasks → Connections](../../cli-guide/admin/connect-repos.md) - script every action on this page.
* [Configure Webhooks and Screenshot Settings for Docflows](doc-drift.md) - the other repository-level configuration, for automated documentation suggestions rather than search/RAG.

## Track Pull Request Reviews

SudoDocs follows the pull requests it opens in your documentation repositories - reviews, merges and closes - and shows them on each item (see [Track work and pull requests](../user/releases.md#track-work-and-pull-requests)). Repositories connected through the SudoDocs GitHub App report this automatically. For a repository connected with a token, SudoDocs checks open pull requests every 15 minutes.

For updates within seconds on a token-connected documentation repository, add a webhook to it:

1. In SudoDocs, open **Admin > Connections**, click **Manage** on the repository, then **Show webhook**, and copy the **Webhook URL** and **Webhook secret**.
2. In GitHub, open the documentation repository's **Settings** > **Webhooks** > **Add webhook**, paste both, and set **Content type** to `application/json`.
3. Choose **Let me select individual events**, deselect **Pushes**, and select **Pull requests** and **Issue comments**.
4. Click **Add webhook**.
