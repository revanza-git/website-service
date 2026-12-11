import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Content Layer collections (Astro 5+). Entry ids come from the file names, so they match the
// slugs the legacy `type: 'content'` collections produced.
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    hero: z.string().optional(),
    summary: z.string(),
    deliverables: z.array(z.string()),
    outcomes: z.array(z.string()),
    timeline: z.string(),
    price_from_idr: z.number(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional()
  })
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/caseStudies' }),
  schema: z.object({
    client: z.string(),
    industry: z.string(),
    year: z.number(),
    context: z.string(),
    problem: z.string(),
    solution: z.string(),
    impact: z.array(z.string()),
    timeline: z.string(),
    stack: z.array(z.string()),
    thumb: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    testimonial: z.object({ quote: z.string(), name: z.string(), role: z.string() }).optional()
  })
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.date(),
    readingTime: z.string(),
    tags: z.array(z.string())
  })
});

export const collections = { services, caseStudies, guides };
