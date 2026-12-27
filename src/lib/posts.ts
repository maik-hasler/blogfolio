import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Post = CollectionEntry<'blog'>;

/** All published posts, newest first. The one source for teasers, the index, search, RSS, and article neighbors. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => data.published);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** A post's URL; in German it is the same English post in a German frame. */
export function postUrl(post: Pick<Post, 'id'>, lang: Lang = 'en'): string {
  return lang === 'de' ? `/de/blog/${post.id}/` : `/blog/${post.id}/`;
}

/** Static paths for the article pages in `lang`, with their neighbors. */
export async function postPaths(lang: Lang) {
  const posts = await getPublishedPosts();
  const asNeighbor = (post: Post) => ({ title: post.data.title, url: postUrl(post, lang) });
  return posts.map((post, index) => ({
    params: { slug: post.id },
    props: {
      post,
      // Sorting is descending, so the array's predecessor is the newer post.
      newer: index > 0 ? asNeighbor(posts[index - 1]) : undefined,
      older: index < posts.length - 1 ? asNeighbor(posts[index + 1]) : undefined,
    },
  }));
}
