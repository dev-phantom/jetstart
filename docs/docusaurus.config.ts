import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'JetStart',
  tagline: 'Hot reload for Jetpack Compose, on your own phone.',
  favicon: 'img/logos/logo.png',

  // Set the production url of your site here
  url: 'https://jetstart.site',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'dev-phantom',
  projectName: 'jetstart',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    {
      tagName: 'meta',
      attributes: {
        name: 'google-site-verification',
        content: '-F_etk2QjApw0f1ehu6Ck3OpE_jQ-rmr5zGgTCyuSX0',
      },
    },
  ],

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          editUrl:
            'https://github.com/dev-phantom/jetstart/tree/main/docs/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          // Posts live in docs/blog. Posts written in Sanity are listed next to them.
          routeBasePath: 'blogs',
          blogListComponent: '@site/src/components/BlogList.tsx',
          blogPostComponent: '@site/src/components/LocalPost.tsx',
          blogSidebarCount: 0,
          archiveBasePath: null,
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  clientModules: ['./src/refreshStalePage.ts'],

  plugins: [
    async function myPlugin(context, options) {
      return {
        name: 'docusaurus-plugin-sanity-blog',
        async contentLoaded({content, actions}) {
          const {addRoute} = actions;
          const {createClient} = require('@sanity/client');
          
          try {
            const client = createClient({
              projectId: 's89mi5lk',
              dataset: 'production',
              useCdn: false, // Ensure fresh data at build time
              apiVersion: '2023-05-03',
            });

            const posts = await client.fetch('*[_type == "post"]{ "slug": slug.current }');
            
            posts.forEach((post: any) => {
              addRoute({
                path: `/blog/${post.slug}`,
                component: '@site/src/components/BlogPost.tsx',
                exact: true,
              });
            });
          } catch (error) {
            console.error('Error fetching blog posts:', error);
          }
        },
      };
    },
  ],

  themeConfig: {
    image: 'img/socials/jetstart-social-card.png',
    mermaid: {theme: {light: 'neutral', dark: 'dark'}},
    navbar: {
      title: 'JetStart',
      logo: {
        alt: 'JetStart Logo',
        src: 'img/logos/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/blogs', label: 'Blog', position: 'left'},
        {
          href: 'https://github.com/dev-phantom/jetstart',
          label: 'GitHub',
          position: 'right',
        },
        {to: '/docs/getting-started/quick-start', label: 'Get started', position: 'right', className: 'nav-start'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/getting-started/introduction',
            },
            {
              label: 'CLI Reference',
              to: '/docs/cli/overview',
            },
            {
              label: 'Architecture',
              to: '/docs/architecture/overview',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub Discussions',
              href: 'https://github.com/dev-phantom/jetstart/discussions',
            },
            {
              label: 'Issues',
              href: 'https://github.com/dev-phantom/jetstart/issues',
            },
          ],
        },
        {
          title: 'Follow',
          items: [
            {
              label: 'X',
              href: 'https://x.com/jetstart_kt',
            },
            {
              label: 'Discord',
              href: 'https://discord.gg/hTsUE9WJ',
            },
            {
              label: 'TikTok',
              href: 'https://www.tiktok.com/@jetstart_kt',
            },
            {
              label: 'YouTube',
              href: 'https://youtube.com/@jetstart-kt',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blogs',
            },
            {
              label: 'npm',
              href: 'https://www.npmjs.com/package/@jetstart/cli',
            },
            {
              label: 'Contributing',
              to: '/docs/contributing/getting-started',
            },
            {
              label: 'Changelog',
              href: 'https://github.com/dev-phantom/jetstart/blob/master/CHANGELOG.md',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} JetStart, MIT licence`,
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['kotlin', 'bash', 'typescript', 'json', 'gradle'],
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
