import { useLocation } from 'wouter';
import type { MouseEvent } from 'react';
import snapshot from '../../shared/yacht-editorial.json';
import type { YachtRoute } from './data';
import { copy } from './copy';

// Public page bodies imported as an allowlisted snapshot. No upstream scripts or forms.
const content: Readonly<Record<string, string>> = snapshot;

export function EditorialContent({ entry, variant }: { entry: YachtRoute; variant?: 'legal' | 'notice' }) {
  const [, navigate] = useLocation();
  const html = content[entry.path];
  if (!html) return null;

  function followInternal(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = (event.target as Element).closest('a');
    const href = link?.getAttribute('href');
    if (!href?.startsWith('/') || href.startsWith('//') || link?.target || link?.hasAttribute('download')) return;
    event.preventDefault();
    navigate(href);
  }

  return <section className={variant === 'notice' ? 'ych-official-notice' : `ych-wrap ych-section ych-editorial-body${variant === 'legal' ? ' ych-legal' : ''}`}>
    {variant === 'legal' && <p className="ych-legal-note">{copy(entry.lang, 'legalNote')}</p>}
    <div className="ych-cms" lang={entry.documentLang} onClick={followInternal} dangerouslySetInnerHTML={{ __html: html }} />
  </section>;
}
