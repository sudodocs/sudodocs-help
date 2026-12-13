# Team docs: Admin Tasks

*In Team docs. For administrators. Public docs: see [CLI Admin Tasks](../admin/index.md).*

Command-line equivalents of [Team docs Admin Tasks](../../saas-guide/team/admin/index.md). Every Team command starts with `sudodocs team`. Your API key acts as you, so you need access to Team docs, and the commands on this page also need the administrator role. Install and log in first: [Getting Started](../getting-started.md). These commands need `sudodocs-cli` 1.5.0 or later.

Most list commands take `--json` for scripts.

## Connections

Team docs has its own connections, separate from Public docs. See [Connections](../../saas-guide/team/admin/connections.md).

```bash
sudodocs team connections                              # list them
sudodocs team connections add-token --name "Team bot" --token github_pat_xxx --expires-on 2027-06-30
sudodocs team connections add-token --name "Team bot" --from-gh
sudodocs team connections repos 5                      # what connection 5 can see
sudodocs team connections delete 5
```

Connect Confluence, Jira or SharePoint. The token or client secret is asked for (hidden) or read from standard input with `--secret-stdin`; it is never taken from the command line:

```bash
sudodocs team connections service confluence --address https://yourco.atlassian.net --email docs@yourco.com --expires-on 2027-06-30
sudodocs team connections service jira --address https://yourco.atlassian.net --email docs@yourco.com
sudodocs team connections service sharepoint --address https://yourco.sharepoint.com/sites/eng --tenant <tenant> --client-id <client-id>
sudodocs team connections service-remove confluence    # pages already published stay where they are
```

## Repositories

Add a repository from a connection and say what it holds: Team documents (`internal_docs`) or code (`code`).

```bash
sudodocs team repos                                    # list them
sudodocs team repos add --connection 5 --repo yourco/eng-docs --holds internal_docs --branch main
sudodocs team repos add --connection 5 --repo yourco/payments --holds code
sudodocs team repos sync 12                            # read it again now
sudodocs team repos delete 12
```

## Settings

The organization's rules for Team docs. See [Settings](../../saas-guide/team/admin/settings.md).

```bash
sudodocs team settings                                 # show every setting
sudodocs team settings set writers_create 0
sudodocs team settings set pr_check block              # warn, block or off
sudodocs team settings set check_daily 1
sudodocs team settings set check_hour 6                # hour of the daily check, 0-23, in UTC
```

A switch takes `1` or `0`. The switches are `writers_create`, `scheduled_checks`, `copy_public`, `require_verified`, `tag_new`, `check_on_change`, `check_daily`, `check_at_freeze` and `check_links`.

## Document types

See [Document types](../../saas-guide/team/admin/document-types.md).

```bash
sudodocs team types                                    # every type; --group to filter
sudodocs team types show runbook
sudodocs team types add --name "Incident review" --group Operations --writer devops-engineer --reviewer software-engineer \
  --check partial --section "Summary" --section "Timeline" --section "Actions"
sudodocs team types disable adr
sudodocs team types enable adr
sudodocs team types template runbook runbook.md        # a Markdown file whose ## headings are the required sections
sudodocs team types template runbook --reset
sudodocs team types skill runbook runbook-skill.md     # the instructions AI drafting follows for this type
sudodocs team types skill runbook --reset
sudodocs team types delete incident-review
```

`--writer` and `--reviewer` take delivery role keys (`sudodocs team roles`). `--check` is `full`, `partial`, `traceability` or `none`; see [Document types](../../saas-guide/team/admin/document-types.md) for what each does.

## Delivery roles

Delivery roles suggest owners and reviewers; they change nothing a person may do. See [Roles](../../saas-guide/team/admin/roles.md).

```bash
sudodocs team roles                                    # the roles
sudodocs team roles show solution-architect
sudodocs team roles skill solution-architect architect-skill.md
sudodocs team roles skill solution-architect --reset
sudodocs team roles people                             # who works in Team docs, with their role
sudodocs team roles person 42 solution-architect
sudodocs team roles person 42 --none
```

## Changelog settings

```bash
sudodocs team changelog settings                       # show
sudodocs team changelog settings set --jql 'project = PAY AND fixVersion = "2.4"' --auto-jira
sudodocs team changelog settings set --places confluence,sharepoint
```

What you leave out stays as it is. See [Changelog](../../saas-guide/team/user/changelog.md).
