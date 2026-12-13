---
title: Mail and network
description: Send SudoDocs mail through your SMTP server or relay, set up TLS and DNS, and see what SudoDocs connects to.
---

# Mail and network

*On-premises installations.*

## Mail

Set these under `env:` in `values.yaml`:

| Setting | Value |
|---|---|
| `SMTP_HOST` | Your mail server or relay. |
| `SMTP_PORT` | `587` (STARTTLS), `465` (TLS), or `25` for an internal relay. |
| `SMTP_FROM_EMAIL` | The sender address, for example `sudodocs@example.com`. |
| `SMTP_USERNAME`, `SMTP_PASSWORD` | Only if your server needs a login. |

An internal relay without a login works. A password is never sent to a server that offers no TLS: sending then fails, and the worker's log says why.

Mail is used for sign-up confirmation, password resets, invitations, review notices and licence reminders.

## TLS and DNS

- Point the app name (`host`) and the sites wildcard (`*.sitesDomain`) at your ingress.
- Set `tls.enabled: true`. Give `tls.secretName` a certificate for both names, or leave it empty to let your ingress or certificate manager provide them.
- Sign-in only works over HTTPS.

## What SudoDocs connects to

SudoDocs makes outbound calls only to the services you connect:

| Service | When |
|---|---|
| Your AI provider | Every AI tool, and search. |
| GitHub | Repositories, pull requests and site builds. |
| Jira, Slack, Confluence, SharePoint | Only if you connect them. |
| Sites your documents link to | Only if **Check outside web links** is on (Team docs), or when a site health check reads outside links. |

It never calls SudoDocs, sends no usage data, and its pages load no fonts or scripts from other servers. One exception on the server side: if someone enters a website during [Guided setup](../saas-guide/user/guided-setup.md#your-website), the installation reads that site and may copy its free Google Fonts. A support bundle or usage report leaves only when you download and send it yourself.
