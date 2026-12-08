# Connections

*In Public docs. For administrators. Team docs: see [Team docs commands](../team/admin.md#connections).*

CLI equivalents of [Connections](../../saas-guide/admin/connect-repos.md). All commands are admin-only, same as the page.

## GitHub connections

Connect GitHub once, then add repositories from the connection. The SudoDocs GitHub App is installed in the browser (**Connect GitHub**); a token can be added here:

```bash
sudodocs admin connections list                                  # every connection, its kind, status and repositories
sudodocs admin connections add-token --name "Docs bot" --token github_pat_xxx --expires-on 2027-06-30
sudodocs admin connections add-token --name "Docs bot" --from-gh  # use the token from `gh auth token`
sudodocs admin connections repos 3                               # what connection 3 can see
sudodocs admin connections check 3                               # ask GitHub whether it still works
sudodocs admin connections replace-token 3 --token github_pat_yyy  # its repositories use the new token at once
sudodocs admin connections delete 3                              # only when no repository uses it
```

`--expires-on` (YYYY-MM-DD) is optional and turns on the expiry reminders.

## List repositories

```bash
sudodocs admin integrations list
```

## Add a repository

```bash
sudodocs admin integrations create --repo-type documentation --connection 3 --repo acme/docs
sudodocs admin integrations create --repo-type code --connection 3 --repo acme/api --branch develop
```

| Option | Required | Description |
|---|---|---|
| `--repo-type` | Yes | `documentation`, `code` or `web`. |
| `--connection` | For a repository | The GitHub connection, from `admin connections list`. |
| `--repo` | For a repository | `owner/name`, from what the connection can see. |
| `--branch` | No | The branch to read. The default branch if left out. |
| `--name` | No | A name to show. |
| `--web` | For `web` | The website's address. |

## Add a public website

```bash
sudodocs admin integrations create --repo-type web --web https://docs.example.com
```

SudoDocs looks for an `/llms.txt` file or a `sitemap.xml` to discover pages.

## Sync a Repository (RAG)

```bash
sudodocs sync --integration-id 42
```

This is the same action as **Sync now** on **Admin > Connections**. The command blocks until the sync completes or fails, then prints what it read and, on Basic and the trial, what it cost.

Find `--integration-id` via `sudodocs admin integrations list`.

## See a Docs Repository's Layout

```bash
sudodocs admin integrations docs-profile 3
sudodocs admin integrations docs-profile 3 --image-dir static/img/screens
sudodocs admin integrations docs-profile 3 --use-detected
```

Shows what SudoDocs learned about a documentation repository when it synced: the docs framework, where images live, how pages reference them and how files are named. `--image-dir` makes Docflows save screenshots in another folder; `--use-detected` goes back to the detected one. `--json` prints everything. Admin-only. CLI equivalent of [What SudoDocs Learns About a Docs Repository](../../saas-guide/admin/connect-repos.md#what-sudodocs-learns-about-a-docs-repository). API: `GET` or `POST /api/v1/admin/integrations/<id>/docs-profile` with `{"image_dir": "..."}`.

## Cancel a Running Sync

```bash
sudodocs admin jobs cancel <job_id>
```

Same as clicking the **Stop Sync** button that appears next to an in-progress sync's progress bar on the dashboard. The job ID is printed by `sudodocs sync` while it's running (`Waiting for SudoDocs worker (Job: ...)`).

## Keep in Sync and Docs Branch

```bash
sudodocs admin integrations keep-in-sync 42 --mode on-change
sudodocs admin integrations keep-in-sync 42 --mode schedule --every 168
sudodocs admin integrations keep-in-sync 42 --mode manual
sudodocs admin integrations keep-in-sync 42 --docs-branch develop
sudodocs admin integrations keep-in-sync 42 --default-branch
```

Sets when SudoDocs re-reads a repository (`on-change`, `schedule` every `--every` hours, default 24, or `manual`) and, for a documentation repository, the branch it reads, checks and opens pull requests into. See [Keep in Sync](../../saas-guide/admin/connect-repos.md#keep-in-sync) and [Docs Branch](../../saas-guide/admin/connect-repos.md#docs-branch). `sudodocs admin integrations list` shows each repository's sync status and setting. The older `sudodocs admin integrations sync-schedule 42 --hours 24` still works: with `--hours` it sets a schedule, without it **Only when I click Sync**.

API: `POST /api/v1/admin/integrations/<id>/keep-in-sync` with `sync_mode` (`on_change`, `schedule`, `manual`), `sync_frequency_hours` and `docs_branch` (`""` for the default branch). `GET /api/v1/admin/integrations` includes a `sync` summary for each repository; `GET /api/v1/admin/status` includes each repository's `sync` state.

SudoDocs checks the token with GitHub before saving and prints its type, account, and expiry, plus a warning if access is missing - see [Add a GitHub token](../../saas-guide/admin/connect-repos.md#add-a-github-token).

The one-click **Connect with GitHub** flow needs a browser - use the dashboard for it.

## Check a Token Without Saving It

```bash
sudodocs admin integrations verify-token --token "github_pat_..." --repo-url "https://github.com/org/repo.git"
sudodocs admin integrations verify-token --from-gh
```

Prints the token's type, the GitHub account it belongs to, its expiry, and whether it can access the repository.

## Replace a Token

```bash
sudodocs admin connections replace-token 3 --token "github_pat_yyyyyyyyyyyyyyyyyyyy" --expires-on 2027-06-30
sudodocs admin connections replace-token 3 --from-gh
```

The token belongs to the connection, not to each repository: every repository on connection 3 uses the new token at once. See [Expiry and Reconnect](../../saas-guide/admin/connect-repos.md#expiry-and-reconnect).

> **Note**: `--from-gh` and `verify-token` need a recent `sudodocs-cli`. Upgrade with `pip install --upgrade sudodocs-cli`.

## Delete a Repository or a Connection

```bash
sudodocs admin integrations delete 42
sudodocs admin connections delete 3   # only when no repository uses it
```

Looking for webhook credentials or Screenshot Settings? Those are covered in [Docflows](doc-drift.md), matching where [Configure Webhooks and Screenshot Settings for Docflows](../../saas-guide/admin/doc-drift.md) puts them on the dashboard.
