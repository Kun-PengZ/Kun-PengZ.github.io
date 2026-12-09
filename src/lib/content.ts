import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;
export type Research = CollectionEntry<'research'>;

export function slugOf(entry: { id: string }): string {
  return entry.id.split('/').slice(1).join('/');
}

export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog', (e) => e.id.startsWith(`${lang}/`) && !e.data.draft);
  return all.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export async function getResearch(lang: Lang): Promise<Research[]> {
  const all = await getCollection(
    'research',
    (e) => e.id.startsWith(`${lang}/`) && !e.data.draft,
  );
  return all.sort((a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', {
    year: 'numeric',
    month: lang === 'zh' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export const kindLabel: Record<Lang, Record<Research['data']['kind'], string>> = {
  zh: { thesis: '学位论文', project: '科研项目', tool: '开源工具' },
  en: { thesis: 'Thesis', project: 'Project', tool: 'Open source' },
};
