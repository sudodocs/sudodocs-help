---
title: New documents
description: Create a Team document from a template or drafted from your code and notes, plan the documents a piece of code needs, find documents already in a repository, and import pages.
---

# New documents

*In Team docs.*

There are four ways to get documents into Team docs. Each needs a Team documents repository first: see [Connections in Team docs](../admin/connections.md). If **Writers create documents** is off in [Team settings](../admin/settings.md), only administrators create documents.

## New document

1. On **Documents** (or **Home**), click **New document**.
2. Pick the **Document type**, grouped as in [Document types](../admin/document-types.md).
3. Under **Start with**, choose:
   - **Blank template**: the type's template, with its required sections.
   - **Draft from sources**: SudoDocs drafts it. The type's writing role writes, and its reviewing role lists the lines a person should check. Add **Notes** (interview notes, decisions) the draft may use, and **Linked requirements**.
4. Choose where to **Save in**, the **Code repository** it describes, and click **Create document**.

**Approve the outline first.** When you draft from sources and choose no code repository, SudoDocs shows the **Outline** page: change, reorder or remove the sections, then **Approve and draft**. Where your sources are silent, the draft marks a question instead of guessing.

A drafted document opens with the lines to check. A person's edit is never replaced by a later draft.

## Plan documents from code

**Plan documents** suggests what to write for a piece of code.

1. Choose the code repository, the documents repository and, optionally, a **Folder** (empty means the whole repository).
2. Click **Suggest documents**. SudoDocs reads the file and folder names and suggests a tree of documents, such as an HLD for the part and an LLD per folder. **Not covered** lists folders no document covers.
3. Add to the tree with **Add page**, or begin again with **Start over**. For a document you want to write yourself, click **A person writes** and choose who.
4. Click **Draft documents**. **Drafting documents** shows each one as **Waiting**, **Writing**, **Ready** or **Not drafted**, with **Stop drafting**. Open each in Author when it is ready.

**Start from code** in Team Author opens the same planner.

To see how the suggestions are chosen and what drafting does, read [How planning documents from code works](how-planning-works.md).

## Plan from tickets

For something that is not built yet, use the **Plan from tickets** card on **Plan documents**: enter Jira keys, choose the documents repository and click **Suggest from tickets**. SudoDocs suggests requirements documents linked to those items. See [Planning something that is not built yet](how-planning-works.md#planning-something-that-is-not-built-yet).

## Find documents already in a repository

**Find documents** adds the documents a Team documents repository already holds to the library, without changing the repository. A file is found when its front matter names a known document type, for example `type: hld`. Other files are skipped, and the result says which and why.

## Import pages

**Publish > Import pages** brings pages in **From Confluence**, **From SharePoint** or **From a file** (Word or a text file). Choose where to **Save as**, then **Import**. Read the result before merging: some layout is lost.
