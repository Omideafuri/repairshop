import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(),
    lang: z.enum(['tr', 'en']),
    category: z.string(),
    readTime: z.string(),
    translationSlug: z.string(),
  }),
});

export const collections = { blog };
