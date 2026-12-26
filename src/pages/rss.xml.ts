import type { APIRoute } from 'astro';
import { profile } from '../data/profile';
import { getPosts } from '../lib/posts';
import { url } from '../lib/url';

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const escape = (s: string) => s.replace(/[&<>]/g, (c) => entities[c]);

// Feed links must be absolute, so they need `site` (set by the deploy workflow).
export const GET: APIRoute = async ({ site }) => {
    const posts = await getPosts();
    const abs = (path: string) => (site ? new URL(url(path), site).href : url(path));

    const items = posts.map(({ id, data }) => {
        const link = escape(abs(`/blog/${id}/`));
        return [
            '    <item>',
            `      <title>${escape(data.title)}</title>`,
            `      <link>${link}</link>`,
            `      <guid>${link}</guid>`,
            `      <description>${escape(data.summary)}</description>`,
            `      <pubDate>${data.date.toUTCString()}</pubDate>`,
            ...data.tags.map((t) => `      <category>${escape(t)}</category>`),
            '    </item>',
        ].join('\n');
    });

    return new Response(
        [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
            '  <channel>',
            `    <title>${escape(profile.name)} · Blog</title>`,
            `    <link>${escape(abs('/blog/'))}</link>`,
            `    <atom:link href="${escape(abs('/rss.xml'))}" rel="self" type="application/rss+xml"/>`,
            '    <description>My personal blog: problems, solutions, findings and some parts of my life.</description>',
            '    <language>en</language>',
            ...items,
            '  </channel>',
            '</rss>',
            '',
        ].join('\n'),
        { headers: { 'Content-Type': 'application/xml' } },
    );
};
