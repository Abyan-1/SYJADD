import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const PROGRAM_KEYS = ['education', 'health', 'civic', 'environment'] as const;
export const NEWS_CATEGORIES = ['Education', 'Health', 'Environment', 'Youth', 'Updates'] as const;

const stat = z.object({ value: z.string(), label: z.string() });

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    key: z.enum(PROGRAM_KEYS),
    order: z.number(),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    keyStat: stat.optional(),
    challenge: z.string(),
    approach: z.array(z.object({ title: z.string(), text: z.string() })),
    activities: z.array(z.string()),
    stats: z.array(stat),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    donateLine: z.string(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(NEWS_CATEGORIES),
    excerpt: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { programs, news };
