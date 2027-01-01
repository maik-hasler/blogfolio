import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
    /** Words a reader may search for that title, summary, tags, and headings lack. */
    keywords: z.array(z.string()).default([]),
    published: z.boolean().default(false),
  }),
});

export const collections = { blog };
