import type {Article} from './articles';

export const articlesPerPage = 6;
export const archivePageCount = (total: number) => Math.max(1, Math.ceil(total / articlesPerPage));
export const archivePath = (page: number) => page === 1 ? '/blog/' : '/blog/page/' + page + '/';
export const archivePages = (total: number) => Array.from({length: archivePageCount(total)}, (_, i) => i + 1);

export function pageItems<T>(items: T[], page: number) {
  return items.slice((page - 1) * articlesPerPage, page * articlesPerPage);
}

// Only card fields cross the client boundary. The full guides stay on their own pages.
export type ArticleCard = Pick<Article, 'title' | 'summary' | 'category'> & {
  href: string;
  minutes: number;
  image: string;
  height: number;
  thumbnail: string;
  alt: string;
  keywords: string;
};

export function filterArticles(cards: ArticleCard[], category: string, query: string) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return cards.filter(card => {
    if (category && category !== card.category) return false;
    if (!words.length) return true;
    const text = [card.category, card.title, card.summary, card.keywords].join(' ').toLowerCase();
    return words.every(word => text.includes(word));
  });
}
