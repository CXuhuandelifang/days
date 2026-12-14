import type { APIRoute } from 'astro';
import { formatDate, getPublishedPosts, withBase } from '../utils/blog';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();

  const items = posts.map((post) => {
    const plainBody = (post.body ?? '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/`([^`]*)`/g, '$1')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[#>*_~|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return {
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      tags: post.data.tags,
      date: formatDate(post.data.pubDate),
      url: withBase(`/posts/${post.id}`),
      body: plainBody.slice(0, 4000),
    };
  });

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
