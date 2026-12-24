import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: ({ image }) => z.object({
      title: z.string(),
      headline: z.string(),
      summary: z.string(),
      role: z.string(),
      tools: z.array(z.string()),
      repo: z.url(),
      order: z.number(),
      cover: image().optional(),
    }),
  }),
  articles: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/articles' }),
    schema: z.object({ title: z.string(), summary: z.string(), date: z.date() }),
  }),
};
