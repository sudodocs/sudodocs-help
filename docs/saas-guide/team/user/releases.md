---
title: Releases
description: The Team Release Dashboard - what is ready for each release, the documents freeze and its check, release rules, publish dates and what blocks a release.
---

# Releases

*In Team docs. Public docs has its own: see [Manage releases](../../user/releases.md).*

**Release Dashboard** shows what is ready for each release, and when. Pick a release at the top.

## Create a release

1. Click **New release**.
2. Enter its **Name**, and choose how it starts: **Start empty**, **Copy from** the previous release (its documents), or **Tag outdated documents**.
3. Click **Create release**.

## The tabs

- **Overview**: the release's **Readiness** (ready, outdated, not verified, in review), the lowest **API score** of its specs and any **Drift**, and the list of what is tagged.
- **Documents**: tick documents to tag them. Diagrams, captures, API specs and Helm charts tagged on their own cards are listed too. **Tag a release** on **Documents** does the same from the library.
- **Schedule**: the dates and rules below.

## The schedule and the rules

| Setting | What it does |
|---|---|
| **Documents freeze** | The date documents should be final. |
| **Check at the freeze** | Checks the tagged documents' names and routes at the freeze. No AI. |
| **Release date** | When the release ships. |
| **Needs verified documents** | On by default. Outdated and never-checked documents block **Mark released**. Types that are never checked against code count as ready. |
| **Block releases on drift** | Documents that differ from their API specs block **Mark released**. |
| **Publish documents on** | A date to publish the tagged documents to every destination; **Publish the changelog too** sends the release's changelog with them. |

When something blocks a release, the dashboard says how many items and which. **Mark released** finishes it; **Edit release** changes it; **Delete release** removes it and its documents stay, without a release.
