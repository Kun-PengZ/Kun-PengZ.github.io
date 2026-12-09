import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/content';
import { site } from '../../data/site';

export function getStaticPaths() {
  return [{ params: { lang: 'zh' } }, { params: { lang: 'en' } }];
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as 'zh' | 'en';
  const posts = await getPosts(lang);

  return rss({
    title: lang === 'zh' ? '张坤鹏 · 博客' : 'Kunpeng Zhang · Blog',
    description:
      lang === 'zh'
        ? '研究笔记、工具教程与随笔。'
        : 'Research notes, tool walkthroughs, and essays.',
    site: site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/${lang}/blog/${post.id.split('/').slice(1).join('/')}/`,
    })),
    customData: `<language>${lang === 'zh' ? 'zh-cn' : 'en-us'}</language>`,
  });
};
