---
title: Guided setup
description: The step-by-step setup for a new organization and for new Writers - goal, repositories, what to write, writing style and site address - ending in a first build.
---

# Guided setup

*Both modes. For administrators and Writers.*

Guided setup asks a few questions, then starts your first build. Administrators and Writers have their own steps. Reviewers do not see it.

## When it opens

- **Administrators of a new organization:** it opens when you sign in, while nothing is connected and no site exists. You can also open it from **Tools > Guided setup**.
- **Writers:** the first time you open **Home**, until you finish or skip it.
- **Any time later:** **Tools > Guided setup**.

**Save and finish later** keeps your answers, and **Home** shows **Resume setup**. **Skip setup** ends it. Your answers are your own: a Writer's setup does not change an administrator's.

## Administrator steps

| Step | What you choose |
|---|---|
| **Set up** | **Public docs**, **Team docs** or **Both**. For Team docs, **Code that already exists** or **Something new I am planning**. You can also correct the **Organization** name. |
| **GitHub** | Connect GitHub and choose which repositories SudoDocs can read. See [Connections](../admin/connect-repos.md). |
| **Sources** | What each repository holds. Public docs and Team docs keep their own repositories, so add them for each. For something new, enter the Jira keys that describe it. |
| **What to write** | The document types to create. For Team docs, tick **A person writes this one** for the documents you want to write yourself. |
| **Quality** | The writing style, and the checks SudoDocs runs. For Team docs, also **Keep docs current**, **Drift alerts** and your AI provider. |
| **Destination** | The site address, your website (optional) and whether readers can use **Ask AI**. |
| **Review** | Check your answers, pick the code repository if you have several, then **Start building**. |

An organization with only Team docs has no goal to choose and no **Destination** step.

## Writer steps

A Writer joins an organization that already exists, so there is no GitHub connection and no site address: **Set up**, **Sources** (the connected repositories, to read), **What to write**, **Quality** and **Review**. Finish with **Finish setup**, or **Start building** when there is a code repository to write from.

## Writing style

| Style | Result |
|---|---|
| **Clear and direct** (recommended) | Short sentences, active voice, no filler. |
| **Google developer style** | Second person, present tense, friendly but exact. |
| **Microsoft Writing Style Guide** | Task-first steps, bold interface names. |
| **Friendly and plain** | Warm and conversational, for readers who are not experts. |
| **Match my existing docs** | Learns tone and terms from your documentation repository. Offered when one is connected, and uses AI once. |
| **Upload my style guide** | Add it under **Admin > Knowledge Base**. |

The rules in your [Knowledge Base](../admin/kb-config.md) style guide always come first.

## Your website

If you enter your website at **Destination**, SudoDocs reads it and dresses the draft site to match, where it can and your plan allows: main colour, light or dark skin, logo, favicon, tagline, and fonts when they are free Google Fonts, which are then served from your own site. A font that belongs to your company is not copied. You can change all of it in the [Studio](../publish/studio.md).

## Start building

- **Public docs:** SudoDocs reads your code and opens the [build page](start-from-code.md#follow-the-build).
- **Team docs:** it opens [Plan documents](../team/user/new-documents.md#plan-documents-from-code) with your choices, ready for **Draft documents**. The plan holds the document types you ticked. From code, that is a high-level design, module designs, and one runbook or decision record for each of those you ticked. Add more with **Add page**.
- **Both:** the Public docs build starts, and the Team plan is waiting when you switch to Team docs.

Each **Start building** starts a new reading of your code.
