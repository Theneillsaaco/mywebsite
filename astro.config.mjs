// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
    integrations: [icon(), mdx()],
    prefetch: { prefetchAll: true },
    
    vite: {
        plugins: [tailwindcss()],

        environments: {
            prerender: { resolve: { noExternal: ['@material/material-color-utilities'] } },
            ssr: { resolve: { noExternal: ['@material/material-color-utilities'] } },
        }
    }
});
