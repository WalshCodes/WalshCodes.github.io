import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per featured project in src/content/projects/.
// To add a project: copy an existing file, change the front matter, write the notes.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    kind: z.string(), // short label, e.g. "Web app"
    summary: z.string(), // one sentence for the card
    role: z.string(), // what YOU did, e.g. "Solo" or "Team of 4 — UI and interaction"
    stack: z.array(z.string()),
    when: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
