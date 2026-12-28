import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    org: z.string(),
    kind: z.enum(['project', 'research']),
    summary: z.string(),
    period: z.string(),
    tags: z.array(z.string()),
    href: z.url().optional(),
    featured: z.boolean().default(true),
    order: z.number(),
  }),
});

export const collections = { work };
