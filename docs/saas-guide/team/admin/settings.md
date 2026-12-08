---
title: Team settings
description: Who creates Team documents, release rules, the automatic checks and their schedule, the pull request check and the writing style.
---

# Team settings

*In Team docs. For administrators.*

**Admin > Team settings** holds the rules for Team documents in your organization. Change them and click **Save**.

## Access

| Setting | What it does |
|---|---|
| **Writers create documents** | On: Writers can create new documents. Off: only administrators can. |
| **Copy to Public docs** | On: diagrams can be copied from Team docs to Public docs, with their names checked first. Off: nothing leaves Team docs. |

## Releases

| Setting | What it does |
|---|---|
| **Releases need checked documents** | A release can be marked released only when its documents are verified. Applies to releases created from now on. |
| **Tag new documents** | New documents are tagged to the release that comes next. |

## Checks

These checks run by themselves and use no AI.

| Setting | What it does |
|---|---|
| **Check repositories automatically** | Looks for new commits and pull requests every 15 minutes. |
| **After each change** | Checks the documents and diagrams a code change touches. |
| **Every day** | Checks every document's names and routes against the code once a day, from the **Daily check time**. |
| **At a documents freeze** | Checks the documents tagged to a release when it reaches its documents freeze. |
| **Check outside web links** | The Health tab also asks outside sites whether the pages your documents link to exist. |
| **A failing pull request** | **Warn on pull requests**, **Fail pull requests** or **No pull request check**, for every code repository that has no choice of its own. See [the pull request check](connections.md#the-pull-request-check). |

What the checks find goes to [Triage](../user/drift-and-triage.md).

## Writing style

**Follow the knowledge base**: drafts in Team docs follow your organization's style guide and terminology. The knowledge base is edited in Public docs: see [Knowledge Base](../../admin/kb-config.md). If there is none yet, set one up there first.
