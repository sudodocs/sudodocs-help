---
title: Deployment Guide
description: Run SudoDocs on your own Kubernetes cluster - what the on-premises package is, how it differs from SudoDocs Cloud, and where to begin.
---

# Deployment Guide

*On-premises installations. For using SudoDocs, the [Guides](../cloud-guide/overview.md) apply to SudoDocs Cloud and on-premises alike.*

SudoDocs on-premises runs the full product on your own Kubernetes cluster, under a signed licence from SudoDocs. Your documents, code and AI calls stay inside your network and the services you connect.

This guide covers installing and running the package. How to use each feature is in the [Guides](../cloud-guide/overview.md); where on-premises differs, the page says so.

## What is different from SudoDocs Cloud

| | SudoDocs Cloud | On-premises |
|---|---|---|
| **Plans and billing** | Plans, trial, seats bought in the app | None. The licence sets the seats and the end date. |
| **AI** | Your own provider on paid plans; SudoDocs' AI on Basic and the trial | Your own provider only. Connect it in **Admin > AI provider** before using any AI tool. |
| **Published sites** | `name.sudodocs.app` or your own domain | `name.<your sites domain>`, served by your cluster |
| **Updates** | Continuous | You upgrade with Helm when you choose |

Not in the on-premises package:

- Site analytics, custom-domain automation, and the edge network in front of published sites.
- The public docs health checker (checking any site by its address). Your own sites' health check works.
- SudoDocs' own AI.
- The Chrome extension from the Web Store: load the extension unpacked and point it at your address.

Pages use system fonts and load nothing from other servers. Help links inside the app point to this site.

## Where to begin

1. [Requirements](requirements.md): what your cluster and network need.
2. [Install](install.md): the values file, Helm, the first organization and the licence.
3. [Storage and databases](storage-and-databases.md): your own PostgreSQL and Redis, and object storage instead of a shared volume.
4. [Configuration guide](configuration.md): server-wide settings (SMTP, hosting provider, Redis, Google OAuth) in Admin > Organization > Server.
5. [Mail and network](mail-and-network.md): sending mail, TLS, DNS and what SudoDocs connects to.
6. [Licence and the installation console](licence.md): licence states, reminders, renewal, the usage report and the support bundle.
7. [Operate](operate.md): back up, restore, upgrade and roll back.
8. [Troubleshooting](troubleshooting.md): known limits and common problems.
