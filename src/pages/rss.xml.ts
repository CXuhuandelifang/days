import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { siteConfig } from '../site.config';
import { getPublishedPosts, withBase } from '../utils/blog';

export const GET: APIRoute = async (context) => {
  const posts = await getPublishedPosts();

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? siteConfig.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      categories: [post.data.category, ...post.data.tags],
      link: withBase(`/posts/${post.id}`),
    })),
    customData: `<language>${siteConfig.lang}</language>`,
  });
};
