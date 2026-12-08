---
title: Changelog
description: The Team Changelog - a queue of what changed in your documents per release, lines by hand, from CSV and Jira, drafts, and publishing.
---

# Changelog

*In Team docs. Public docs has its own: see [Changelog](../../user/release-composer.md).*

**Changelog** collects what changed in your documents, release by release, and drafts the notes. Create a release first: the Changelog follows the releases on the [Release Dashboard](releases.md).

## The queue

Lines arrive by themselves:

- **Document**: a merged change queues "*title* was updated" for each of its documents tagged to an open release.
- **Change**: a Triage item where you ticked **Add to the Changelog**, with its line.
- **API**: a change to an API spec tagged to an open release.

Add your own with **Add lines**: one **Add line** with an optional link, or **From a CSV file** (it needs a Summary or Title column). **Add from Jira** adds the issues of a Jira filter (JQL), where `{release}` stands for the release name; **Add matching issues by itself** keeps adding them. Jira needs Team docs' own Jira connection: see [Connections in Team docs](../admin/connections.md).

**Edit** or remove any line. A line holding a key or password is refused.

## Draft the changelog

1. Click **Draft queue**.
2. Choose the **Writer**, the **Format** (Markdown, reStructuredText or AsciiDoc), and **Add to**: **A new draft**, or an existing draft, which keeps what it has and adds below.
3. The draft is written with your own AI provider, in the Technical Writer role's skill.

On **Drafts**, read, edit, save and **Download** each draft. **Delete draft** sends its lines back to the queue.

## Publish

**Publish to** Confluence or SharePoint sends a draft there. A draft shows **Published**, or **Edited there** when someone changed the page afterwards: then choose **Open page**, or **Overwrite** to replace their edit. **Settings** holds the Jira filter, the automatic adding and where scheduled publishing sends the changelog (see [Releases](releases.md)).
