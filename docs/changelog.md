---
title: Changelog
description: Product updates to SudoDocs, newest release first. SudoDocs Public Beta is the first release.
---

# Changelog

What's new in SudoDocs, newest release first. SudoDocs updates for everyone at once, so there's nothing to install - except the CLI, which says how to upgrade.

## SudoDocs Public Beta (December 16, 2026) {#2026-12-16}

SudoDocs Public Beta is the first public release of SudoDocs: a docs platform that writes your documentation from your code, keeps it current as your code changes, and publishes it as a fast, searchable, AI-ready docs site. Your documentation stays in your own GitHub repository, and you review every change before it ships. SudoDocs never merges for you.

SudoDocs is free during the beta. For plans and pricing, see [sudodocs.com](https://sudodocs.com/#pricing).

### Get started

- **Guided setup.** Answer a few questions about your goal, repositories, what to write and your writing style, then start your first build. A new organization starts with a 14-day trial of the paid features. See [Guided setup](cloud-guide/user/guided-setup.md).
- **Two ways to start.** Write docs from your code if you have none, or keep an existing documentation repository current. See [Write from scratch or maintain existing docs](cloud-guide/user/two-ways.md).
- **Connections.** Connect GitHub once, with the SudoDocs GitHub App or a token, then pick your repositories. Connect Jira and Slack too. Each connection shows when it expires and has **Reconnect**. See [Connections](cloud-guide/admin/connect-repos.md).
- **Sign in your way.** Use a password, Google or company single sign-on, with two-factor authentication. See [Sign In and Create an Account](cloud-guide/user/sign-in.md).

### Write docs

- **Start from code.** Draft a user guide, an admin guide, a command-line reference, an API reference or an SDK reference from your code. SudoDocs checks the facts, shows a private preview of the whole site and sends one pull request. See [Start from code](cloud-guide/user/start-from-code.md).
- **Author mode.** Write and edit pages in SudoDocs with a live preview, AI tools, checks, comments and review, on a work branch of your repository. See [Author mode](cloud-guide/user/author-mode.md).
- **Docflows.** Get documentation suggestions from pull requests and Jira tickets, review them and push them to your docs. See [Docflows](cloud-guide/user/doc-drift.md).
- **Changelog.** Collect every release's notes from Docflows, Slack and Jira, draft them and push them to your docs. See [Changelog](cloud-guide/user/release-composer.md).
- **Capture.** Turn a live product into a click-through walkthrough, a recording or an annotated screenshot with the Chrome extension, then embed it in your docs. See [Capture](cloud-guide/user/capture.md).
- **Diagrams.** Keep diagrams in one library: Mermaid (including C4 and architecture), PlantUML and BPMN. Draw them from a description or a visual builder and insert them into pages. See [Diagrams](cloud-guide/user/diagrams.md).
- **Converter.** Build reference pages from OpenAPI and Helm files with no AI needed, and convert between documentation formats. See [Converter](cloud-guide/user/converter.md).
- **Doc Assistant.** Ask questions about your code and your docs. See [Doc Assistant](cloud-guide/user/chat.md).
- **Reviews.** Ask colleagues and outside reviewers to review diagrams, captures, release notes, Docflows suggestions and API scans, with comments, @mentions and verdicts. See [Reviews](cloud-guide/user/reviews.md).
- **Releases and dashboards.** Follow your work and your team's, release by release. See [Releases](cloud-guide/user/releases.md).

### API specs and Helm charts

- **API Readiness.** Check OpenAPI specs, one large spec or many team specs across repositories, and draft release notes for API changes. See [API Readiness](cloud-guide/user/api-readiness.md).
- **Helm charts.** Register a chart, check it, write missing value descriptions with AI and publish a Helm reference. See [Helm charts](cloud-guide/publish/helm-charts.md).

### Publish

- **Hosted docs sites.** Turn a documentation repository into a hosted site with search, a light and dark switch, previews of pull requests and rollback to an earlier build. See [Publish your docs](cloud-guide/publish/index.md).
- **Your own tools.** Publish from many documentation tools and formats. See [Supported tools](cloud-guide/publish/supported-tools.md).
- **API reference.** Publish OpenAPI files as an interactive API reference, plus AsyncAPI and OpenRPC pages, one spec or many, with versions. See [API reference](cloud-guide/publish/api-reference.md).
- **Design Studio.** Pick a skin, colours, home page, navigation, header and footer in one screen with a live preview. See [Studio](cloud-guide/publish/studio.md).
- **Custom domains, versions and languages.** Serve docs on your own domain and publish several versions and translations. See [Domains](cloud-guide/publish/domains.md) and [Versions and languages](cloud-guide/publish/versions-languages.md).
- **AI-ready docs.** Every site comes with `llms.txt`, a Markdown copy of each page and an MCP server for AI tools. See [AI-ready docs](cloud-guide/publish/ai-ready.md).
- **Ask AI for readers.** Readers ask questions and get answers from your pages, with links to the sources. See [Ask AI](cloud-guide/publish/ask-ai.md).
- **Analytics.** See who reads your docs, what they search for and which pages fail them, without cookies. See [Analytics](cloud-guide/publish/analytics.md).
- **Private docs.** Protect a site, or some folders, with a password, single sign-on or your own login page. See [Protected docs](cloud-guide/publish/protected-docs.md).
- **Validate and site health.** Find broken links, missing descriptions and API problems before you publish, and check any public docs site for how well it works for people and AI agents. SudoDocs can prepare fixes as a pull request. See [Validate](cloud-guide/publish/validate.md) and [Site health](cloud-guide/publish/site-health.md).
- **Weekly reports.** Turn on a weekly docs health report and a weekly summary of reader feedback for each site. See [Weekly reports](cloud-guide/user/automations.md).

### For administrators

- **Users, roles and sign-in policy.** Invite people, give them a role, and set your organization's sign-in rules. See [Users](cloud-guide/admin/users.md) and [Roles](cloud-guide/admin/doc-team-roles.md).
- **SAML and SCIM.** Sign in with SAML 2.0 and create and remove users automatically with SCIM. See [SAML and SCIM](cloud-guide/admin/sso-saml-scim.md).
- **Your own AI provider.** Paid plans run on the AI provider you connect. See [AI provider](cloud-guide/admin/llm-provider.md).
- **Knowledge Base.** Every draft follows your style guide. See [Knowledge Base](cloud-guide/admin/kb-config.md).
- **Site settings.** Decide who may change site settings and which repositories Writers may edit. See [Publish settings](cloud-guide/admin/publish-admin.md).

### On-premises

- **Run SudoDocs on your own Kubernetes cluster.** The [Deployment Guide](deployment-guide/index.md) covers the requirements, the install, storage and databases, mail, the licence and day-to-day operation.

### CLI

- **Command line and API.** Run admin and writer tasks from a terminal or CI/CD pipeline. Install with `pip install sudodocs-cli`, or upgrade with `pip install --upgrade sudodocs-cli`. See [CLI & API](cli-guide/cloud/getting-started.md).
