---
title: Plan and billing
description: Start a trial, choose or change a plan, add seats, cancel, and what happens to Team docs when a plan ends. AI credits on Basic and the trial.
---

# Plan and billing

*Both modes. For administrators.*

This page covers the tasks: starting, changing and ending a plan. What each plan includes and what it costs is on the [pricing page on sudodocs.com](https://sudodocs.com/#pricing).

## The plans in short

| Plan | What it is for |
|---|---|
| **Basic** | Free and permanent. One seat. Uses SudoDocs' AI through monthly credits. |
| **Public** | [Public docs](../publish/index.md): publish docs sites, Author mode, API specs and the Converter. |
| **Team** | [Team docs](../team/index.md): engineering documents checked against your code, with Triage and releases. |
| **Professional** | Everything in Public and Team. |

Every paid plan comes monthly or yearly, includes a number of seats, and can add more. Every paid plan uses your organization's [own AI provider](llm-provider.md) and includes single sign-on, SAML, SCIM, audit export, the CLI and the API.

An on-premises installation has no plans or billing: its licence sets the seats and the modes. See the [Deployment Guide](../../deployment-guide/index.md).

## The free trial

A new organization starts a **14-day trial** with no card. The trial shows the paid features, with two seats and SudoDocs' AI through credits. Single sign-on is not in the trial.

One trial is given per company email domain. If someone from your company already used it, a new organization starts on Basic instead, and the sign-up page says so.

When the trial ends, the organization moves to **Basic** by itself. Nothing is deleted. Team docs becomes [read-only](#when-a-plan-ends) until you choose a plan with Team docs.

## Choose a plan

1. Click **Upgrade** at the top of any page, or **Choose a plan** on a locked item. Locked items carry a **Paid plan** tag.
2. Pick **Monthly** or **Yearly**.
3. Click **Choose** on the plan you want. You go to the secure payment page; payments are handled by Paddle.

Receipts, invoices and payment notices come from Paddle by email.

## Change the plan or the billing period

1. Open **Admin > Organization**.
2. Click **Change plan**.
3. Choose **Monthly** or **Yearly**, then **Switch to** the plan you want.

The change takes effect at once. Paddle charges or credits the difference. Extra seats you bought move to the new billing period with the plan; if one cannot move, the page says so and you can press the switch again without being charged twice.

## Add seats

Each paid plan includes seats. Reviewers comment and approve and need no seat.

1. Open **Admin > Users**.
2. On **Team seats and credits**, click **Add seats**.
3. Choose how many and confirm.

Seats bought on a yearly plan are billed yearly. See [Users](users.md#expand-seat-limits).

## Cancel

1. Open **Admin > Organization**.
2. Click **Cancel subscription** and confirm.

You keep the plan until the end of the billing period. Then the organization moves to Basic and features above the Basic limits stop. Refunds follow the [Refund Policy](https://sudodocs.com/refund). Cancelling is only possible in the app, not from the CLI.

If a payment fails, the plan shows **Past due** and keeps working while Paddle retries.

## When a plan ends

- **Public docs**: published sites stay online. Sites beyond the Basic limit (the newest ones) stop rebuilding, and settings above the Basic limits stop applying at the next build. A protected site stays protected until you turn protection off.
- **Team docs**: becomes **read-only**. Everyone can still open, search and read every document, and an administrator can **Export Team docs** from the notice at the top of the page. Choose a plan with Team docs to edit again.

## AI credits (Basic and the trial only)

Basic and the trial use SudoDocs' AI. Each AI action uses credits from the organization's allowance: Basic gets 100 credits a month, the trial 100 for its 14 days. Free checks (links, rules, validation) use no credits.

- A tool that uses credits shows the cost before it runs.
- A step that fails gives its credits back.
- Your credits are in the user menu, and on **Admin > Overview** and **Admin > Users**.
- When credits run out, AI actions stop until the next month; everything else keeps working.

Paid plans have no credits: AI runs on your own provider, which bills you directly.
