import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

/**
 * Safely prefix internal paths with Astro's configured base URL.
 * Appends a trailing slash for page routes (matching trailingSlash: 'always')
 * while leaving asset/feed endpoints (.xml, .json, .svg, etc.) untouched.
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const lastSegment = normalizedPath.split('/').pop() ?? '';
  const hasFileExtension = /\.[a-zA-Z0-9]+$/.test(lastSegment);
  const finalPath =
    hasFileExtension || normalizedPath.endsWith('/') ? normalizedPath : `${normalizedPath}/`;
  return `${base}${finalPath}` || '/';
}

/**
 * Fetch published blog posts sorted by date descending.
 * Draft posts are visible in dev mode for previewing and hidden in production builds.
 */
export async function getPublishedPosts(options?: { prioritizePinned?: boolean }): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return posts.sort((a, b) => {
    if (options?.prioritizePinned && a.data.pinned !== b.data.pinned) {
      return a.data.pinned ? -1 : 1;
    }
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatMonthDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

/**
 * Estimate word count and reading time for mixed Chinese/English Markdown content.
 */
export function getReadingStats(body: string | undefined): { words: number; minutes: number } {
  if (!body) return { words: 0, minutes: 1 };
  const cleaned = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~|-]/g, ' ');

  const cjkChars = (cleaned.match(/[\u4e00-\u9fa5]/g) || []).length;
  const latinWords = (cleaned.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[a-zA-Z0-9]+/g) || []).length;
  const words = cjkChars + latinWords;
  const minutes = Math.max(1, Math.ceil(words / 350));
  return { words, minutes };
}

export function groupPostsByYear(posts: PostEntry[]): Array<{ year: number; posts: PostEntry[] }> {
  const map = new Map<number, PostEntry[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getFullYear();
    const list = map.get(year) ?? [];
    list.push(post);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, posts: items }));
}

export function getCategoryCounts(posts: PostEntry[]): Array<{ name: string; count: number }> {
  const map = new Map<string, number>();
  for (const post of posts) {
    const cat = post.data.category.trim() || '未分类';
    map.set(cat, (map.get(cat) ?? 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function getTagCounts(posts: PostEntry[]): Array<{ name: string; count: number }> {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const rawTag of post.data.tags) {
      const tag = rawTag.trim();
      if (!tag) continue;
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}
