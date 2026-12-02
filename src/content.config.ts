import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The Morning Bounce: one Markdown file per day, named YYYY-MM-DD.md.
// Agents write these; the build fails on any file that doesn't match this schema,
// so a malformed issue never reaches the site. Format: docs/digest-format.md.
const tag = z.enum(['agents', 'tips', 'AI', 'product', 'music tech']);
const story = z.object({
  title: z.string().min(8).max(160),
  summary: z.string().min(20).max(600),
  source: z.string().min(2).max(60),
  url: z.string().url().startsWith('https://'),
  tag,
});

const digest = defineCollection({
  loader: glob({ pattern: '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9].md', base: './src/content/digest' }),
  schema: z.object({
    issue: z.number().int().positive(),
    date: z.coerce.date(),
    readingMinutes: z.number().int().min(1).max(15).default(5),
    tags: z.array(tag).min(1),
    lead: story,
    stories: z.array(story).min(2).max(8),
  }),
});

export const collections = { digest };
