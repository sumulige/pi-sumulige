import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tier: z.enum(['flagship', 'featured', 'note']).default('note'),
    category: z.enum(['research', 'essay', 'notes']).default('essay'),
    topic: z.string().default('随笔'),
    tags: z.array(z.string()).default([]),
    isNew: z.boolean().default(false),
    draft: z.boolean().default(false),
    readingMinutes: z.number().int().positive().optional(),
    wordCount: z.number().int().nonnegative().optional(),
    substackUrl: z.url().optional(),
    githubPath: z.string().optional(),
    canonicalSource: z.enum(['obsidian', 'github', 'substack', 'manual']).default('obsidian'),
  }),
});

export const collections = { posts };
