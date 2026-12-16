import type { APIRoute } from 'astro';
import { SITE } from '../site.config';
import { formatIsoDate, getPublishedPosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const lines = [
    `# ${SITE.title}`,
    '',
    `> ${SITE.description}`,
    '',
    `- Home: ${SITE.url}/`,
    `- Stream Reading: ${SITE.url}/stream`,
    `- Research Archive: ${SITE.url}/research`,
    `- RSS Feed: ${SITE.url}/rss.xml`,
    `- Sitemap: ${SITE.url}/sitemap-index.xml`,
    '',
    '## Published Manuscripts',
    '',
    ...posts.map(
      (p) =>
        `- [${p.data.title}](${SITE.url}/posts/${p.id}) (${formatIsoDate(p.data.date)}, ${p.data.topic}): ${p.data.summary}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
