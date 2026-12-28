---
title: Configuration guide
description: Server-wide settings (SMTP, hosting provider, Redis, Google OAuth) changed in Admin > Organization > Server by the installation owner.
---

# Configuration guide

*On-premises installations.*

## Admin > Organization > Server

The installation owner (a System Administrator of the owner organization) can save server-wide settings at **Admin > Organization > Server**. Each group is saved and shown separately:

| Group | Settings | What it configures |
|---|---|---|
| **Email** | SMTP host, port, username, password, from address, security | Sign-up confirmations, password resets, invitations, licence reminders |
| **Hosting** | Provider (`static`, `custom`, `cloudflare`), endpoint, token, sites base domain, CNAME target | Where published sites are served |
| **Redis** | Redis URL | Background jobs through Redis instead of in-process |
| **Google** | OAuth client ID and client secret | Sign in with Google |

A saved value wins over the equivalent environment variable; removing a group restores the environment fallback. Secrets are encrypted at rest in one installation-wide table; only booleans (set/not set) are shown on screen.

## Email group (SMTP)

Use this when your installation needs to send mail. Without SMTP configured, sign-up confirmations, password resets and invitations cannot be sent.

- **SMTP host** — your mail relay host, e.g. `smtp.example.com`
- **SMTP port** — `587` (STARTTLS) or `465` (SSL/TLS)
- **SMTP username / password** — credentials when the relay requires them; leave both blank for a relay that accepts the server's address without sign-in
- **SMTP from email** — the address mail is sent from
- **SMTP security** — `auto`, `starttls`, `ssl` or `none`; `starttls` is incompatible with port `465`

Test SMTP after saving (there is a send-test button on the Server page).

## Hosting group

Published sites are served from your cluster (or from wherever you point them). Choose a provider:

- **`static`** — no external provider; sites are served by your own ingress/sites service
- **`custom`** — your own hosting endpoint (HTTPS URL) plus an API token
- **`cloudflare`** — Cloudflare for SaaS on your zone; requires `CF_API_TOKEN`/`CLOUDFLARE_API_TOKEN` and `CF_ZONE_ID`/`CLOUDFLARE_ZONE_ID` in the environment

Set **Sites base domain** to the domain published sites live under (e.g. `docs.example.com`); sites are served at `<name>.docs.example.com`. Set **CNAME target** if your provider needs a CNAME to point at.

## Redis group

Redis is optional. When `REDIS_URL` is set, background jobs run through a separate Redis/RQ worker. When it is unset, jobs run in-process inside the app and worker processes.

Set it only when you run a separate Redis instance and want jobs queued through it. On a demo or small installation, leave Redis out entirely.

## Google group

Sign in with Google through your own OAuth client:

- **Google OAuth client ID** — from Google Cloud Console
- **Google OAuth client secret** — from Google Cloud Console

Changes to Google OAuth take effect after a web restart.

## Where settings come from

| Source | When it wins |
|---|---|
| Saved in Admin > Server | Always, when present |
| Environment variable | When nothing is saved for that setting |
| Default | Otherwise (built-in safe defaults) |

Environment variables remain the bootstrap source; saved settings override them at runtime. Web and worker processes pick up a saved change within about 10 seconds.

## Chrome extension (SudoDocs Capture)

The SudoDocs Capture Chrome extension works with on-premises installations. By default it connects to `https://app.sudodocs.com` (the SaaS instance). To point it at your on-prem server:

1. Install the extension from the Chrome Web Store (or load the unpacked folder).
2. Click the SudoDocs Capture icon in the toolbar, then click **Options** at the bottom of the popup.
3. In the **API origin** field, enter your server's URL (e.g. `https://docs.example.com`).
4. Click **Save**.
5. Return to the popup and click **Connect to SudoDocs** to authenticate against your on-prem instance.

All captured walkthroughs, screenshots, and recordings are then uploaded to your own server. No data leaves your network.

The extension is available as a separate repository: https://github.com/sudodocs/sudodocs-capture
