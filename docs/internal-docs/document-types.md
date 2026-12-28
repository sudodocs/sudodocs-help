---
title: Document types
description: The 69 built-in document types and how to create custom ones.
---

# Document types

*Server Edition and Desktop.*

SudoDocs includes 69 built-in document types, each with a Markdown template and an AI skill file. Types are grouped by category: requirements, design, operations, testing, project management, and API/technical.

## Built-in types

Types are listed in **Admin > Roles > Document types** (or **Admin > Document types**). Each type can be:

- **Enabled or disabled** — disabled types are hidden from the wizard and plan creation
- **Customized** — upload a new template or skill file
- **Extended** — create a custom type based on an existing one

## Creating a custom type

1. Go to **Admin > Roles > Document types**.
2. Click **New type**.
3. Give it a name, description, and category.
4. Upload a Markdown template (the starting content for new documents of this type).
5. Upload a skill file (instructions the AI follows when drafting).
6. Save.

Custom types appear alongside built-in types in the wizard and plan creation.

## Where a type can start from

Each type declares where it can be drafted from:

- **Code** — drafted from a code repository (needs a connected code repo)
- **Tickets** — drafted from Jira tickets (needs Jira connected)
- **Outline** — drafted from an outline you write yourself (no code or tickets needed)

A type can support one or more of these starting points.
