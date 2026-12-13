---
title: Verify
description: Check what a Team document says against the code - claims, verdicts with evidence, requirement tracing, reports, CSV, the Impact view, and the limits of the check.
---

# Verify

*In Team docs.*

**Verify** shows which documents no longer match their code. It has three tabs: **Outdated**, **Not verified** and **Recent runs**, and **Verify all** checks every document at once. On a document, **Verify** checks just that one. Results appear in a few minutes; the page updates itself.

A document is checked against the code repository chosen in its **Options**, at the newest commit of the branch. What is checked depends on its [type](../admin/document-types.md) (Full, Partial, Traceability or none) and its [state](documents.md#a-documents-state).

## What is checked

SudoDocs reads the claims a document makes and checks each against the code:

| Kind | Example | How |
|---|---|---|
| **Name**, **File**, **Setting**, **Option** | a class, table, file or setting the document names | Looked up in the code. No AI. |
| **Route** | `POST /refunds` | Looked up in the code. No AI. |
| **Behaviour** | "a refund over the limit is refused" | The AI reads the code SudoDocs finds for the statement. |
| **Requirement** | a requirement linked to the document | Traced through designs, code and tests. |

Each claim gets a verdict:

| Verdict | Meaning |
|---|---|
| **Confirmed** | The code shows it, with the file and line as evidence. Confirmed means evidence exists, not that the design is right. |
| **Contradicted** | The code shows something else, with the file and line. |
| **Not found** | The name or route is not in the code. |
| **Not built** | Not in the code yet, in a Proposed or Being built document. |
| **Can't tell** | The evidence is not enough either way. |

A verdict from the AI is kept only when the line of code it quotes really exists in the code it was shown. A name found only in a comment or a test is **Can't tell**. To mark something in a Proposed document as new on purpose, write **(New)** after the heading or on the line.

## The report

Open a document's **Report** to see the counts, notes, and every claim, filtered by verdict. **Details** on a claim shows the line in the document beside the code. The report also shows:

- **Requirements**: for each linked requirement, whether it was found in a **Design**, the **Code** and a **Test** (**Traced** or **No evidence**).
- **Code this document does not mention**: for a fully checked, As built document, code in its paths it does not describe.

A requirement that cannot be tested as written is flagged **Not testable**, with the reason: vague words, no "must" or "shall", no number or condition, or what looks like several requirements in one. This check uses no AI.

**Export CSV** downloads the claims. **Check again** runs a new check. From the report you can ask for edits: see [Suggestions from a report](writing.md#suggestions-from-a-report).

## The limits

Statements about behaviour are checked only against the code SudoDocs finds for each statement. Some wrong statements are missed, more often in large codebases: **Can't tell**, or no **Contradicted**, does not prove a document right. Check what matters yourself. Names and routes are checked without AI and do not have this limit.

## Impact view

For a **Proposed** or **Being built** document checked against code, the report has an **Impact view** tab in two separate parts:

- **From the code**: facts with evidence: the report's verdicts on what the feature builds on, **Already exists** for something marked New that the code already has, and **Names already in use** by files in the code.
- **Estimates**: click **Estimate** for an AI estimate of the files **Likely to change**, what **May break**, and a **Rough size** (Small, Medium, Large). Every file it names exists in the code. These are guesses, not checked results: an engineer **Confirms** or **Rejects** each, and the choice is kept across new estimates.

Some wrong assumptions are missed: no finding is not proof that a design is right.

## Checked by itself

Documents are also checked without anyone pressing Verify: after each code change, every day, and at a release's documents freeze. See [Drift and Triage](drift-and-triage.md).
