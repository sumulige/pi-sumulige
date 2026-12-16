import type { APIRoute } from 'astro';
import { SITE } from '../../site.config';
import { formatArchivalDate, getPublishedPosts } from '../../lib/posts';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapTitle(title: string, maxUnits = 22): string[] {
  const lines: string[] = [];
  let current = '';
  let units = 0;
  for (const ch of title) {
    const w = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch) ? 1 : 0.55;
    if (units + w > maxUnits && current.trim()) {
      lines.push(current.trim());
      current = ch;
      units = w;
      if (lines.length === 2) break;
    } else {
      current += ch;
      units += w;
    }
  }
  if (current.trim() && lines.length < 3) lines.push(current.trim());
  return lines;
}

export async function getStaticPaths() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getPublishedPosts>>[number] };
  const titleLines = wrapTitle(post.data.title, 20);
  const dateLabel = formatArchivalDate(post.data.date);
  const topicLabel = escapeXml(post.data.topic);

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F5F4EF"/>
  <rect x="88" y="84" width="1036" height="474" fill="#000000"/>
  <rect x="80" y="76" width="1036" height="474" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
  <text x="136" y="148" font-family="Georgia, 'Times New Roman', serif" font-size="30" fill="#000000">${escapeXml(SITE.title)}</text>
  <text x="1060" y="146" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="20" fill="#686868">${escapeXml(dateLabel)}</text>
  <line x1="136" y1="176" x2="1060" y2="176" stroke="#E5E4DC" stroke-width="2"/>
  ${titleLines
    .map(
      (line, idx) =>
        `<text x="136" y="${258 + idx * 64}" font-family="Georgia, 'Songti SC', serif" font-size="44" fill="#000000">${escapeXml(line)}</text>`
    )
    .join('\n  ')}
  <rect x="136" y="458" width="140" height="34" rx="3" fill="#FBD45B"/>
  <text x="152" y="481" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" font-weight="700" fill="#111111">${topicLabel}</text>
  <text x="1060" y="481" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="18" fill="#686868">pi.sumulige.com</text>
</svg>`;

  return new Response(svg, {
    headers: { 'content-type': 'image/svg+xml; charset=utf-8' },
  });
};
