import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.enum(['thesis', 'project', 'tool']),
    org: z.string().default(''),
    date: z.coerce.date(),
    period: z.string().default(''),
    order: z.number().default(100),
    tags: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    figures: z
      .array(z.object({ src: z.string(), caption: z.string() }))
      .default([]),
    gallery: z.enum(['thesis', 'mango']).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, research };
