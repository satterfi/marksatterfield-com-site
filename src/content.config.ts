import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const generateId = ({ entry }: { entry: string }) => entry.replace(/\/index\.md$/, '');
const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts', generateId }),
  schema: ({ image }) => z.object({ title: z.string(), date: z.coerce.date(), description: z.string().default(''),
    categories: z.array(z.string()).default([]), updated: z.coerce.date().optional(), tags: z.array(z.string()).default([]),
    image: image().optional(), imageAlt: z.string().default(''), draft: z.boolean().default(false), featured: z.boolean().default(false) }),
});
const pages = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/pages', generateId }),
  schema: z.object({ title: z.string() }),
});
export const collections = { posts, pages };
