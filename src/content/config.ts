import { defineCollection, z } from 'astro:content';

/**
 * Blog posts. Each one targets a real search query (see `keyword`), because
 * the point of this blog is ranking, not volume. Keep `keyword` honest: it is
 * what the post is actually trying to win, and it drives the SEO title.
 */
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),          // becomes the meta description
    keyword: z.string(),              // the search query this post targets
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Dillon Dopp'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    related: z.array(z.string()).default([]),   // machine slugs this post should push
  }),
});

export const collections = { blog };
