---
title: Documents
description: The Team documents library - states, filters, options, tagging a release, and the Health tab.
---

# Documents

*In Team docs.*

**Documents** lists the documents your teams write. Each document is a file in a Team documents repository, of a [document type](../admin/document-types.md), and every change to it goes through a pull request.

## A document's state

The state says how far the code is, and decides what is checked:

| State | Meaning | How Verify treats it |
|---|---|---|
| **Proposed** | Written before the code exists, such as a design for a new feature | A name not in the code yet is **Not built**, not a failure. The [Impact view](verify.md#impact-view) tests its assumptions. |
| **Being built** | The code is in progress | Parts that exist are checked; the rest is **Not built**. |
| **As built** | Describes code that exists | Everything it states is checked. |

When some of a Proposed document is found in the code, the report asks whether to change the state. Change it under **Options**.

## Find and filter

Filter by **Type**, **State**, **Status** (verification), **Review**, **Release** and **Repository**, search by title, and sort by **Most recent** or **Title**. Each card shows the document's state, its verification, its review (**In review**, **Approved**, **Changes requested**) and its pull request. A document whose change is not merged yet shows **Not merged**: drift checks start once it is merged.

## Options

**Options** on a document holds:

- **Settings**: its **State**, its **Code repository** (the code it is checked against, or **None**), **Covers these paths** (folders to watch; empty means any change counts), and **Linked requirements**.
- **Change mode**: move it to Public docs with two pull requests. See [Change mode](change-mode.md).
- **Remove**: takes it off the list. The file stays in the repository.

## Tag a release

**Tag a release** tags documents, diagrams, captures, API specs and Helm charts to a release in one dialog, with a tab for each. See [Releases](releases.md).

## The Health tab

**Health** shows the upkeep of your documents: **Broken links**, **Missing sections** (sections the type's template requires), **No owner** and **Long unchecked**, with the line for each. Press **Check now** to read links and sections again. Links to outside sites are checked only when **Check outside web links** is on in [Team settings](../admin/settings.md).
