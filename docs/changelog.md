---
title: Changelog
description: Product updates to SudoDocs in December 2026, newest release first.
---

# Changelog

What's new in SudoDocs in **December 2026**, newest release first. SudoDocs updates for everyone at once, so there's nothing to install - except the CLI, which says how to upgrade. For earlier months, see [Past Changelogs](changelog-archive/index.md).

## December DD, 2026 {#2026-12-dd}

### Team docs

- **A second mode for your engineering documents.** Team docs holds the documents your engineering team keeps for itself: designs, architecture decisions, runbooks, requirements and more. It sits beside Public docs, with its own left menu, repositories and access, and you switch between the two at the top of the page. See [Team docs](saas-guide/team/index.md).
- **Documents checked against the code.** **Verify** compares what a document says with the code it covers and marks it **Verified** or **Outdated**, with a report and an **Impact view** of what a code change touches. Documents are also checked by themselves when the code changes. See [Verify](saas-guide/team/user/verify.md).
- **Start documents from the code.** Draft a single document from a type's template, plan a set of documents from a code repository, find the documents a repository already holds, or import pages from Confluence, SharePoint, Word or Markdown. See [New documents](saas-guide/team/user/new-documents.md).
- **Triage, releases and a changelog.** Drift lands in **Triage** for a decision, releases show which documents are ready, and each release gets its own changelog, which can take issues from a Jira filter. See [Drift and Triage](saas-guide/team/user/drift-and-triage.md), [Releases](saas-guide/team/user/releases.md) and [Changelog](saas-guide/team/user/changelog.md).
- **Publish to Confluence or SharePoint.** Send documents to the pages your team already reads, and take back edits made there. See [Publishing](saas-guide/team/user/publishing.md).
- **Diagrams and API specs that follow the code.** Check a diagram or an API spec against the code and fix it with a suggestion. Diagrams can be drawn from the code. See [Diagrams](saas-guide/team/user/diagrams.md) and [API specs](saas-guide/team/user/api-specs.md).
- **Move work between the modes.** **Change mode** moves a diagram, capture, chat, API spec or Helm chart from one mode to the other. A document or page moves with two pull requests that your team merges. See [Change mode](saas-guide/team/user/change-mode.md).
- **Set it up for your organization.** Administrators give each person a level in each mode, choose the document types and their templates, set delivery roles, and decide when documents are checked and whether a pull request check warns or blocks. See [Team docs: Admin Tasks](saas-guide/team/admin/index.md).

### Plans

- **New plans.** Basic stays free. The paid plans are Public, for public docs; Team, for Team docs; and Professional, with both. Each comes monthly or yearly, with extra seats when you need them. A new organization starts with a 14-day trial of the paid features. See [Plan and billing](saas-guide/admin/plans.md) and [pricing](https://sudodocs.com/#pricing).
- **Your own AI provider on every paid plan.** Paid plans run on the AI provider you connect, and include single sign-on, SAML, SCIM, the CLI and the API. AI credits apply only to Basic and the trial. See [AI provider](saas-guide/admin/llm-provider.md).

### Public docs

- **One Connections page.** Connect GitHub once, with the SudoDocs GitHub App or a token, then add repositories from the connection. Each connection shows when it expires and has **Reconnect**. See [Connections](saas-guide/admin/connect-repos.md).
- **Diagram engines.** The diagram library draws with Mermaid (now including C4 and architecture diagrams), PlantUML and BPMN, and you can import a diagram file. See [Diagrams](saas-guide/user/diagrams.md#engines-and-kinds).
- **Comments in Author mode.** Comments appear on the lines they are about; reply, resolve or defer each one. **Update from** brings newer commits of the base branch into your change. See [Comments](saas-guide/user/author-mode.md#comments) and [Keep up with the base branch](saas-guide/user/author-mode.md#keep-up-with-the-base-branch).
- **Export analytics and guide Ask AI.** On a paid plan, **Export CSV** on a site's **Analytics** tab downloads the counts, and Ask AI takes optional **Instructions** for its tone and topics. See [Analytics](saas-guide/publish/analytics.md) and [Ask AI](saas-guide/publish/ask-ai.md#turn-it-on).
- **Your reviews in one place.** **Your reviews** lists what was asked of you, what you asked of others and what is done. See [Your reviews](saas-guide/user/reviews.md#your-reviews).
- **Doc Team Roles is now Roles.** Same page, under **Admin**. The **Board** is now a tab of **Triage**. See [Roles](saas-guide/admin/doc-team-roles.md) and [Use the Board](saas-guide/user/dashboards.md#use-the-board).

### On-premises

- **Run SudoDocs on your own Kubernetes cluster.** A new **Deployment Guide** covers the requirements, the install, storage and databases, mail, the licence and day-to-day operation. See [Deployment Guide](deployment-guide/index.md).

### CLI

- **New commands.** `sudodocs team ...` covers Team docs, `sudodocs admin connections ...` manages connections, and `sudodocs admin doc-team-roles` is now `sudodocs admin roles`. Upgrade with `pip install --upgrade sudodocs-cli`. See [Team docs: User Tasks](cli-guide/team/user.md), [Team docs: Admin Tasks](cli-guide/team/admin.md) and [Connections](cli-guide/admin/connect-repos.md).

### Improvements

- **Capture embed links carry a key.** Embed links now include a key, and **Replace embed link** gives a capture a new one. Captures in Team docs have no public address. See [Sharing and Embedding](saas-guide/user/capture.md#sharing-and-embedding).
- **Times in your time zone.** Dates and times show in your own time zone.
- **Scanned pages are read.** Scanned pages and pictures of text in attachments are read before the AI works with them, and a Doc Assistant chat is saved from its first message. See [Doc Assistant](saas-guide/user/chat.md).
- **A Jira webhook needs its secret.** Copy the **Webhook secret** from **Manage** on Jira and enter it in your Jira webhook; SudoDocs refuses Jira events without it. See [Connect Jira and Slack](saas-guide/admin/integrations.md).
