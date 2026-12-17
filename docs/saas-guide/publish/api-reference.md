---
title: API reference
description: Publish your OpenAPI files as an API reference on your docs site, one spec or many, with versions.
---

# API reference

Publish builds an **API Reference** tab from your OpenAPI, AsyncAPI and OpenRPC files. OpenAPI references are drawn with the same colours as the rest of the site, with a "try it" panel, search, and pages for AI tools.

It handles one large spec and many small specs from different repositories: each spec you publish becomes an API in the reference, and an **All APIs** page lists them together.

## The formats

| File | What the page shows |
|---|---|
| **OpenAPI** | Endpoints with parameters and responses, a "try it" panel and code samples. |
| **AsyncAPI** | Servers, security, channels, operations and messages with their payloads. |
| **OpenRPC** | Servers and methods with parameters, results, errors and example requests. |

AsyncAPI and OpenRPC pages are built from the file without AI, and each has a link to download the file. They have their own cards on the API reference home page and are not part of **All APIs**. A file is recognized by its `asyncapi` or `openrpc` field, and the list of files found in your repository shows the format.

## Code samples

Reference pages that SudoDocs writes from an OpenAPI file, such as a [Converter](../user/converter.md) reference, show a sample under each operation in curl, Python, TypeScript, Go, Java and C#. The address and sign-in method come from the file, with placeholders such as `YOUR_TOKEN` for your own values. The interactive reference on your site opens on curl.

## Set it up in one place

**Publish** > your site > **Sources** > **API and Helm** shows, for the site:

- the specs **published in the reference**, each with **Take out of the reference**;
- specs you have already registered under **API Specs** but not published, with **Publish in the API reference**;
- API description files **found in the site's repository** that are not registered, with **Add and publish**, which registers the spec with the site's repository and branch, publishes it, turns the tab on and rebuilds.

Registered specs belong to the organization, so every site with the tab on shows them. See [API Specs](../admin/api-specs.md) for registering and checking specs. Your plan decides how many specs you can publish.

If two specs describe the same operation (same path and method), the first one wins and the build report names the clash. The same spec listed twice is shown once and the tab says so.

## Helm charts

The same screen lists the Helm charts you have published and has its own switch, **Helm reference tab**, for the site. See [Helm charts](helm-charts.md).

## Versions of an API

Specs with the same name and group form one API; the newest is shown at `/api/<name>/` and older ones at `/api/<name>/<version>/`, with a switcher and a notice. You can rename versions and APIs, add a version from another branch or file, or remove one from the reference.

## Editing the descriptions

Writers can edit the descriptions in OpenAPI files in [Author mode](../user/author-mode.md): a live preview of the reference beside the text, problems listed with their line, and a **Describe the API** form for the title, version, summaries, descriptions, tags and parameters. **Insert > API endpoints table** adds a table of endpoints to a page that is rebuilt from the spec every time.

## User administration API

Administrators can invite users and manage organization membership through the Admin API. Organization access is governed entirely by user roles (`System Administrator`, `Writer`, `Walkthrough Auditor`, `Reviewer`).

### Invite user

`POST /admin/users/invite`

Invites a user to your organization or updates their role.

#### Request body

| Parameter | Type | Required | Description |
|---|---|---|---|
| `email` | string | Yes | Email address of the invited user. |
| `role` | string | Yes | Assigned role (`System Administrator`, `Writer`, `Walkthrough Auditor`, `Reviewer`). |

Example request:

```json
{
  "email": "writer@example.com",
  "role": "Writer"
}
```

> **Note:** The `POST /admin/access` endpoint and per-mode access level parameters (`team_level`, `public_level`) are deprecated and removed. Account permissions are determined solely by the assigned role.

## For AI tools

Every API page has a Markdown copy, is listed in `llms.txt` and is searchable through the MCP server: see [AI-ready docs](ai-ready.md).
