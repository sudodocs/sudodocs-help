---
title: Connect Jira and Slack
description: Connect Jira to draft docs and changelog items from tickets, and Slack to send review notices, from Admin > Connections.
---

# Connect Jira and Slack

*In Public docs. For administrators. Team docs connects Jira, Confluence and SharePoint: see [Team docs](../team/index.md).*

Jira and Slack are under **Services** on **Admin > Connections**. Each shows whether it is connected, with **Connect** or **Manage**. GitHub is connected in the same page: see [Connections](connect-repos.md).

## Connect Jira

Jira lets SudoDocs create docs from tickets: Docflows suggestions from tickets moved to Done, and Jira items in the [Changelog](../user/release-composer.md).

1. On **Admin > Connections**, under **Services**, click **Connect** next to Jira.
2. Enter a **Name** (for example "Company Jira").
3. Fill in the Jira details:
   * **Jira address**: your full address, for example `https://company.atlassian.net`.
   * **Account email**: the email of the account SudoDocs uses. A service account is best.
   * **API token**: an Atlassian API token, not a password.
4. Optional: enter the date the token ends in **Expires on**. SudoDocs reminds you before it does.
5. Click **Connect**.

Then add the webhook in Jira so ticket events reach SudoDocs:

1. Click **Manage** on Jira and copy the **Webhook URL** and the **Webhook secret**.
2. In Jira, create a webhook with that address and enter the secret. SudoDocs refuses Jira events that do not carry the secret.

## Connect Slack

Slack lets SudoDocs send review notices to a channel, and lets people send draft notes to the Changelog from a conversation.

1. On **Admin > Connections**, under **Services**, click **Connect** next to Slack.
2. Enter the credentials from your Slack app:
   * **Bot user OAuth token**: starts with `xoxb-`.
   * **Signing secret**: in your app's credentials.
3. Optional: enter **Expires on**.
4. Click **Connect**.

Once connected, the service shows **Connected**.

## Disconnect a service

**Manage** > **Disconnect**, then confirm. Docflows and notices that use it stop working; nothing already created is deleted.

## See Also

* [CLI Tasks → Connect Services](../../cli-guide/admin/integrations.md): connect Jira or Slack from a script.
