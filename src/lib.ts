// Small helpers shared by several pages.
import { getCollection } from 'astro:content';

// All posts, newest first. Drafts (draft: true) are hidden from the live site
// but still shown while previewing locally (DEV mode).
export const allPosts = async () =>
  (await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft))
    .sort((a, b) => +b.data.date - +a.data.date);

// Turns a name like "Technology & business" into a web-safe "technology-business".
export const slug = (s: string) =>
  s.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Formats a date for display, for example "Aug 22, 2024".
export const day = (d: Date) => d.toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
