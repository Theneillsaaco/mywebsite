import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"portfolio">;

export async function getProjects(): Promise<Project[]> {
    const all = await getCollection('portfolio');

    return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(): Promise<Project[]> {
    return (await getProjects()).filter(p => p.data.featured);
}

// Tags sorted by how many entries (projects or posts) use them.
export function collectTags(entries: { data: { tags: string[] } }[]): string[] {
    const counts = new Map<string, number>();
    for (const e of entries) for (const t of e.data.tags)
        counts.set(t, (counts.get(t) ?? 0) + 1);

    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}
