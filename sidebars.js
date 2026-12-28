/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
// One sidebar per navbar tab: Guides (saasSidebar) and CLI & API (cliSidebar).
const sidebars = {
  // Guides: shared sections first, then Product Docs with its Admin and User tasks.
  saasSidebar: [
    'saas-guide/overview',
    {
      type: 'category',
      label: 'Get Started',
      collapsed: false,
      items: ['saas-guide/user/find-your-way', 'saas-guide/user/sign-in', 'saas-guide/user/guided-setup', 'saas-guide/user/profile-security'],
    },
    {
      type: 'category',
      label: 'Your organization',
      collapsed: true,
      items: [
        'saas-guide/admin/overview',
        'saas-guide/admin/users',
        'saas-guide/admin/llm-provider',
        'saas-guide/admin/ai-and-checks',
        'saas-guide/admin/sso-setup',
        'saas-guide/admin/sso-saml-scim',
        'saas-guide/admin/settings',
        'saas-guide/admin/plans',
      ],
    },
    {
      type: 'category',
      label: 'Product Docs',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Admin Tasks',
          collapsed: true,
          link: {type: 'doc', id: 'saas-guide/admin/index'},
          items: [
            'saas-guide/admin/connect-repos',
            'saas-guide/admin/kb-config',
            'saas-guide/admin/doc-team-roles',
            'saas-guide/admin/integrations',
            'saas-guide/admin/doc-drift',
            'saas-guide/admin/api-specs',
            'saas-guide/admin/publish-admin',
          ],
        },
        {
          type: 'category',
          label: 'User Tasks',
          collapsed: false,
          link: {type: 'doc', id: 'saas-guide/user/index'},
          // How a writer works: releases and your work first, then each tool (Docflows' two pages together).
          items: [
            'saas-guide/user/releases',
            'saas-guide/user/dashboards',
            'saas-guide/user/two-ways',
            'saas-guide/user/start-from-code',
            'saas-guide/user/author-mode',
            'saas-guide/user/reviews',
            'saas-guide/user/automations',
            'saas-guide/user/doc-drift',
            'saas-guide/user/assign-pr',
            'saas-guide/user/release-composer',
            'saas-guide/user/capture',
            'saas-guide/user/api-readiness',
            'saas-guide/user/diagrams',
            'saas-guide/user/converter',
            'saas-guide/user/chat',
          ],
        },
        {
          type: 'category',
          label: 'Publish',
          collapsed: true,
          link: {type: 'doc', id: 'saas-guide/publish/index'},
          items: [
            'saas-guide/publish/create-a-site',
            'saas-guide/publish/supported-tools',
            'saas-guide/publish/studio',
            'saas-guide/publish/design',
            'saas-guide/publish/navigation',
            'saas-guide/publish/versions-languages',
            'saas-guide/publish/api-reference',
            'saas-guide/publish/helm-charts',
            'saas-guide/publish/domains',
            'saas-guide/publish/validate',
            'saas-guide/publish/analytics',
            'saas-guide/publish/ask-ai',
            'saas-guide/publish/ai-ready',
            'saas-guide/publish/protected-docs',
            'saas-guide/publish/seo',
            'saas-guide/publish/site-health',
            'saas-guide/publish/site-health-healing',
            'saas-guide/publish/health-badge',
          ],
        },
      ],
    },
  ],

  // Deployment Guide: the on-premises package. Feature pages stay in the Guides and are shared with SudoDocs Cloud.
  deploySidebar: [
    'deployment-guide/index',
    'deployment-guide/requirements',
    'deployment-guide/install',
    'deployment-guide/configuration',
    'deployment-guide/storage-and-databases',
    'deployment-guide/mail-and-network',
    'deployment-guide/licence',
    'deployment-guide/operate',
    'deployment-guide/troubleshooting',
  ],

  cliSidebar: [
    'cli-guide/getting-started',
    {
      type: 'category',
      label: 'Product Docs',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Admin Tasks',
          collapsed: true,
          link: {type: 'doc', id: 'cli-guide/admin/index'},
          items: [
            'cli-guide/admin/connect-repos',
            'cli-guide/admin/doc-drift',
            'cli-guide/admin/kb-config',
            'cli-guide/admin/api-specs',
            'cli-guide/admin/doc-team-roles',
            'cli-guide/admin/users',
            'cli-guide/admin/integrations',
            'cli-guide/admin/sso-setup',
            'cli-guide/admin/publish-admin',
            'cli-guide/admin/llm-provider',
            'cli-guide/admin/settings',
          ],
        },
        {
          type: 'category',
          label: 'User Tasks',
          collapsed: false,
          link: {type: 'doc', id: 'cli-guide/user/index'},
          items: ['cli-guide/user/releases', 'cli-guide/user/items', 'cli-guide/user/release-composer', 'cli-guide/user/api-readiness', 'cli-guide/user/converter', 'cli-guide/user/publish', 'cli-guide/user/helm-charts', 'cli-guide/user/edit', 'cli-guide/user/reviews', 'cli-guide/user/health', 'cli-guide/user/capture-diagrams'],
        },
      ],
    },
  ],
};

module.exports = sidebars;
