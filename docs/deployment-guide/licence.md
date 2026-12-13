---
title: Licence and the installation console
description: Licence states and reminders, loading and renewing a licence, the usage report and the support bundle.
---

# Licence and the installation console

*On-premises installations.*

The licence is a signed file from SudoDocs. It names your organization, the seats, the modes (Public docs, Team docs or both) and the period. It is checked offline: the installation never calls SudoDocs to check it.

You can rename the organization after the licence is loaded: the installation remembers which organization the licence matched, and a renewal with the old name still works.

## Licence states

| State | What happens |
|---|---|
| **Active** | Everything works. |
| **Ending** | Everything works. Administrators get a reminder by mail 60, 30, 7 and 0 days before the end, and a notice in the app. |
| **Grace** | The licence has ended. Everything still works for 90 days; then the installation becomes read-only. |
| **Read-only** | People can read, search and export, but not change anything. Background jobs and checks stop. Published sites keep serving. |

The installation is also read-only when no licence is loaded, when the licence starts later, when it no longer checks, or for an organization other than the one the licence names. Load a valid licence to leave read-only: nothing is lost.

## The installation console

The console is at `https://<host>/ops/licence`. Only the people who run the installation can open it: customer accounts, even administrators, cannot. Create a console account inside a web pod:

```bash
kubectl -n sudodocs exec deploy/sd-web -c web -- flask --app app ops create-operator --email you@example.com --base-url https://sudodocs.example.com
```

It prints a one-time setup link, valid for 60 minutes. Signing in to the console always needs a password and an authenticator code.

The **Licence** page shows:

- **This installation**: the **Instance id**, the **State**, the **Licence number**, **Customer**, **Organization**, **Seats** (in use of total) and **Period**.
- **Load a licence**: choose the file and click **Load licence**. It is checked, then applied at once.
- **Licence history**: every load, with when, by whom and the result.
- **Reports**: **Download usage report** and **Download support bundle**. They hold counts and error lines only, never names, documents or content.

## Renew

1. Download the usage report from the console.
2. Send it to your contact at SudoDocs.
3. Load the new licence file you receive.

## Export

While read-only, an administrator can still export everything as zip files. Signed in as an administrator, open:

- `https://<host>/export/public-docs` while in Public docs, for what SudoDocs stores for Public docs;
- `https://<host>/team/export` while in Team docs, for Team docs (see [what the Team export holds](../saas-guide/team/admin/read-only-export.md#export-team-docs)).

Your documents and pages also stay in your own repositories.
