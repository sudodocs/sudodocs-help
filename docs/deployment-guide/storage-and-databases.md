---
title: Storage and databases
description: Use your own PostgreSQL with separate owner and runtime roles, optionally Redis, and an S3-compatible object store instead of a shared volume.
---

# Storage and databases

*On-premises installations.*

## Your own PostgreSQL (recommended)

Use PostgreSQL 15 or newer with the **pgvector** extension.

1. Create the database, for example `sudodocs`.
2. As a superuser, create the extension in it: `CREATE EXTENSION vector;`
3. Create two roles:
   - an **owner** role that owns the database and its tables. SudoDocs uses it only at start-up, to create and update tables and their access rules;
   - a **runtime** role that owns nothing. SudoDocs uses it for everything else, so the database itself keeps each organization's rows apart.
4. In `values.yaml`:

```yaml
postgres:
  bundled: false
  external:
    host: postgres.example.com
    port: 5432
    database: sudodocs
    user: sudodocs_app          # the runtime role
    password: "<password>"
    sslmode: prefer
    owner:
      user: sudodocs_owner      # the owner role
      password: "<password>"
```

At start-up the web app's log says that row-level security is enforced for the runtime role, with the number of tables. If you give only one role, SudoDocs still works, and keeps organizations apart in the application only.

To keep passwords out of the values file, put the connection strings in a Secret you manage: set `existingSecret` (with `DATABASE_URL`) and, for the owner role, `ownerInExistingSecret: true` with `DATABASE_OWNER_URL` in the same Secret. See [Operate](operate.md#what-the-chart-creates).

## Your own Redis (optional)

Redis 7 or newer, only when you use background jobs beyond the app's in-process worker:

```yaml
redis:
  bundled: false
  external:
    url: redis://redis.example.com:6379/0
```

Without Redis the worker still runs site builds, diagrams and conversions inside the app process itself; Redis is needed only when jobs are queued through a separate worker process. Enable or disable it in `values.yaml` under `redis.bundled` / `redis.external`.

## Files: a shared volume or object storage

SudoDocs keeps screenshots, recordings, uploads and published sites as files.

**A shared volume** (the default) needs a storage class that supports ReadWriteMany: set `files.storageClass` and `files.size`, or `files.existingClaim` for a claim you made.

**An S3-compatible object store** needs no shared volume:

1. Create one private bucket.
2. In `values.yaml`:

```yaml
files:
  type: s3
  s3:
    bucket: sudodocs-files
    endpoint: https://minio.example.com   # empty for AWS S3
    region: us-east-1
    addressing: path                      # path for MinIO and Ceph, virtual for AWS
    accessKeyId: "<key id>"
    secretAccessKey: "<secret>"
```

Or put `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY` in your own Secret. Back the bucket up with your object store's tools. Tested with MinIO; Ceph and AWS S3 follow the same settings.
