import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<'blog'>;

// Newest first. Drafts only show up in `dev`.
export async function getPosts(): Promise<Post[]> {
    const all = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft)

    return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// UTC, because a frontmatter date like 2026-01-31 is parsed as midnight UTC.
const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
export const formatDate = (date: Date) => formatter.format(date);

export function readingTime(post: Post): string {
    const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;

    return `${Math.max(1, Math.round(words / 200))} min read`;
}
