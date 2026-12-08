# Manage Users and Roles

*Both modes. For administrators.*

:::note[On-premises]
On an on-premises installation the licence sets the number of seats; there are no seats to buy. See [Licence](../../deployment-guide/licence.md).
:::

Manage team access and role-based permissions for your SudoDocs organization.

## User Roles

SudoDocs utilizes Role-Based Access Control (RBAC) to secure your documentation environments. 

* **System Administrator** (shown as **Administrator**): Full access to repository integrations, Single Sign-On (SSO) configurations, and global knowledge base settings.
* **Writer**: Access to workspaces, release dashboards, and the Doc Assistant.
* **Walkthrough Auditor** (shown as **Auditor**): Works only in [Capture](../user/capture.md): can view and edit captures, generate voiceovers, and export video. Lands on Capture after signing in, and doesn't get the other tools. Writers can do all of this too.
* **Reviewer**: Reads and comments on the items they are invited to; not a seat. Writers invite reviewers from an item (see [Reviews](../user/reviews.md)).
* **Pending**: The default state for new users awaiting admin approval.

## Access to each mode

Besides their role, each person has a level in **Public docs** and in **Team docs**: **Writer**, **Reviewer** or **None**. Set it when you invite them, or later with **Change access** on the **Team** tab. See [Give people access to Team docs](../team/admin/access.md).

## Invite a Team Member

Seat limits are determined by your active subscription plan.

1. Open **Admin** in the left menu, then **Users**.
2. Click **Invite User** (the **Invite New Member** dialog).
3. Enter the user's email address, assign a role (Writer, Walkthrough Auditor, or System Administrator), and choose their level in **Public docs** and **Team docs** (Reviewer or Writer in at least one mode).
4. Click **Invite**.

The invitee gets an email with a link. They can join with **Continue with Google** or by creating a SudoDocs password - see [Accept an Invitation](../user/sign-in.md#accept-an-invitation).

If the email already belongs to a SudoDocs account, that person is added to your organization right away - no invitation to accept.

> **Note**: The number of available seats depends on your subscription plan. Check the **Team seats and credits** card on **Admin > Users**.

## Update User Roles

1.  Locate the member in the team table (**Organization Team**).
2.  Click **Change role** on their row, choose the new role and confirm. The change applies immediately - if the user is signed in, on their next click.

Other System Administrators' roles can't be changed from this list, and they can't be removed here.

## See How Members Sign In

The **Sign-in** column shows, for each member:

* **2FA on**: they use two-factor authentication.
* **2FA pending**: two-factor is required for them (System Administrators, or everyone under your [sign-in policy](#set-the-sign-in-policy)) but not set up yet. They're asked to set it up at their next password sign-in.
* **Disabled**: they can't sign in until you enable them.
* **Last**: the date and method of their last sign-in (Password, Google, SSO, or Email link).

## Manage a Member's Sign-In

Click **Manage sign-in** in a member's row (the **Sign-in actions** dialog) and choose an action. Each one asks you to confirm first.

| Action | What happens |
|---|---|
| **Send password reset** | Emails them a link to choose a new password. Also how a Google-only member gets a password. |
| **Reset two-factor** | Removes their authenticator and recovery codes, for example after they lose their phone. If two-factor is required for them, they set it up again at their next password sign-in. |
| **Sign out everywhere** | Ends every session they have, on every device. |
| **Disable account** | Signs them out now and blocks sign-in until you choose **Enable account**. Their seat, role, and work are kept. |

You can't use these on your own account - use [Profile and security](../user/profile-security.md) instead.

## Set the Sign-In Policy

The **Sign-in policy** card on **Admin > Users** controls how members of your organization sign in:

* **Email and password**, **Google**, **Company SSO**: the methods members may use. Clear a box to turn that method off; anyone who tries it is told which methods are allowed.
* **Require two-factor for everyone (password sign-ins)**: extends the two-factor requirement from administrators to every member.

Save the policy.

> **Note**: System Administrators always need two-factor authentication for password sign-ins, whatever the policy says. Google and SSO sign-ins don't ask for a SudoDocs code, because Google or your identity provider handles that step.

## Expand Seat Limits

Each paid plan includes a number of seats and can add more, up to 100 in total. Basic has one seat and cannot add seats. See [Plan and billing](plans.md#add-seats).

1. Open **Admin > Users**.
2. Under **Team seats and credits**, click **Add seats**, choose how many, and continue.
3. Complete the checkout process via Paddle to immediately increase your user limit.

## Cancel a Pending Invitation

If you invited someone by mistake, or plans changed before they accepted:

1. Locate the invitation in the team table, where it shows as pending.
2. Click **Cancel invitation**.

This frees up the seat the invitation was holding.

## Remove a User

To revoke access, remove the user from your organization directly - no need to contact support:

1. Locate the member in the team table (**Organization Team**).
2. Click **Remove** on their row.
3. Confirm the removal.

The user keeps their SudoDocs account (so re-inviting the same email later works normally) but immediately loses access to your organization - including in any browser where they're signed in, and any API keys they'd generated. You can't remove yourself this way - sign out instead, or have another administrator remove you.

If single sign-on is enabled for your domain, also remove the user from your identity provider to prevent them from being re-provisioned automatically the next time they sign in.

See [CLI Tasks → Users](../../cli-guide/admin/users.md) for the command-line equivalent of every action on this page.