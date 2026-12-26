import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import mdx from '@astrojs/mdx';

// GitHub Pages: the workflow sets SITE and BASE. For a project repo (user.github.io/repo)
// BASE is "/repo"; for a user site (user.github.io) it is "/".
const site = process.env.SITE;
const base = process.env.BASE;

// https://astro.build/config
export default defineConfig({
    ...(site && { site }),
    ...(base && { base }),
    integrations: [icon(), mdx()],
    prefetch: { prefetchAll: true },
    // Both palettes ship as CSS variables; global.css picks one from data-theme.
    markdown: {
        shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
    },
    
    vite: {
        plugins: [tailwindcss()],

        environments: {
            prerender: { resolve: { noExternal: ['@material/material-color-utilities'] } },
            ssr: { resolve: { noExternal: ['@material/material-color-utilities'] } },
        }
    }
});
