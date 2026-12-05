import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projectSchema = z.object({
  title: z.string(),
  date: z.string(),
  role: z.string().optional(),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
});

const engineering = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/engineering' }),
  schema: projectSchema,
});

const audio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/audio' }),
  schema: projectSchema,
});

export const collections = { engineering, audio };
