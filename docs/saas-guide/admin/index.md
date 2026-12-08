# Admin Tasks in Public docs

*In Public docs. For administrators.*

How a System Administrator sets up Public docs: the repositories, the knowledge base, the roles and the rules for published sites. The Admin pages appear in the left menu in this order.

* [Connections](connect-repos.md): Connect GitHub repositories (with **Connect with GitHub** or a token) and public websites, and sync them.
* [Knowledge Base](kb-config.md): Configure the knowledge base and style guide SudoDocs writes to.
* [Roles](doc-team-roles.md): Customize what the Information Architect, Technical Writer and Editor each prioritize and check for, with sample instructions.
* [Site rules](publish-admin.md): What Writers may change on published sites, and the publishing policy.

Also for administrators in Public docs:

* [Connect Jira and Slack](integrations.md): Bring Jira tickets and Slack messages into the Changelog, and send notices to Slack.
* [Configure the Docflows webhook](doc-drift.md): Connect GitHub so merged pull requests start Docflows suggestions.
* [API Specs](api-specs.md): Set where your OpenAPI specs live and which style rules check them.

## Shared with Team docs

These Admin pages are the same in both modes: see **Your organization** in the menu on the left.

* [Overview](overview.md): How much of SudoDocs is set up, the next step, seats and AI credits, and repository health. Opens first.
* [AI provider](llm-provider.md): Connect your own AI provider for text and for embeddings.
* [Single sign-on](sso-setup.md): Sign in to SudoDocs with OpenID Connect, or with [SAML and SCIM](sso-saml-scim.md).
* [Users](users.md): Invite and remove members, assign roles, manage members' sign-in and two-factor, and set the sign-in policy.
* [Organization](settings.md): Your plan, API keys, and deleting the organization.
* [Plan and billing](plans.md): Start a trial, choose or change a plan, add seats, cancel.

Your own password and two-factor settings are on [Profile and security](../user/profile-security.md), not in Admin.

Every task above, and most [User Tasks](../user/index.md) too, has a scriptable equivalent on a paid plan: see the [CLI Guide](../../cli-guide/getting-started.md) to automate them from the command line or CI/CD pipelines instead of the dashboard.
