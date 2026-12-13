# Team docs: User Tasks

*In Team docs. Public docs: see [CLI User Tasks](../user/index.md).*

Command-line equivalents of [Team docs User Tasks](../../saas-guide/team/user/index.md). Every Team command starts with `sudodocs team`, and your API key acts as you, so you need access to Team docs. Install and log in first: [Getting Started](../getting-started.md). These commands need `sudodocs-cli` 1.5.0 or later.

Numbers in the examples are the IDs the list commands print. Most list commands take `--json`. Commands that exit `1` on a problem are marked **for CI**.

## Documents

See [Documents](../../saas-guide/team/user/documents.md).

```bash
sudodocs team documents                                # every document; --state and --type to filter
sudodocs team documents show 31
sudodocs team documents add --type hld --title "Payment retries" --repo 12 --code-repo 14 --covers src/payments/retry
sudodocs team documents add --type hld --title "Payment retries" --repo 12 --code-repo 14 --draft --notes "Exponential backoff, max 5"
sudodocs team documents find --repo 12                 # add documents the repository already holds
sudodocs team documents set 31 --state built --covers src/payments
```

`documents add` opens a change on the Team repository; nothing is merged. `documents find` adds files whose front matter names a document type.

## Plan documents from code

See [Plan documents from code](../../saas-guide/team/user/new-documents.md#plan-documents-from-code).

```bash
sudodocs team plan start --repo 12 --code-repo 14 --folder services/payments
sudodocs team plan                                     # the plan
sudodocs team plan add 7 --type runbook --title "Payments on-call" --covers services/payments
sudodocs team plan remove 7 2                          # remove item 2
sudodocs team plan draft 7                             # create every document of the plan in one change and draft them
```

## Import pages

```bash
sudodocs team import offered confluence                # pages you can bring in
sudodocs team import pages confluence 123456 123457 --repo 12 --folder imported --type hld
sudodocs team import file spec.docx --repo 12 --type hld --format md
sudodocs team import changes confluence 31             # take back what was edited on the page there
```

See [Import pages](../../saas-guide/team/user/new-documents.md#import-pages).

## Verify and Impact view

See [Verify](../../saas-guide/team/user/verify.md).

```bash
sudodocs team verify 31 32                             # waits; exits 1 if one is Outdated (for CI)
sudodocs team verify 31 --no-wait
sudodocs team report 88                                # one report, as JSON
sudodocs team impact estimate 88                       # ask the AI for its estimates
sudodocs team impact show 88
sudodocs team impact decide 88 4 0 confirmed           # confirmed, rejected or clear
```

## Drift, health and Triage

See [Drift and Triage](../../saas-guide/team/user/drift-and-triage.md).

```bash
sudodocs team check-now                                # look for drift now
sudodocs team health                                   # broken links, missing sections, no owner, not checked lately
sudodocs team health --run                             # check first, then show
sudodocs team triage                                   # items waiting for a decision; --filed for the filed ones
sudodocs team triage file 61 --impact update --owner 42 --release 3 --note "Retry limits changed" --changelog "Retries now stop after 5 attempts"
sudodocs team triage reopen 61
```

`--impact` is `update`, `none` or `defer`.


## Releases

See [Releases](../../saas-guide/team/user/releases.md).

```bash
sudodocs team releases
sudodocs team releases add --name "2.4" --date 2027-03-01 --freeze 2027-02-20
sudodocs team releases edit 3 --publish-on 2027-03-01 --publish-changelog --require-verified
sudodocs team releases tag 3 31 32 40                  # exactly these documents belong to it
sudodocs team releases readiness 3                     # exits 1 while something blocks it (for CI)
sudodocs team releases released 3                      # --undo to take it back
```

In `releases edit`, dates take `none` to clear them; what you leave out stays as it is.

## Changelog

See [Changelog](../../saas-guide/team/user/changelog.md).

```bash
sudodocs team changelog show 3
sudodocs team changelog add 3 "Retries now stop after 5 attempts" --link https://yourco.atlassian.net/browse/PAY-120
sudodocs team changelog draft 3 --title "Release 2.4" --format md
sudodocs team changelog download 9 -o release-2.4.md
```

## API specs

See [API specs](../../saas-guide/team/user/api-specs.md).

```bash
sudodocs team specs
sudodocs team specs add --name "Payments API" --repo 14 --path openapi/payments.yaml --branch main
sudodocs team specs check                              # every spec, or name some IDs
sudodocs team specs findings --release 3               # where documents and specs disagree; exits 1 if any (for CI)
```

## Diagrams

See [Diagrams](../../saas-guide/team/user/diagrams.md).

```bash
sudodocs team diagrams
sudodocs team diagrams check 17 --repo 14              # leave out --repo to read the last result
sudodocs team diagrams fix 17 suggest                  # suggest, apply or discard
sudodocs team diagrams draw --kind c4context --title "Payments context" --repo 14 --folder services/payments
```

`--kind` is a Mermaid type such as `flowchart`, `sequence`, `er`, `c4context` or `c4component`, or a PlantUML type such as `puml-component` or `puml-deployment` (when PlantUML is available).

## Review

```bash
sudodocs team review 31                                # open the document's review
sudodocs team review show 31
```

See [Reviews and merge stay in SudoDocs](../../saas-guide/team/user/writing.md#reviews-and-merge-stay-in-sudodocs).

## Publish to Confluence or SharePoint

See [Publishing](../../saas-guide/team/user/publishing.md).

```bash
sudodocs team publish --to confluence 31 32
sudodocs team publish --to sharepoint                  # with no IDs, shows the documents' state there
```

## Stop a job

```bash
sudodocs team job-stop <job-id>                        # a Team job you started
```

## Use it in CI

```bash
sudodocs team verify 31 32 || exit 1
sudodocs team specs findings --release 3 || exit 1
sudodocs team releases readiness 3 || exit 1
```
