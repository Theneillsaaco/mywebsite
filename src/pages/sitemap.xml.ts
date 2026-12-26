import type { APIRoute } from 'astro';
import { getProjects } from '../lib/projects';
import { getPosts } from '../lib/posts';
import { url } from '../lib/url';

// New projects and posts are picked up automatically. Add new static pages to this list.
export const GET: APIRoute = async ({ site }) => {
    const projects = await getProjects();
    const posts = await getPosts();
    const paths = [
        '/',
        '/portfolio/',
        ...projects.map((p) => `/portfolio/${p.id}/`),
        '/blog/',
        ...posts.map((p) => `/blog/${p.id}/`),
    ];
    const lastmod = new Date().toISOString().slice(0, 10);
    const entries = site
        ? paths.map((path) => `  <url><loc>${new URL(url(path), site).href}</loc><lastmod>${lastmod}</lastmod></url>`)
        : [];

    return new Response(
        [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...entries,
            '</urlset>',
            '',
        ].join('\n'),
        { headers: { 'Content-Type': 'application/xml' } },
    );
};
