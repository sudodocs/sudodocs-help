---
title: Drift and Triage
description: How Team docs notices code changes that make a document wrong, the Triage tabs, rules and bulk actions, the Board, and the pull request check.
---

# Drift and Triage

*In Team docs. Public docs has its own Triage for Docflows: see [Triage many at once](../../user/doc-drift.md#triage-many-at-once).*

When the code changes, a document can stop being true. Team docs notices it and puts the change in **Triage**, where a person decides what to do.

## When documents are checked by themselves

SudoDocs looks at your Team repositories and pull requests every 15 minutes. **Checked by itself** on **Verify** shows the schedule, and **Change checks** opens [Team settings](../admin/settings.md):

- **After each change**: the documents and diagrams a merged change touches. Names and routes are checked again without AI; a behaviour verdict is kept unless the file it cites changed, and then it becomes **Can't tell**.
- **Every day**: every document's names and routes, from the daily check time. No AI.
- **At a documents freeze**: the documents tagged to a release, names and routes, no AI.

A Triage item is raised only for claims that newly fail, and for a new code folder that no document covers.

## Triage

**Triage** has four views:

| View | What is in it |
|---|---|
| **Needs triage** | Changes waiting for your decision. |
| **Blocked** | A document here already has a change open. |
| **Stale** | Waiting for over a week. |
| **Triaged** | Decided and filed. |

Switch between **Mine** and **Everyone**. Open an item to see **What changed**: the change on GitHub, the changed files, the documents it touches and what is **Not in the code** any more. Then set:

- **Owner**: who updates the document.
- **Document impact**: **Update document**, **No impact** or **Defer**.
- **Release**, and whether to **Add to the Changelog**, with the **Changelog line**.
- A **Note** for the next person.

Owner and impact start as suggestions; nothing happens until you **Approve**. A triaged item can be reopened with **Reopen**. **History** lists what was filed and changed.

### Many at once

Pick items with their boxes, then **Assign**, **Move to release**, **Set impact** or **Approve picked**.

### Rules

**Rules** fill in suggestions for a **Folder or file**: its owner and its impact. You still approve each item.

## The Board

The **Board** tab shows everyone's Team work by status: documents, diagrams, captures and API specs. It works like the [Public docs Board](../../user/dashboards.md#use-the-board). A new document is In progress, opening its pull request puts it In review, and merging makes it Done.

## The pull request check

A code repository can have a check on every pull request: **Warn**, **Fail** or off. It reports, on the pull request, the claims the change would newly make fail, and only problems the pull request adds count. A documents pull request is checked for the template and for the names and routes of the changed pages. See [the pull request check](../admin/connections.md#the-pull-request-check).
