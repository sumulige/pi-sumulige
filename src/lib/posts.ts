import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatArchivalDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function estimateReadingMinutesFromBody(body: string | undefined): number {
  if (!body) return 3;
  const stripped = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()$-]/g, ' ');
  const cjk = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const latin = (stripped.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.ceil(cjk / 380 + latin / 220));
}

export function stripMarkdownForSearch(body: string | undefined): string {
  if (!body) return '';
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~|$-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
