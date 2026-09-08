import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog uses the Astro 5 Content Layer (explicit glob loader) rather than the
// legacy `type: 'content'` style the notes collection still uses. Entries are
// addressed by `entry.id` and rendered with `render(entry)` from astro:content.
const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().optional(),
  }),
});

const notesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    date: z.date(),
    tags: z.array(z.string()),
    'website-folder': z.string().optional(), // e.g., "computational-biology", "tutorials/python"
    draft: z.boolean().optional(),
  }),
});

const personalInfoCollection = defineCollection({
  type: 'data',
});

export const collections = {
  blog: blogCollection,
  notes: notesCollection,
  personal_info: personalInfoCollection,
};
