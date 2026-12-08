---
title: Write and review in Author
description: What is different when you write Team documents in Author - the template check, Add section, reviews and merge inside SudoDocs, Self review, AI suggestions and Jira requirements.
---

# Write and review in Author

*In Team docs. The editor itself works as in Public docs: see [Author mode](../../user/author-mode.md).*

**Author** in Team docs is the same editor as in Public docs: files, tabs, source and visual modes, preview, saving as commits on a work branch, and the [comments](../../user/author-mode.md#comments) and [base-branch update](../../user/author-mode.md#keep-up-with-the-base-branch). This page covers what is different for Team documents.

## The template check

As you type, the **Problems** panel checks the document against its type's template: required sections that are missing, empty, still only `[Needs input]`, or out of order, and front matter that is missing or has an empty `type`, `state` or `owner`. It uses no AI. Click **Add section** on a missing section: it is added from the template, in the template's order.

Failing claims from the last [Verify](verify.md) report also show in Problems.

## New pages and files

**New page** asks for a **Document type**, so the page joins the library. Pages, folders, uploads, images, moves, copies and deletions work as in Public docs. A move or deletion reaches the library when the change merges.

## Tools

- **Doc Assistant** opens beside the document: see [Captures, Doc Assistant and Converter](captures-and-tools.md).
- **From other tools** brings in a Team Changelog draft, or a Team capture, which plays as an embed for signed-in members.
- **From a Jira issue** reads a requirement's text from Team docs' own Jira connection.
- **Self review** checks your pages with what matters for the document's type. Pages that hold a key or password are left out.
- **Start from code** opens [Plan documents](new-documents.md#plan-documents-from-code).

## Reviews and merge stay in SudoDocs

1. Click **Request review** and choose reviewers. Only people with a level in Team docs can review; there are no outside invitations in Team docs.
2. Reviewers comment, suggest fixes, and **Approve** or **Request changes**. The AI never approves.
3. On a review comment, **Fix with AI** proposes a change for that comment. Read it, then apply or discard it.
4. When it is approved, click **Merge**. SudoDocs squash-merges the pull request, after the checks on it finish.

If someone merges the pull request on GitHub instead, SudoDocs notices it the next time the document is opened.

## Suggestions from a report

From a [Verify report](verify.md), **Suggest update** rewrites the parts that no longer match the code, **Suggest fix** rewrites one claim, and **Add to document** writes about code the document does not mention. The edits are saved in the document's change for you to read there. A rewritten passage is checked against the code before it is saved: one that names something unknown, or contradicts the code, is refused; one that cannot be confirmed is saved and listed under **Check yourself**.
