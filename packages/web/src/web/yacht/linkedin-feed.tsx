import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../queries/wordpress';
import { copy } from './copy';

const platformUrl = 'https://static.elfsight.com/platform/platform.js';
const widgetClass = 'elfsight-app-eb450a12-1f26-43fc-86fe-5f73ba0e94e9';
const postLink = 'a[href*="linkedin.com/posts/"], a[href*="linkedin.com/feed/update/"]';

type FeedStatus = 'loading' | 'ready' | 'unavailable';

export function LinkedInFeed({ lang }: { lang: Lang }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<FeedStatus>('loading');

  useEffect(() => {
    const root = container.current;
    if (!root) return;

    let timer: number | undefined;
    let script: HTMLScriptElement | undefined;
    const unavailable = () => setStatus(current => current === 'ready' ? current : 'unavailable');
    const checkPosts = () => {
      if (!root.querySelector(postLink)) return;
      window.clearTimeout(timer);
      setStatus('ready');
      posts.disconnect();
    };
    const posts = new MutationObserver(checkPosts);
    posts.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });

    const viewport = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      viewport.disconnect();
      if (root.querySelector(postLink)) return;
      timer = window.setTimeout(unavailable, 12000);
      script = document.querySelector<HTMLScriptElement>(`script[src="${platformUrl}"]`) ?? undefined;
      if (!script) {
        script = document.createElement('script');
        script.src = platformUrl;
        script.async = true;
        script.addEventListener('error', () => script?.remove(), { once: true });
        script.addEventListener('error', unavailable, { once: true });
        document.head.appendChild(script);
      } else {
        script.addEventListener('error', unavailable, { once: true });
      }
    }, { rootMargin: '160px' });
    viewport.observe(root);
    checkPosts();
    return () => {
      viewport.disconnect();
      posts.disconnect();
      script?.removeEventListener('error', unavailable);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="ych-linkedin-feed">
      {status !== 'ready' && <p className="ych-linkedin-status" role="status">
        {copy(lang, status === 'loading' ? 'linkedinLoading' : 'linkedinUnavailable')}
      </p>}
      <div ref={container}>
        <div className={widgetClass} data-elfsight-app-lazy="" />
      </div>
    </div>
  );
}
