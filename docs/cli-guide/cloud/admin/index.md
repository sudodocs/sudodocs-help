# CLI Admin Tasks

*For administrators.*

Command-line equivalents of every [SaaS Guide → Admin Tasks](../../../cloud-guide/admin/index.md) page - same settings, same effect, triggered from a terminal, a script, or a CI/CD pipeline instead of the dashboard. All commands here require the System Administrator role, same as the dashboard pages they mirror. See [Getting Started](../getting-started.md) first if you haven't installed or logged in to the CLI yet.

| Dashboard page | CLI equivalent |
|---|---|
| [Overview](../../../cloud-guide/admin/overview.md) | [Admin Status](#admin-status) |
| [Connections](../../../cloud-guide/admin/connect-repos.md) | [Connections](connect-repos.md) |
| [Configure Docflows Webhook](../../../cloud-guide/admin/doc-drift.md) | [Docflows](doc-drift.md) |
| [Knowledge Base](../../../cloud-guide/admin/kb-config.md) | [Knowledge Base](kb-config.md) |
| [API Specs](../../../cloud-guide/admin/api-specs.md) | [API Specs](api-specs.md) |
| [Roles](../../../cloud-guide/admin/doc-team-roles.md) | [Roles](doc-team-roles.md) |
| [Users](../../../cloud-guide/admin/users.md) | [Users](users.md) |
| [Connect Services](../../../cloud-guide/admin/integrations.md) | [Connect Services](integrations.md) |
| [Security & SSO](../../../cloud-guide/admin/sso-setup.md) | [Security & SSO](sso-setup.md) |
| [Provider](../../../cloud-guide/admin/llm-provider.md) | [Provider](llm-provider.md) |
| [Organization](../../../cloud-guide/admin/settings.md) | [Organization](settings.md) |
| [Publishing policy](../../../cloud-guide/admin/publish-admin.md) | [Publishing policy commands](publish-admin.md) |

## Admin Status

```bash
sudodocs admin status
sudodocs admin status --json
```

Prints the same setup progress as the Admin [Overview](../../../cloud-guide/admin/overview.md): how many setup steps are done, the next step, each step's status (done, built-in, to do, or not on your plan), seats and, on Basic and the trial, AI credits, and any repository whose access needs fixing. `--json` prints everything. API: `GET /api/v1/admin/status`.
