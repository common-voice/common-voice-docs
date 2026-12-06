// Site configuration: Starlight with the docs languages, sidebar, explicit heading ids, page links and diagrams.
import { unified } from '@astrojs/markdown-remark'
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import mermaid from 'astro-mermaid'
import headingId from 'remark-heading-id'
import linksValidator from 'starlight-links-validator'
import manualImages from './src/plugins/manual-images.mjs'
import mdLinks from './src/plugins/md-links.mjs'

const site = 'https://common-voice.github.io'
const base = '/common-voice-docs'
const repo = 'https://github.com/common-voice/common-voice-docs'

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  redirects: { '/': `${base}/en/` },
  markdown: {
    processor: unified({ remarkPlugins: [headingId, manualImages], rehypePlugins: [[mdLinks, { base }]] }),
  },
  integrations: [
    mermaid({ autoTheme: true }),
    starlight({
      title: 'Mozilla Common Voice documentation',
      logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      defaultLocale: 'en',
      locales: {
        en: { label: 'English', lang: 'en' },
      },
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/main/` },
      // The date of each page's newest commit, so the site build needs the full Git history.
      lastUpdated: true,
      // The release stage of each page (src/stages/pages.json): the line under its title and the Beta marks.
      components: { PageTitle: './src/components/PageTitle.astro' },
      routeMiddleware: './src/stages/route-middleware.mjs',
      sidebar: [
        { label: 'Home', slug: '' },
        {
          label: 'User manual',
          items: [
            'manual',
            'manual/common-parts',
            'manual/player',
            {
              label: 'Scripted Speech',
              items: [
                'manual/scripted-speech/speak',
                'manual/scripted-speech/listen',
                'manual/scripted-speech/write',
                'manual/scripted-speech/review',
              ],
            },
            {
              label: 'Spontaneous Speech',
              items: [
                'manual/spontaneous-speech/answer',
                'manual/spontaneous-speech/transcribe',
                'manual/spontaneous-speech/review',
                'manual/spontaneous-speech/question',
                'manual/spontaneous-speech/validate',
                'manual/spontaneous-speech/record',
              ],
            },
            {
              label: 'Code Switching',
              items: ['manual/code-switching', 'manual/code-switching/tag'],
            },
            {
              label: 'Your profile',
              items: [
                'manual/profile/profile',
                'manual/profile/languages',
                'manual/profile/dashboard',
                'manual/profile/download',
                'manual/profile/delete',
              ],
            },
            {
              label: 'Forms',
              items: [
                'manual/forms/contact',
                'manual/forms/dataset-request',
                'manual/forms/apply',
                'manual/forms/report',
              ],
            },
            { label: 'Advanced', items: ['manual/advanced/player', 'manual/advanced/text-checks'] },
          ],
        },
        { label: 'About', items: ['about', 'about/partnerships'] },
        {
          label: 'Contribute',
          items: [
            'contribute',
            {
              label: 'Contribution guidelines',
              items: [
                'contribute/guidelines',
                'contribute/guidelines/voice',
                'contribute/guidelines/sentences',
                'contribute/guidelines/questions',
                'contribute/guidelines/spontaneous-speech',
                'contribute/guidelines/code-switching',
                'contribute/guidelines/conversations',
                'contribute/guidelines/reporting',
              ],
            },
            'contribute/sentences',
            'contribute/account',
          ],
        },
        {
          label: 'Languages',
          items: [
            'languages',
            'languages/variants-and-accents',
            'languages/dataset-request',
            'languages/localization',
            'translate',
          ],
        },
        { label: 'Community', items: ['community', 'community/language-communities'] },
        { label: 'Datasets', items: ['datasets', 'datasets/data-rights'] },
        'developers',
        'faq',
      ],
      customCss: ['./src/styles/fonts.css', './src/styles/theme.css'],
      plugins: [linksValidator({ errorOnFallbackPages: false })],
    }),
  ],
})
