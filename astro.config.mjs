// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Repo is named `portfolio`, so the site lives at https://jfour1e.github.io/portfolio/.
// If you rename the repo to `jfour1e.github.io`, delete the `base` line.
export default defineConfig({
  site: 'https://jfour1e.github.io',
  base: '/portfolio',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
