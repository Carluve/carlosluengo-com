import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig, fontProviders } from 'astro/config';

import { unified } from '@astrojs/markdown-remark';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import icon from 'astro-icon';
import compress from 'astro-compress';
import type { AstroIntegration } from 'astro';

import astrowind from './vendor/integration';

import { mediaRehypePlugin, readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from './src/utils/frontmatter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const hasExternalScripts = false;
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  output: 'static',

  // Prefetch a link when the pointer rests on it (or on focus / touchstart),
  // not every link that scrolls into view: /blog lists ~100 posts and the
  // viewport strategy made phones download pages nobody opened. Works with
  // <ClientRouter />, so the click still feels instant.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },

  // Native Fonts API: self-hosts + subsets + preloads Inter and generates
  // metric-adjusted fallbacks. Injected via <Font /> in Layout.astro and
  // consumed through the `--font-inter` CSS variable in CustomStyles.astro.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      // Ortica Linear by Collletttivo (SIL OFL 1.1, src/assets/fonts/ortica/LICENSE.txt),
      // self-hosted for headings. Light for display sizes, Regular for the rest.
      provider: fontProviders.local(),
      name: 'Ortica',
      cssVariable: '--font-ortica',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/ortica/OrticaLinear-Light.woff2'], weight: 300, style: 'normal' },
          { src: ['./src/assets/fonts/ortica/OrticaLinear-Regular.woff2'], weight: 400, style: 'normal' },
          { src: ['./src/assets/fonts/ortica/OrticaLinear-Bold.woff2'], weight: 700, style: 'normal' },
        ],
      },
    },
  ],

  integrations: [
    sitemap({
      // Spanish at /, English under /en: each URL lists its translation (xhtml:link).
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-GB' } },
      // Markdown and llms.txt twins are for answer engines, not for the sitemap.
      // Tag pages are noindex (src/config.yaml), so listing them would only
      // earn "Submitted URL marked noindex" warnings in Search Console.
      // Blog pages 2+ are noindex too (src/pages/[...blog]/[...page].astro).
      filter: (page) =>
        !/\.(md|txt)$/.test(page) && !/\/404\/?$/.test(page) && !/\/tag\//.test(page) && !/\/blog\/\d+\/?$/.test(page),
    }),
    mdx(),
    icon({
      // Local SVG icons (used as <Icon name="file-name" />) live next to the other assets.
      iconDir: 'src/assets/icons',
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      // csso off on purpose: its parser doesn't understand the media range
      // syntax Tailwind v4 emits for breakpoints (`@media (width>=48rem)`) and
      // silently drops every one of those blocks — the site then renders as if
      // all `md:`/`lg:` classes were missing. lightningcss parses it correctly.
      CSS: { csso: false, lightningcss: { minify: true } },
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  image: {
    // Astro's default Sharp service handles local images.
    //
    // Most remote CDN images (Unsplash, Cloudinary, Imgix…) are routed by
    // src/components/common/Image.astro through `unpic`, which rewrites the
    // URL with CDN-side query parameters and serves it straight from the
    // provider — Astro never downloads it, so they don't need to be listed.
    //
    // `domains` only matters for remote URLs that fall through to Astro's
    // native <Image /> (i.e. providers Unpic can't detect, like Pixabay).
    // Listed entries are authorized to be processed by Sharp.
    // Unsplash is listed so post covers can be rendered as real 1200×626 Open Graph images.
    domains: ['cdn.pixabay.com', 'images.unsplash.com'],

    // Emit responsive styles for the native <Image layout=…> used by
    // src/components/common/Image.astro (local images). Utility classes on
    // each usage still win, since these styles use low-specificity selectors.
    responsiveStyles: true,
  },

  markdown: {
    processor: unified({
      remarkPlugins: [readingTimeRemarkPlugin],
      rehypePlugins: [mediaRehypePlugin, responsiveTablesRehypePlugin],
    }),
    shikiConfig: {
      // Code blocks follow the site theme; see the `.astro-code` rules in tailwind.css.
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },

  vite: {
    plugins: [tailwindcss()],
    build: {
      // Emit every page script as its own hashed file under /_astro (cached a
      // year, immutable) instead of inlining the small ones into each HTML
      // page, where they were downloaded again on every visit (~15 KB/page).
      assetsInlineLimit: 0,
    },
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});
