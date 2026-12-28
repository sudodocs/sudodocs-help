# Documentation Gap Analysis

## Scope
Compares features in sudodocs-app, sudodocs-desktop, and sudodocs-server
against the sudodocs-help documentation site.

## Current Help Site Coverage
- Cloud guide (renamed from saas-guide): 48 pages (admin, user, publish)
- CLI guide: 22 pages (admin, user) — now under cloud/ subdirectory
- Deployment guide: 9 pages (install, config, operate, etc.)
- Server guide: copy of cloud (not yet adapted)
- Desktop guide: copy of cloud (not yet adapted)

## Identified Gaps

### 1. Server Edition (sudodocs-server) — Not Documented
The deployment guide covers install/configure/operate, but there is no
server-guide content covering:
- Server-specific admin: PAT-based GitHub connections (no GitHub App)
- Licence upload/renewal (`flask ops licence` / Admin > Organization > Server)
- Single-tenant: one organization per installation
- Server settings: SMTP, hosting, Redis, Google OAuth (already in config.md)
- No billing/plans/Paddle (SaaS-only features removed)
- No operator console (SaaS-only)
- No outreach/prospects (SaaS-only)
- CLI: `sudodocs-server` entry point (not `sudodocs`)
- Default base URL must be configured (no SaaS default)

### 2. Desktop (sudodocs-desktop) — Not Documented
No desktop-specific documentation exists. Missing:
- Installation (Docker Compose, standalone app)
- Local SQLite database (no PostgreSQL/Redis required)
- Local code folders (`SUDODOCS_LOCAL_ROOTS`)
- Export: Markdown/HTML zip, Word
- Mixed document plans (`doc_plan.start_mixed`)
- 69 document types + 13 delivery roles (Desktop has all 69 types)
- No GitHub App, no billing, no multi-org
- CLI: `sudodocs-desktop` entry point
- 69 types tagged code/tickets/outline

### 3. Desktop-Specific Features Not in Cloud Guide
- `docs` group in CLI (1.7.0)
- Static export / Publish menu
- Pause/cancel for document drafting
- Pinned comments
- Style learning from existing docs
- Spec form check
- System sound notifications

### 4. Features in App Not Documented in Help
- Guided setup wizard (7 steps) — partially documented
- Automations (Docs health report, Triage reader feedback) — page exists
  but may need updates for removed /automations route
- Capture extension 1.3.1 — documented but store images regenerated
- Look and feel (Black/Cyan, Hanken Grotesk) — not documented
- Home page designer (block-based studio) — partially documented
- Hosted docs (SudoDocs-held repositories) — not documented
- Docflows navigation (nav_insert) — not documented
- Push to source from Docflows — not documented

### 5. CLI Guide Gaps
- Server CLI (`sudodocs-server`) entry point not documented
- Desktop CLI (`sudodocs-desktop`) entry point not documented
- `admin server` commands (licence upload, settings) not documented
- `docs` group commands (Desktop) not documented

### 6. Deployment Guide Gaps
- Chrome extension on-prem configuration (PR #47 addresses this)
- Docker Compose for Desktop (not covered)
- Licence upload for on-prem (partially covered in licence.md)

### 7. Removed/Changed Features Needing Doc Updates
- Automations page removed (moved to Site health + Readers tab) — PR #42
  addresses this
- "Public Docs" renamed to "Product Docs" — help PR #43 merged
- Team docs removed entirely — help PR #39 merged
- GitHub App removed from server — not yet documented

## Priority Order
1. Server guide content (adapt from cloud, strip SaaS-only)
2. Desktop guide content (adapt from cloud, add Desktop specifics)
3. CLI guide split (server/desktop command reference)
4. Feature gaps (guided setup, automations, hosted docs, etc.)
5. Removed/changed feature doc updates

## Status
DRAFT — analysis only, no changes made.
