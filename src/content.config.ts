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
            tags: z.array(z.string()).default([]),
            stack: z.array(z.string()).default([]),
            repo: z.url().optional(),
            demo: z.url().optional(),
            featured: z.boolean().default(false),
        })
});

export const collections = { portfolio };
