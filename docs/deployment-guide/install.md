---
title: Install
description: Install SudoDocs on Kubernetes with Helm - the values file, the first start, the first organization, the installation id and the licence.
---

# Install

*On-premises installations.*

The commands below use the namespace `sudodocs` and the Helm release name `sd`. Change them if you like; the names of what the chart creates follow the release name (for example `sd-web`).

## 1. Write a values file

Create `values.yaml`. A minimal production file:

```yaml
image:
  app: registry.example.com/sudodocs-app
  sites: registry.example.com/sudodocs-sites
  tag: "<version>"
  pullSecrets: []            # add your registry secret if it needs one

host: sudodocs.example.com   # the app
sitesDomain: docs.example.com # published sites are <name>.docs.example.com

tls:
  enabled: true
  secretName: sudodocs-tls   # a certificate for the host and *.sitesDomain; empty lets your ingress decide

ingress:
  className: nginx

files:
  type: volume               # or s3: see Storage and databases
  storageClass: nfs-client   # a ReadWriteMany storage class
  size: 50Gi

postgres:
  bundled: false             # see Storage and databases
  external:
    host: postgres.example.com
    database: sudodocs
    user: sudodocs_app
    password: "<password>"

redis:
  bundled: false
  external:
    url: redis://redis.example.com:6379/0

env:
  SMTP_HOST: mail.example.com
  SMTP_PORT: "587"
  SMTP_FROM_EMAIL: sudodocs@example.com
```

Redis is optional: omit `redis` (and `redis.external`) entirely to run jobs in-process instead of through Redis. When Redis is enabled, `REDIS_URL` is read from your Secret (see [Operate](operate.md#what-the-chart-creates)).

For a trial, leave `postgres` and `redis` out: the chart then runs its own. The other settings are described in [Storage and databases](storage-and-databases.md), [Mail and network](mail-and-network.md) and [Operate](operate.md#what-the-chart-creates).

## 2. Install the chart

```bash
helm install sd ./sudodocs -n sudodocs --create-namespace -f values.yaml
kubectl -n sudodocs get pods -w
```

The first start creates the database tables; it takes about a minute. Point DNS for the app name and the sites wildcard at your ingress.

## 3. Get the installation id and your licence

Every installation has its own id. Print it:

```bash
kubectl -n sudodocs exec deploy/sd-web -c web -- python licensing.py instance-id
```

Send the id to your contact at SudoDocs, with the name of your organization as you will create it. You receive a licence file.

## 4. Create the first organization

Open `https://sudodocs.example.com/signup` and create the organization the licence names. The person who signs up is its first administrator. Administrators set up two-factor authentication at their first sign-in.

## 5. Load the licence

```bash
kubectl -n sudodocs cp licence.json <web pod>:/tmp/licence.json
kubectl -n sudodocs exec deploy/sd-web -c web -- python licensing.py load /tmp/licence.json
kubectl -n sudodocs exec deploy/sd-web -c web -- python licensing.py status
```

`status` must say `active`. You can also load it from the installation console: see [Licence and the installation console](licence.md).

Until a licence is loaded, the installation is read-only.

## 6. Connect your AI provider, then GitHub

Sign in as the administrator:

1. **Admin > AI provider**: connect your provider for text and for embeddings. See [AI provider](../cloud-guide/admin/llm-provider.md). The on-premises package has no SudoDocs AI.
2. **Admin > Connections**: connect GitHub. See [Connections](../cloud-guide/admin/connect-repos.md). A site build needs a GitHub connection, even for a public repository.
3. Invite your team: [Users](../cloud-guide/admin/users.md). The licence sets how many seats there are.

From here, the [Guides](../cloud-guide/overview.md) apply as they are.

## 7. Back up the secrets

The chart generates the keys SudoDocs encrypts with and keeps them in a Secret. Back it up now: see [Operate](operate.md#back-up). Without it, every stored token (GitHub, Jira, AI keys) is unreadable after a restore.

## Alternative: Docker Compose (demo or small installations)

For a demo or a small installation, run the web app, worker and (optionally) Redis with Docker Compose instead of Helm.

### 1. Write a `.env` file

Copy the variables below into `.env` and fill in real values. `.env` is read by `docker-compose.yml` and is gitignored - never commit it.

```bash
# Required
DATABASE_URL=postgresql://sudodocs_app:password@localhost:5432/sudodocs
SECRET_KEY=$(python3 -c "import secrets; print(secrets.token_urlsafe(48))")
ENCRYPTION_KEY=$(python3 -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())")
CRON_SECRET=$(python3 -c "import secrets; print(secrets.token_urlsafe(40))")

# Optional: Redis. Leave REDIS_URL unset to run jobs in-process instead of through Redis.
# REDIS_URL=redis://localhost:6379/0

# Optional: email
SMTP_HOST=mail.example.com
SMTP_PORT=587
SMTP_USERNAME=
SMTP_PASSWORD=
SMTP_FROM_EMAIL=sudodocs@example.com
SMTP_SECURITY=starttls

# Optional: AI provider
GEMINI_API_KEY=

# Optional: GitHub connection
SUDODOCS_GH_APP_ID=
SUDODOCS_GH_APP_SLUG=
SUDODOCS_GH_APP_PRIVATE_KEY=
SUDODOCS_GH_APP_CLIENT_ID=
SUDODOCS_GH_APP_CLIENT_SECRET=
SUDODOCS_GH_APP_WEBHOOK_SECRET=
```

Generate `ENCRYPTION_KEY` once and back it up: without it every stored token is unreadable after a restore.

### 2. Start the services

```bash
docker compose up -d
```

This starts the web app on port 8080 and the worker. Redis starts too; remove the `redis` service from `docker-compose.yml` (and unset `REDIS_URL`) to run jobs in-process.

The first start creates the database tables and takes about a minute.

### 3. Get the installation id and your licence

```bash
docker compose exec web python licensing.py instance-id
```

Send the id to your contact at SudoDocs, with the name of your organization as you will create it. You receive a licence file.

### 4. Create the first organization

Open `http://localhost:8080/signup` and create the organization the licence names. The person who signs up is its first administrator. Administrators set up two-factor authentication at their first sign-in.

### 5. Load the licence

```bash
docker compose cp licence.json sudodocs-web:/tmp/licence.json
docker compose exec web python licensing.py load /tmp/licence.json
docker compose exec web python licensing.py status
```

`status` must say `active`. You can also load it from the installation console: see [Licence and the installation console](licence.md).

Until a licence is loaded, the installation is read-only.

### 6. Connect your AI provider, then GitHub

Sign in as the administrator:

1. **Admin > AI provider**: connect your provider for text and for embeddings (see the SudoDocs Cloud help). The on-premises package has no SudoDocs AI.
2. **Admin > Connections**: connect GitHub (see the SudoDocs Cloud help). A site build needs a GitHub connection, even for a public repository.
3. Invite your team: Users (see the SudoDocs Cloud help). The licence sets how many seats there are.

From here, the [SudoDocs Cloud feature guides](https://docs.sudodocs.com/docs/cloud-guide/overview.md) apply as they are.
