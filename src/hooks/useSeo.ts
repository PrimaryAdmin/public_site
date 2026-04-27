import { useEffect } from 'react';

interface SeoOptions {
  title: string;
  description?: string;
}

const BASE_TITLE = 'Outbridge Global';

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo({ title, description }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title.includes(BASE_TITLE) ? title : `${title} — ${BASE_TITLE}`;
    document.title = fullTitle;
    setMeta('og:title', fullTitle, 'property');
    if (description) {
      setMeta('description', description);
      setMeta('og:description', description, 'property');
    }
  }, [title, description]);
}
