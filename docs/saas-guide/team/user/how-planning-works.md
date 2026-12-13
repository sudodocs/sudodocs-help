---
title: How planning documents from code works
description: What Plan documents reads, how it chooses which documents to suggest, what drafting does, and where a person takes over.
---

# How planning documents from code works

*In Team docs.*

[Plan documents](new-documents.md#plan-documents-from-code) answers one question: for this code, which documents should exist? This page explains how it decides, what happens when you draft, and what stays in your hands. To use the planner, follow the steps in [New documents](new-documents.md).

## The short version

1. SudoDocs looks at the **names of the files and folders** in your code repository. It reads no file contents and uses no AI for this step.
2. It suggests **one high-level design (HLD)** for the part you chose and **one module design (LLD) for each folder** that holds code.
3. You change the list. Nothing is created yet.
4. When you click **Draft documents**, SudoDocs creates every document in **one change** on your Team documents repository and drafts them one after another. Each draft is written from the code that document covers.
5. A person reviews each draft, then you merge the change. AI never approves.

## Step 1: what it looks at

The suggestion reads the list of files in the code repository, once. It counts only files in languages SudoDocs reads, and it leaves out test folders and files it skips, such as dependencies.

- If you chose a **Folder** (for example `services/billing`), only code under it counts.
- If you left **Folder** empty and all the code sits inside one top folder, SudoDocs looks inside that folder, so you get one LLD per module instead of one LLD for the whole top folder.

## Step 2: what it suggests

| Suggestion | What it covers | How many |
|---|---|---|
| **HLD** (architecture overview) | The whole part you chose | One |
| **LLD** (module design) | One folder of code | One per folder, largest folders first |

A plan holds up to **12 documents**. If your code has more folders than that, the largest come first. **Not covered** lists the folders that no document in the plan or in your library covers yet. Add a page for any of them with **Add page**, or plan another part later.

## Step 3: you decide

Before anything is drafted you can:

- **Remove** a document you do not want.
- **Add page** for a folder, with the type and title you choose.
- Mark a document **A person writes**. SudoDocs then creates it from the type's template, with its required sections, and drafts nothing. Choose who will write it, or leave it to whoever clicks **Draft documents**. Use this for documents that need decisions only a person can make.
- Switch it back to **SudoDocs drafts** at any time before drafting.

A document type must be switched on by an administrator: see [Document types](../admin/document-types.md).

## Step 4: what drafting does

For each document marked **SudoDocs drafts**, in turn:

1. SudoDocs gathers the code the document covers. A file that holds a key or password is **left out** and named in the draft's notes, so the model never sees it.
2. The **writer role** writes the document from that code, your notes and the document type's template.
3. The **reviewer role** reads the draft and lists the lines a person should check.
4. The result is saved into the document's change, ready to open in Author.

Drafting uses your organization's own AI provider. See [LLM provider](../../admin/llm-provider.md) and [Roles in Team docs](../admin/roles.md).

**Drafting documents** shows each document as **Waiting**, **Writing**, **Ready** or **Not drafted**. **Stop drafting** ends the job. A document that fails says why and can be drafted again on its own. A line a person has written is never replaced by a later draft.

## What a person still does

- **Read the lines to check.** The draft is a starting point, and the reviewer role lists what a person should look at.
- **Approve and merge.** All the documents of a plan are in one change, so one review and one merge cover them.
- **Verify.** After the merge, [verification](verify.md) checks each statement against your code and marks what is verified, outdated or not verified. When the code moves on later, [drift checks](drift-and-triage.md) tell you which documents went stale.

## Planning something that is not built yet

When there is no code to read, plan from tickets instead. On **Plan documents**, use **Plan from tickets**:

1. In the **Plan from tickets** card, enter one or more Jira keys (up to 12), choose the documents repository and click **Suggest from tickets**. Jira must be connected: see [Connections in Team docs](../admin/connections.md).
2. SudoDocs suggests a product requirements document (PRD), a software requirements document (SRS) and a business requirements document (BRD), linked to those tickets. Every key must exist.
3. Draft as above. Where the tickets and notes are silent, the draft says **[Needs input]** and asks the question instead of inventing an answer. Requirements and business documents start as **Proposed** and are checked against code only once the code exists.

## Setting it up on a new organization

[Guided setup](../../user/guided-setup.md) asks the same questions in order: which repositories, whether you are documenting existing code or planning something new, which document types, and which of them a person writes. It then opens **Plan documents** with your choices applied, ready to **Draft documents**.

## Limits worth knowing

- The suggestion is based on file and folder names, so it is a good first cut, not a full map of your design. Add or remove documents freely.
- A plan holds up to 12 documents. Plan another part of the code for more.
- Drafts need the code repository to be readable by SudoDocs and a working AI provider.
