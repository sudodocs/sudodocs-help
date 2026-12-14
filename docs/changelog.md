---
title: Changelog
description: Product updates to SudoDocs in December 2026, newest release first.
---

# Changelog

What's new in SudoDocs in **December 2026**, newest release first. SudoDocs updates for everyone at once, so there's nothing to install - except the CLI, which says how to upgrade. For earlier months, see [Past Changelogs](changelog-archive/index.md).

## December 8, 2026 {#2026-12-08}

### Plans

- **New plans.** Basic stays free. The paid plans are Public and Professional. Each comes monthly or yearly, with extra seats when you need them. A new organization starts with a 14-day trial of the paid features. See [Plan and billing](saas-guide/admin/plans.md) and [pricing](https://sudodocs.com/#pricing).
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

- **New commands.** `sudodocs admin connections ...` manages connections, and `sudodocs admin doc-team-roles` is now `sudodocs admin roles`. Upgrade with `pip install --upgrade sudodocs-cli`. See [Connections](cli-guide/admin/connect-repos.md).

### Improvements

- **Capture embed links carry a key.** Embed links now include a key, and **Replace embed link** gives a capture a new one. See [Sharing and Embedding](saas-guide/user/capture.md#sharing-and-embedding).
- **Times in your time zone.** Dates and times show in your own time zone.
- **Scanned pages are read.** Scanned pages and pictures of text in attachments are read before the AI works with them, and a Doc Assistant chat is saved from its first message. See [Doc Assistant](saas-guide/user/chat.md).
- **A Jira webhook needs its secret.** Copy the **Webhook secret** from **Manage** on Jira and enter it in your Jira webhook; SudoDocs refuses Jira events without it. See [Connect Jira and Slack](saas-guide/admin/integrations.md).
