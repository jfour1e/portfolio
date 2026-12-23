import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = z.object({
  title: z.string(),
  subtitle: z.string(),
  summary: z.string(),
  order: z.number(),
  status: z.string().optional(),          // e.g. "In progress", "Published in JOSS"
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),           // figure path under /public/figures, no extension
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  page: z.boolean().default(true),
});

export const collections = {
  research: defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/research' }), schema: entry }),
  projects: defineCollection({ loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }), schema: entry }),
};
