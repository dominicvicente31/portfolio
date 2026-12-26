import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project. Frontmatter drives the card; the body is reserved
// for the future case-study page (see ROADMAP Phase 4).
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    meta: z.string(),
    kind: z.string().optional(), // tag on the smaller "More projects" tiles
    demo: z.enum(['boulder-climber']).optional(), // live demo in the card's media slot instead of the illustration
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    // My commits vs. the repo total on the default branch (snapshot; update when the repo changes).
    commits: z.object({ mine: z.number().int(), total: z.number().int(), asOf: z.string() }).optional(),
    links: z
      .array(z.object({ label: z.string(), href: z.string().url(), primary: z.boolean().default(false) }))
      .default([]),
  }),
});

// One Markdown file per timeline entry, most recent = lowest order.
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    when: z.string(),
    location: z.string(),
    order: z.number(),
    logo: z.string().optional(), // file name in src/assets/logos/
    bullets: z.array(z.string()),
  }),
});

export const collections = { projects, experience };
