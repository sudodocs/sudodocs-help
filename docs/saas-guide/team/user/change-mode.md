---
title: Change mode
description: Move documents, pages, diagrams, captures, chats, API specs and Helm charts between Public docs and Team docs, and what a move does to published sites.
---

# Change mode

*Both modes.*

**Change mode** moves a piece of work from one mode to the other. You need to be a Writer or an administrator, with access to both modes.

## Diagrams, captures, chats, API specs and Helm charts

1. On the item's card, choose **Change mode**.
2. Check what the dialog says, then click **Move item**.

The item moves at once. **Mode history** (from **History** in the dialog) lists every move, ten to a page, with **Undo**.

## Documents and pages

A document or a page is a file in a repository, so it moves with two pull requests: one that adds it in the other mode's repository, opened first, and one that removes it from the old one. SudoDocs merges neither: people do.

- **Team docs to Public docs**: **Documents** > **Options** > **Change mode**. Choose the destination repository and the file name.
- **Public docs to Team docs**: in Public Author, right-click the page > **Change mode**. The page must be on the main branch. Choose the destination repository and the document type.

**Documents** lists the moves under **Moving between modes**, with **Check again**, **Try again** and **Cancel move**. Cancelling closes both pull requests; it is refused once either is merged. When both are merged, the move is finished. Moves of documents show in Mode history, without Undo.

### What a move into Team docs does

The page leaves your published sites at once, before anyone merges anything: it is removed from every site's pages, search, navigation and saved versions, with the pictures only it used. A site built by its own docs tool goes offline until it is published again without the page. If you cancel, publish the site again to show the page.

### What a move to Public docs does

- A document holding a key or password cannot move until you remove it.
- Known internal names (Team repository names, private addresses, names from your code) are listed for you to rename or accept.
- Team-only front matter is removed, and pictures the page uses are copied.
- Team diagrams or captures in the text show a placeholder on the site: copy the diagrams with [Copy to Public docs](diagrams.md#copy-to-public-docs).
