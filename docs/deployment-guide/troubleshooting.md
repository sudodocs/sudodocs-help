---
title: Troubleshooting
description: Known limits of the on-premises package and what to do about common problems.
---

# Troubleshooting

*On-premises installations.*

## Common problems

| Problem | What to do |
|---|---|
| Nobody can sign in | Sign-in needs HTTPS. Set `tls.enabled: true` and open the app over `https://`. |
| A new organization never gets its confirmation mail | Check the `SMTP_` settings and the worker's log. A server that offers no TLS is never sent a password. See [Mail and network](mail-and-network.md). |
| Everything is read-only | Check the licence state in the installation console. Load a licence for the organization it names. See [Licence](licence.md). |
| AI tools do not run | Connect one in **Admin > AI provider**. The on-premises package has no SudoDocs AI. |
| A site build fails before it starts | Add a GitHub connection in **Admin > Connections**; builds need one, even for a public repository. |
| Pods fail to start with an exec format error | The images were built for another processor. Use amd64 images on amd64 nodes, arm64 on ARM nodes. |
| Files volume cannot be mounted | The storage class must support ReadWriteMany, or switch to object storage. See [Storage and databases](storage-and-databases.md). |
| Published sites do not open | Check that the wildcard DNS record for `*.sitesDomain` points at the ingress and the certificate covers it. |

On the very first start of an empty database, the log shows one error about a missing plan column while the licence is applied before the tables exist. It does not come back.

## Ask for help

Download the support bundle from the installation console (**Reports > Download support bundle**) and send it to your contact at SudoDocs. It holds counts and error lines only, never names, documents or content.

## Known limits

- Not tried yet: OpenShift, an air-gapped registry, a GitHub Enterprise Server address.
- Builds need an outbound route to GitHub.
