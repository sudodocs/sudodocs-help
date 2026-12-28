# Help Docs Segregation Plan

## Current State

The help site (`sudodocs-help`) currently has three doc sections:

| Section | Path | Purpose |
|---|---|---|
| SaaS Guide | `docs/saas-guide/` | SudoDocs Cloud (SaaS) user and admin docs |
| CLI Guide | `docs/cli-guide/` | CLI reference for all commands |
| Deployment Guide | `docs/deployment-guide/` | On-prem (Server Edition) install and operate |

## Problem

Three products now exist:
1. **SudoDocs Cloud (SaaS)** — `sudodocs-app`
2. **SudoDocs Server Edition (on-prem)** — `sudodocs-server`
3. **SudoDocs Desktop** — `sudodocs-desktop`

The help site structure doesn't clearly separate them. The CLI guide mixes SaaS and
server commands. The deployment guide is Server Edition only. Desktop has no docs
section at all.

## Recommended Structure

```
docs/
├── cloud-guide/          (renamed from saas-guide/)
│   ├── overview.md
│   ├── admin/...
│   ├── user/...
│   └── publish/...
├── server-guide/         (new: Server Edition user + admin docs)
│   ├── overview.md
│   ├── admin/...
│   ├── user/...
│   └── publish/...
├── desktop-guide/        (new: Desktop user docs)
│   ├── overview.md
│   ├── user/...
│   └── publish/...
├── cli-guide/            (split by product)
│   ├── cloud/            (SaaS CLI)
│   ├── server/           (Server CLI)
│   └── desktop/          (Desktop CLI)
├── deployment-guide/     (keep: Server Edition install/operate)
└── changelog.md
```

## Segregation Steps

### Phase 1: Rename saas-guide → cloud-guide
- Rename directory `docs/saas-guide/` → `docs/cloud-guide/`
- Update all sidebar references in `sidebars.js`
- Update `sudodocs.json` footer links
- Update `docusaurus.config.js` if needed

### Phase 2: Create server-guide/
- Copy `cloud-guide/` as starting point
- Remove SaaS-only features: billing/plans, Paddle, operator console, outreach
- Add Server Edition specifics: PAT-based GitHub connections, licence upload,
  server settings (SMTP, hosting, Redis, Google OAuth), single-tenant
- CLI commands reference `sudodocs-server` instead of `sudodocs`

### Phase 3: Create desktop-guide/
- Copy relevant subset of cloud-guide (no multi-org, no billing, no publishing
  to cloud sites, no operator console)
- Add Desktop specifics: local SQLite, standalone app, export (Markdown/HTML/Word),
  local code folders, mixed document plans
- CLI commands reference `sudodocs-desktop`

### Phase 4: Split cli-guide/
- `cli-guide/cloud/` — SaaS CLI (`sudodocs`)
- `cli-guide/server/` — Server CLI (`sudodocs-server`)
- `cli-guide/desktop/` — Desktop CLI (`sudodocs-desktop`)

### Phase 5: Update sidebars.js and docusaurus config
- Three separate sidebars or one with product tabs
- Navbar tabs: Cloud, Server, Desktop, CLI, Deployment, Changelog

## Notes
- The deployment-guide/ stays as-is (Server Edition install/operate)
- The changelog.md stays shared (one changelog for all products)
- Help PRs go through the normal PR process (main is protected)
- No Changelog entry until release

## Status
DRAFT — awaiting approval before implementation.
