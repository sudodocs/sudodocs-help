---
title: Operate
description: What the SudoDocs Helm chart creates, backing up and restoring, upgrading and rolling back, and scaling.
---

# Operate

*On-premises installations.*

## What the chart creates

| Part | What it does |
|---|---|
| **web** (2 replicas) | The app people use, and the API. |
| **worker** | Background jobs, and the scheduler (drift checks, reminders, connection checks). |
| **heavy** | Site builds, diagrams and conversions. Needs the most memory. |
| **sites** (2 replicas) | Serves the published sites, read-only. |
| PostgreSQL and Redis | Only when bundled. |
| One ingress | The app name and the sites wildcard. |
| One Secret (`<release>-secrets`) | The generated keys and the connection strings. |
| The files volume | When `files.type` is `volume`. |

The Secret and the files volume are kept when the release is removed. Every pod runs as a non-root user with every capability dropped.

To manage the Secret yourself, set `existingSecret` to a Secret with the keys `SECRET_KEY`, `ENCRYPTION_KEY` (a Fernet key), `CRON_SECRET`, `DATABASE_URL`, and `REDIS_URL` only when Redis is enabled, and optionally `DATABASE_OWNER_URL`, `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY`.

Change the number of pods under `replicas:` and their memory under `resources:` in `values.yaml`. The diagram and conversion tools run a headless browser without its own sandbox (`chromiumNoSandbox: true`), because most clusters do not allow it; the container stays non-root with no extra privileges. Leave it on unless you know your cluster supports the browser's sandbox.

## Back up

Back up these three together:

1. **The database**: with your database's tools, or for the bundled one:

   ```bash
   kubectl -n sudodocs exec sd-postgres-0 -- pg_dump -U sudodocs -Fc sudodocs > sudodocs.dump
   ```

2. **The files**: everything on the files volume, or the bucket with your object store's tools.
3. **The Secret**:

   ```bash
   kubectl -n sudodocs get secret sd-secrets -o yaml > sudodocs-secrets.yaml
   ```

   Keep it somewhere safe. **Without `ENCRYPTION_KEY`, every stored token (GitHub, Jira, AI keys) is unreadable.**

## Restore

1. Scale `web`, `worker`, `heavy` and `sites` to 0.
2. Recreate the database and restore it with `pg_restore --no-owner`.
3. Put the files back, and the Secret if it was lost.
4. Scale them up again.

Everyone signs in again. The licence, organizations, documents, sites and diagrams come back.

## Upgrade

1. Take a backup.
2. Push the new images to your registry.
3. Run:

   ```bash
   helm upgrade sd ./sudodocs -n sudodocs -f values.yaml --set image.tag=<new version>
   ```

The generated keys stay as they are. Database changes are made by the new version at start-up and only add to what is there.

## Roll back

```bash
helm rollback sd -n sudodocs
```

Database changes only add to what is there, so rolling back keeps your data. If something went wrong with the data itself, restore the backup.
