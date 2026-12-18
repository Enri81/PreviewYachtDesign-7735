import { useEffect } from 'react';
import type { Lang } from '../queries/wordpress';
import type { YachtRoute } from './data';
import { isSearchPage, searchHead } from './search';

export function useSearchHead(entry: YachtRoute | undefined, lang: Lang, errorTitle?: string) {
  useEffect(() => {
    const { title, nodes } = searchHead(entry, lang);
    document.title = errorTitle ?? title;
    document.documentElement.lang = lang;
    const robots = document.head.querySelector('meta[name="robots"]');
    robots?.setAttribute('content', document.documentElement.dataset.yachtIndexable === 'true' && entry && isSearchPage(entry) ? 'index, follow, max-image-preview:large' : 'noindex, nofollow');
    document.head.querySelectorAll('[data-yacht-search]').forEach(node => node.remove());
    const fragment = document.createDocumentFragment();
    for (const [tag, attrs, text] of nodes) {
      const el = document.createElement(tag);
      el.setAttribute('data-yacht-search', '');
      for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
      if (text) el.textContent = text;
      fragment.appendChild(el);
    }
    document.head.appendChild(fragment);
    return () => document.head.querySelectorAll('[data-yacht-search]').forEach(node => node.remove());
  }, [entry, lang, errorTitle]);
}
