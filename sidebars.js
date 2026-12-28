/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
// One sidebar per navbar tab: Guides (saasSidebar) and CLI & API (cliSidebar).
const sidebars = {
  // Guides: shared sections first, then Product Docs with its Admin and User tasks.
  saasSidebar: [
    'cloud-guide/overview',
    {
      type: 'category',
      label: 'Get Started',
      collapsed: false,
      items: ['cloud-guide/user/find-your-way', 'cloud-guide/user/sign-in', 'cloud-guide/user/guided-setup', 'cloud-guide/user/profile-security'],
    },
    {
      type: 'category',
      label: 'Your organization',
      collapsed: true,
      items: [
        'cloud-guide/admin/overview',
        'cloud-guide/admin/users',
        'cloud-guide/admin/llm-provider',
        'cloud-guide/admin/ai-and-checks',
        'cloud-guide/admin/sso-setup',
        'cloud-guide/admin/sso-saml-scim',
        'cloud-guide/admin/settings',
        'cloud-guide/admin/plans',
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
          link: {type: 'doc', id: 'cloud-guide/admin/index'},
          items: [
            'cloud-guide/admin/connect-repos',
            'cloud-guide/admin/kb-config',
            'cloud-guide/admin/doc-team-roles',
            'cloud-guide/admin/integrations',
            'cloud-guide/admin/doc-drift',
            'cloud-guide/admin/api-specs',
            'cloud-guide/admin/publish-admin',
          ],
        },
        {
          type: 'category',
          label: 'User Tasks',
          collapsed: false,
          link: {type: 'doc', id: 'cloud-guide/user/index'},
          // How a writer works: releases and your work first, then each tool (Docflows' two pages together).
          items: [
            'cloud-guide/user/releases',
            'cloud-guide/user/dashboards',
            'cloud-guide/user/two-ways',
            'cloud-guide/user/start-from-code',
            'cloud-guide/user/author-mode',
            'cloud-guide/user/reviews',
            'cloud-guide/user/automations',
            'cloud-guide/user/doc-drift',
            'cloud-guide/user/assign-pr',
            'cloud-guide/user/release-composer',
            'cloud-guide/user/capture',
            'cloud-guide/user/api-readiness',
            'cloud-guide/user/diagrams',
            'cloud-guide/user/converter',
            'cloud-guide/user/chat',
          ],
        },
        {
          type: 'category',
          label: 'Publish',
          collapsed: true,
          link: {type: 'doc', id: 'cloud-guide/publish/index'},
          items: [
            'cloud-guide/publish/create-a-site',
            'cloud-guide/publish/supported-tools',
            'cloud-guide/publish/studio',
            'cloud-guide/publish/design',
            'cloud-guide/publish/navigation',
            'cloud-guide/publish/versions-languages',
            'cloud-guide/publish/api-reference',
            'cloud-guide/publish/helm-charts',
            'cloud-guide/publish/domains',
            'cloud-guide/publish/validate',
            'cloud-guide/publish/analytics',
            'cloud-guide/publish/ask-ai',
            'cloud-guide/publish/ai-ready',
            'cloud-guide/publish/protected-docs',
            'cloud-guide/publish/seo',
            'cloud-guide/publish/site-health',
            'cloud-guide/publish/site-health-healing',
            'cloud-guide/publish/health-badge',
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
    'cli-guide/cloud/getting-started',
    {
      type: 'category',
      label: 'Product Docs',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Admin Tasks',
          collapsed: true,
          link: {type: 'doc', id: 'cli-guide/cloud/admin/index'},
          items: [
            'cli-guide/cloud/admin/connect-repos',
            'cli-guide/cloud/admin/doc-drift',
            'cli-guide/cloud/admin/kb-config',
            'cli-guide/cloud/admin/api-specs',
            'cli-guide/cloud/admin/doc-team-roles',
            'cli-guide/cloud/admin/users',
            'cli-guide/cloud/admin/integrations',
            'cli-guide/cloud/admin/sso-setup',
            'cli-guide/cloud/admin/publish-admin',
            'cli-guide/cloud/admin/llm-provider',
            'cli-guide/cloud/admin/settings',
          ],
        },
        {
          type: 'category',
          label: 'User Tasks',
          collapsed: false,
          link: {type: 'doc', id: 'cli-guide/cloud/user/index'},
          items: ['cli-guide/cloud/user/releases', 'cli-guide/cloud/user/items', 'cli-guide/cloud/user/release-composer', 'cli-guide/cloud/user/api-readiness', 'cli-guide/cloud/user/converter', 'cli-guide/cloud/user/publish', 'cli-guide/cloud/user/helm-charts', 'cli-guide/cloud/user/edit', 'cli-guide/cloud/user/reviews', 'cli-guide/cloud/user/health', 'cli-guide/cloud/user/capture-diagrams'],
        },
      ],
    },
  ],
};

module.exports = sidebars;
