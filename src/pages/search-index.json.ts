import type { APIRoute } from 'astro';
import {
  estimateReadingMinutesFromBody,
  formatArchivalDate,
  getPublishedPosts,
  stripMarkdownForSearch,
} from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    slug: post.id,
    title: post.data.title,
    summary: post.data.summary,
    topic: post.data.topic,
    tags: post.data.tags,
    date: formatArchivalDate(post.data.date),
    tier: post.data.tier,
    readingMinutes: post.data.readingMinutes ?? estimateReadingMinutesFromBody(post.body),
    excerpt: stripMarkdownForSearch(post.body).slice(0, 4500),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
};
