import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { useTranslations } from '../i18n/ui';
import { getPublishedPosts, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: 'Maik Hasler: Blog',
    description: useTranslations('en')('meta.blog.description'),
    site: context.site!,
    customData: '<language>en</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
    })),
  });
}
