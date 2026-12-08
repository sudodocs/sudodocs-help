---
title: API Specs in Team docs
description: Register OpenAPI and AsyncAPI specs from Team repositories, lint them with your own ruleset, compare them with your documents, fix them with AI, and check Helm charts.
---

# API Specs in Team docs

*In Team docs. Public docs has its own: see [API Specs](../../admin/api-specs.md).*

**API Specs** holds the specs your documents describe, checks them, and shows where documents and specs differ. It reads OpenAPI specs and AsyncAPI 2 and 3 event specs.

## Add a spec

1. Click **Add a spec**.
2. Give it a name, choose the Team **Repository** and **Branch**, enter the **Spec file** (for example `openapi/billing.yaml`), and optionally a release.
3. Save. **Check** checks one spec; **Check all** checks every one.

If the spec refers to files kept elsewhere, add them under **Dependencies**: for each **Path in $refs**, the Team repository and folder that holds it (**Add location**).

## What is checked

Choose the checks for your organization:

| Check | What it does |
|---|---|
| **Compare with documents** | Finds documents that no longer match the spec. |
| **Lint rules** | Gives each spec its score: 100, less 10 per error and 2 per warning. |
| **Swagger validation** | A second, stricter structure check. |

**Lint rules** uses the built-in ruleset, or your own: choose a custom **Ruleset** and its **Ruleset file** in the spec's repository. With no checks chosen, a spec has no score. **Scan history** keeps every check.

**On each spec change** checks again when the repository changes. **Block releases on drift** stops **Mark released** while documents differ (see [Releases](releases.md)).

## Documents and specs

A document is matched to a spec when it names a route (`POST /refunds`). After a spec changes, **Documents and specs** lists what differs: a route the document still names was removed, a field or parameter was added that the document does not mention, or something changed or was deprecated. A finding closes by itself when the document or the spec makes it untrue, or with **No change needed**. A change also raises an item in [Triage](drift-and-triage.md) and, for a spec tagged to an open release, a line in the [Changelog](changelog.md).

## Fix with AI

On a spec with lint problems, **Fix with AI** rewrites the files with problems and lints them again. **See fix** shows the errors and warnings before and after, and the changes. Then **Open pull request** on the spec's repository (when the token can write there) or download it, or **Discard**. A fix is thrown away by itself if it would remove or break anything in the API, change its servers or security, lint no better, or hold a key. Written by AI: read every line before merging.

## Helm charts

The **Helm charts** tab registers charts from Team repositories and checks their values, as in Public docs: see [Helm charts](../../publish/helm-charts.md). Charts in Team docs are never published.
