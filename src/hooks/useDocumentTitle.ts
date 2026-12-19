import { useEffect } from 'react';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentTitle(title: string, description?: string, noIndex = false) {
  useEffect(() => {
    document.title = title;
    setMeta('property', 'og:title', title);
    setMeta('name', 'twitter:title', title);

    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }

    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (noIndex) {
      setMeta('name', 'robots', 'noindex, nofollow');
    } else if (robotsMeta) {
      robotsMeta.remove();
    }

    const siteUrl =
      ((import.meta.env.VITE_SITE_URL as string | undefined)?.trim()) || 'https://khindaltd.com';
    const cleanBase = siteUrl.replace(/\/$/, '');
    const canonicalHref = `${cleanBase}${window.location.pathname}`;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalHref);
    setMeta('property', 'og:url', canonicalHref);
  }, [title, description, noIndex]);
}
