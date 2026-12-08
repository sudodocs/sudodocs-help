---
title: Publish to Confluence and SharePoint
description: Send Team documents to Confluence or SharePoint as pages, Word or PDF files - where they go, publishing after merge, pages edited there, adopting a page, and importing.
---

# Publish to Confluence and SharePoint

*In Team docs. Public docs publishes hosted sites: see [Publish](../../publish/index.md).*

**Publish** sends Team documents where your company reads them: Confluence or SharePoint. An administrator connects them first: see [Connections in Team docs](../admin/connections.md). Each connected place is a tab under **Destinations**.

## Where documents go

An administrator chooses, once per destination (**Where they go**):

- **Confluence**: the **Space**, and a **Parent page** or **Top level**.
- **SharePoint**: the **Library** and folder, and **Publish as** a **Word file**, a **PDF file** or a **Site page**.
- **Keep folders for new pages**: new pages follow your repository's folders.
- **Banner on each page**: a banner at the top of each published page.
- **Publish after merge**: documents already published there are sent again each time a change to them merges.

Markdown, reStructuredText and AsciiDoc documents can all be published. Pictures go with them.

## Publish

Tick documents and click **Publish**, or set a publish date for a release on the [Release Dashboard](releases.md). Only merged documents are published: an unmerged one shows **Not merged**. Each document shows **New**, **Published**, **Not synced** (changed since it was published) or **Failed**, with the reason.

### A page already there

If a page with a similar name exists that SudoDocs didn't make, the document shows **Page already there**. **Adopt** it to let SudoDocs publish over it (**Adopt and publish**): the place keeps the old version in its own history.

### A page edited there

If someone edited a published page in Confluence or SharePoint, the document shows **Edited there** and is skipped. **See changes** shows the difference (+ added there, − sent by SudoDocs). Then:

- **Import their changes** into the document, as a change for you to review.
- **Overwrite** replaces their edit with your document.
- **Leave it** keeps theirs for now.

## Import pages

**Import pages** brings existing pages into Team docs **From Confluence**, **From SharePoint** or **From a file**. See [New documents](new-documents.md#import-pages).
