# Organization

*Both modes. For administrators.*

:::note[On-premises]
On an on-premises installation there is no subscription: the card shows that the organization runs under the installation's licence. See [Licence](../../deployment-guide/licence.md).
:::

**Admin > Organization** lets System Administrators manage the organization's subscription and API keys, and delete the organization. It used to be called **Account**.

> **Note**: Your own name, password, and two-factor settings aren't here - they're on [Profile and security](../user/profile-security.md), in the menu under your initials.

## Subscription Management

This section provides a real-time overview of your current billing status (e.g., `ACTIVE`, `TRIALING`, `CANCELLED`). To change or cancel the plan, see [Plan and billing](plans.md).

* **Cancel Subscription**: If you are on a paid plan, you can initiate a cancellation from this menu.

> **Note**: Canceling your subscription does not immediately lock your account. You keep your plan until the end of the billing period. Then the organization moves to Basic and features above the Basic limits stop. See [Plan and billing](plans.md#when-a-plan-ends).

Basic and the trial run on SudoDocs' AI with credits. A paid plan runs on your own AI provider: see [AI provider](llm-provider.md).

> **Not available via CLI**: Cancelling a subscription and deleting an organization are both deliberately dashboard-only actions, given the blast radius of either one being scriptable.

## API Keys

The Organization tab also lets you generate API keys for the [SudoDocs CLI](../../cli-guide/getting-started.md) and its underlying Headless API, used for scripting doc syncs, spec conversions, and Docflows suggestions from CI/CD pipelines - see [CLI Tasks → Organization](../../cli-guide/admin/settings.md) for the command-line equivalent of everything on this page.

1. On the **Organization** tab, find the **API Keys** card.
2. Enter a name for the key (e.g., "CI Pipeline") and click **Generate New Key**.
3. Copy the key immediately - it is shown only once and cannot be retrieved again later.

> **Note**: Existing keys are listed with their name, prefix, and last-used time, but never their full value. Click **Revoke** next to a key to invalidate it immediately - anything using that key (CLI, CI job, script) stops working right away.

## Delete the Organization

**Delete organization** is a permanent, irreversible operation that completely erases your organization's footprint from SudoDocs:

* Your active Paddle billing subscription is immediately canceled.
* All synced Knowledge Graph data, vector embeddings, and cached code snippets are purged.
* All connected repository integrations and Slack/Jira webhook credentials are deleted.
* All generated documentation drafts, release notes, and OpenAPI configurations are destroyed.
* Every member loses access, and all user accounts and pending invitations associated with your organization are removed.

To delete the organization:

1. On the **Organization** tab, find the **Delete organization** card.
2. Type your organization's name, exactly as shown in the card, into the confirmation box. Capitals and extra spaces don't matter.
3. Click **Delete organization** and confirm. You're signed out immediately, and all data is wiped.
