---
title: Connections in Team docs
description: Connect the GitHub repositories that hold your Team documents and your code, the pull request check, and Confluence, SharePoint and Jira.
---

# Connections in Team docs

*In Team docs. For administrators. For Public docs, see [Connections](../../admin/connect-repos.md).*

**Admin > Connections** in Team docs has the same layout as in Public docs, with its own connections: Team repositories are never published publicly, and nothing connected here is used by Public docs.

## GitHub and repositories

Connect GitHub with the SudoDocs GitHub App or a token, then add repositories from the connection, exactly as in Public docs: see [Connect GitHub](../../admin/connect-repos.md#connect-github-recommended), [Add a GitHub token](../../admin/connect-repos.md#add-a-github-token) and [Expiry and Reconnect](../../admin/connect-repos.md#expiry-and-reconnect).

For each Team repository, say what it **Holds**:

- **Team documents**: the repository where your Team documents are written and kept. Every document is a file in it, changed through pull requests.
- **Code**: the code your documents describe. Verify, drift checks and Draw from code read it.

A repository can also have its own **Branch**.

## The pull request check

On a code repository, SudoDocs can check every pull request for changes that make a Team document wrong, and report on the pull request in GitHub:

| Choice | What happens |
|---|---|
| **Warn on pull requests** | The check reports what no longer matches, without stopping the merge. |
| **Fail pull requests** | The check fails, so a branch rule in GitHub can stop the merge until the documents are updated. |
| **No pull request check** | Nothing is reported on pull requests. |

Only problems the pull request adds count; problems that were there before do not fail it. A repository without its own choice follows **A failing pull request** in [Team settings](settings.md). Repositories and pull requests are checked every 15 minutes.

## Confluence, SharePoint and Jira

Under the repositories, **Admin > Connections** lists the places Team docs works with. Each shows **Connected** or **Not connected**.

| Service | Used for | What SudoDocs may do |
|---|---|---|
| **Confluence** | Publishing documents as pages, and importing pages | Writes only to the space you pick |
| **SharePoint** | Publishing documents as Word, PDF or site pages, and importing | Reads and writes only the site you give it |
| **Jira** | Changelog items and requirement text | Only reads |

### Connect with one click

Click **Connect**, then **Sign in with Atlassian** (Confluence and Jira) or **Sign in with Microsoft** (SharePoint). SudoDocs then acts as the person who signs in, so use an account that can reach the right space or site.

For SharePoint, a Microsoft 365 administrator must first give SudoDocs the site, once (**Give SudoDocs this site**).

### Connect by hand

Under **Or connect by hand**:

- **Confluence** and **Jira**: the **Site address**, the **Account email** and an **API token** (create one at id.atlassian.com under Security).
- **SharePoint**: the **Tenant**, **Client ID** and **Client secret** from your app registration in Microsoft Entra, and the **Site address**.

A connection made by hand can carry an expiry date, with the same reminders as GitHub tokens. When Confluence, SharePoint or Jira refuses the sign-in, the connection shows **Reconnect**, and publishing says to reconnect.

### Disconnect

**Manage** > **Disconnect**. The token is forgotten. Pages already published stay where they are.
