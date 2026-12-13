# Getting Started

The `sudodocs` CLI and its underlying Headless API let you do everything in the [Admin Tasks](admin/index.md) and [User Tasks](user/index.md) sections of this guide from a terminal, a script, or a CI/CD pipeline instead of the dashboard. This page covers the setup that applies no matter which of those tasks you're scripting.

*Both modes.* Public docs commands are under [Public Docs](admin/index.md); Team docs commands start with `sudodocs team` and are under [Team Docs](team/admin.md).

**The CLI and the API come with every paid plan** (see [Plan and billing](../saas-guide/admin/plans.md)). Use them to force a repository sync right after a deploy, replace a token from a secrets-rotation job, invite a new hire from your HR system, keep your style guide in version control, or stop a release in CI while a Team document is outdated, without opening a browser.

## Install the CLI

```bash
pip install sudodocs-cli
```

Verify it installed correctly:

```bash
sudodocs --help
```

Already installed? Upgrade to get new commands. Version 1.5.0 or later is needed for:

* Team docs ([User Tasks](team/user.md) and [Admin Tasks](team/admin.md), `sudodocs team ...`).
* [Connections](admin/connect-repos.md) (`sudodocs admin connections ...`) and [Roles](admin/doc-team-roles.md) (`sudodocs admin roles ...`).
* [Scheduled fixes for a site](user/health.md) (`sudodocs publish healing`), and AI-written introductions and descriptions in the [converter](user/converter.md) (`sudodocs convert --ai`).

In 1.5.0, `admin roles` replaces `admin doc-team-roles`, and `admin connections` replaces `admin integrations update-token` and the sign-in options of `admin integrations create`. `health add --daily` is removed. Update any scripts that use them.

Version 1.4.0 or later is needed for:

* Your API spec list and dependency locations (`sudodocs admin api-specs specs`, `deps`, `check`), [API Readiness](user/api-readiness.md) scans (`sudodocs api-scan run`, `show`, `fix`, `download`) and [Incoming API changes](user/release-composer.md#incoming-api-changes) (`sudodocs api-changes ...`).

Version 1.2.0 or later is needed for:

* [Releases](user/releases.md) (`sudodocs releases ...`) and [work items](user/items.md) (`sudodocs items ...`), including approving and dismissing Docflows suggestions.
* The [dashboard](user/items.md#dashboard) (`sudodocs dashboard`, `--mine`) and `sudodocs mywork`.
* Opening a pull request from an API scan (`sudodocs api-scan open-pr`; `--all-specs` needs 1.4.0), and a capture's zoom setting (`sudodocs capture zoom`).
* `sudodocs admin status`, the screenshot style and recipes (`sudodocs admin kb screenshot-style`, `screenshot-recipes`), and a repository's page index and docs layout (`sudodocs admin integrations page-index`, `docs-profile`).

The sign-in management commands under `sudodocs admin users`, the GitHub token checks under `sudodocs admin integrations`, and `sudodocs admin api-specs` need version 1.1.0 or later:

```bash
pip install --upgrade sudodocs-cli
pip show sudodocs-cli   # shows the installed version
```

## Log In

```bash
sudodocs login
```

This opens your browser to approve the login (the same device-authorization flow GitHub's or Claude's own CLI uses) and saves a personal API key to `~/.sudodocs/credentials.json`. If you aren't signed in to SudoDocs in that browser, you sign in first with whatever method you normally use - password (plus two-factor code, if it's on), Google, or company SSO. See [Sign In and Create an Account](../saas-guide/user/sign-in.md). Like every other CLI/API action, logging in requires your organization to be on a paid plan or the trial - `sudodocs login` fails with an upgrade message otherwise.

```bash
sudodocs whoami   # confirm who you're logged in as, and which org/plan
sudodocs logout   # remove the saved credential
```

## Configure

Beyond `sudodocs login`, the CLI also reads its API key and base URL from environment variables or a `sudodocs.yaml` file in your project's working directory - useful for CI, where there's no browser to approve a device login:

```yaml
# sudodocs.yaml
api_key: sudo_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx   # prefer SUDODOCS_API_KEY instead, see below
base_url: https://api.sudodocs.com
integration_id: 42   # required only for `sudodocs docflow` - find this via `sudodocs admin integrations webhook <id>`
```

`sudodocs.yaml` is meant to stay out of version control - prefer environment variables for the key itself, generated with [`sudodocs admin api-keys create`](admin/settings.md#generate-an-api-key) (or from **Admin > Organization**):

```bash
export SUDODOCS_API_KEY="sudo_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
export SUDODOCS_BASE_URL="https://api.sudodocs.com"   # optional, this is the default
```

If no API key is found by any of these methods, every command exits immediately with `Error: Not logged in. Run \`sudodocs login\`, or set SUDODOCS_API_KEY / add api_key to sudodocs.yaml.`

## Command Structure

Commands are grouped by who can run them, mirroring the two sections this page sits alongside:

* **Top-level commands** (`sync`, `convert`, `docflow`, `style-guide`, `release-notes`) - available to any doc-team member (Writer or System Administrator), same as the corresponding dashboard feature. These back the [User Tasks](user/index.md) pages. [Capture](../saas-guide/user/capture.md) has no CLI equivalent - it's a browser-first tool (Chrome extension plus dashboard) with no terminal-friendly workflow.
* **`sudodocs admin ...`** - require the System Administrator role, same as the Admin pages they mirror. Running an admin command as a Writer fails with `Error: This action requires a System Administrator.`, the same 403 the API returns. These back the [Admin Tasks](admin/index.md) pages.

Every command that kicks off AI work (`sync`, `convert`, `docflow`, `admin kb auto-learn`) blocks and prints progress until the job completes or fails, polling the same job-status endpoint the dashboard's own progress bars use.

Not every dashboard feature has a CLI equivalent yet - anything that's fundamentally a review/editing workflow (editing in Docflows' Review & Push, the Doc Assistant chat, running an API Readiness scan, recording a capture) is a browser-first experience without a CLI wrapper today. Some pieces of those tools do have commands - opening a pull request from an API scan, and a capture's zoom setting - see [CLI Tasks](user/items.md). Writing and reviewing pages ([`sudodocs edit`](user/edit.md)), Publish ([`sudodocs publish`](user/publish.md)), reviews, Site health, Capture and diagram libraries have their own commands. To read a Docflows suggestion's changes from a terminal, use [`sudodocs items diff docflows`](user/items.md#see-a-docflows-suggestions-changes).
