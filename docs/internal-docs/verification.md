---
title: Verification
description: Check documents against code and see what's missing or wrong.
---

# Verification

*Server Edition and Desktop.*

Verification checks a document against the code it was written from. It produces a report showing which statements are confirmed, contradicted, or unverifiable.

## Running verification

1. Open a document in **Author mode**.
2. Click **Verify** in the toolbar.
3. SudoDocs reads the document and the code, then produces a report.

## The report

Each statement in the document is classified:

- **Confirmed** — the code supports the statement
- **Contradicted** — the code disagrees with the statement
- **Unverifiable** — the code doesn't contain enough information

The report also flags:
- **Not testable** — requirements that are too vague (no measurable condition)
- **Missing** — things the code does that the document doesn't mention

## Exporting

Verification reports can be exported as CSV for tracking and review.
