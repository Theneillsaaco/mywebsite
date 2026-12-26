import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const portfolio = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/portfolio" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            summary: z.string(),

            // Lower comes first.
            order: z.number(),

            // Material Symbols name in kebab-case, e.g. "precision-manufacturing".
            icon: z.string().default('code'),
            tone: z.enum(['primary', 'secondary', 'tertiary']).default('primary'),
            cover: image().optional(),
            // Part of the image to keep when the cover crops it.
            coverPosition: z.string().default('center'), // CSS object-position: "top", "30% 70%"...
            // Replaces the icon in the middle of the cover. Any aspect ratio.
            logo: image().optional(),
            tags: z.array(z.string()).default([]),
            stack: z.array(z.string()).default([]),
            repo: z.url().optional(),
            demo: z.url().optional(),
            featured: z.boolean().default(false),
        })
});

const blog = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            summary: z.string(),
            date: z.coerce.date(),
            updated: z.coerce.date().optional(),
            icon: z.string().default('article'),
            tone: z.enum(['primary', 'secondary', 'tertiary']).default('primary'),
            cover: image().optional(),
            coverAlt: z.string().default(''),
            tags: z.array(z.string()).default([]),
            // Drafts show up in `dev` but are left out of the build.
            draft: z.boolean().default(false),
        })
});

export const collections = { portfolio, blog };
