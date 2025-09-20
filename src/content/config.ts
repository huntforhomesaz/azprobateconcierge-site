import { defineCollection, z } from "astro:content";

const baseFields = {
  title: z.string(),
  description: z.string().max(160).optional(),
  slug: z.string().optional(),
  date: z.string().optional(),
  updated: z.string().optional(),
  tags: z.array(z.string()).optional(),
  main_entity: z.string().optional(),
  hero_image: z.string().optional(),
  canonical_url: z.string().url().optional(),
  noindex: z.boolean().default(false).optional(),
  faq_block: z.array(z.object({
    question: z.string(),
    answer: z.string()
  })).optional(),
};

const pages = defineCollection({
  type: "content",
  schema: z.object({ ...baseFields })
});

const caseStudies = defineCollection({
  type: "content",
  schema: z.object({
    ...baseFields,
    client: z.string().optional(),
    outcome: z.string().optional()
  })
});

const posts = defineCollection({
  type: "content",
  schema: z.object({
    ...baseFields
  })
});

export const collections = { pages, caseStudies, posts };
