import { useLocation } from 'wouter';
import type { MouseEvent } from 'react';
import snapshot from '../../shared/yacht-editorial.json';
import type { YachtRoute } from './data';
import { copy } from './copy';

// Public page bodies imported as an allowlisted snapshot. No upstream scripts or forms.
const content: Readonly<Record<string, string>> = snapshot;

export function EditorialContent({ entry, variant }: { entry: YachtRoute; variant?: 'legal' | 'notice' | 'phase' }) {
  const [, navigate] = useLocation();
  const source = content[entry.path];
  if (!source) return null;
  const body = variant === 'phase' ? source
    .replaceAll('sizes="(max-width: 520px) calc(100vw - 30px), (max-width: 720px) calc(100vw - 40px), (max-width: 955px) 89vw, 850px"', 'sizes="(max-width: 520px) calc(100vw - 30px), (max-width: 720px) calc(100vw - 40px), (max-width: 1438px) 89vw, 1280px"')
    .replaceAll('sizes="(max-width: 552px) calc(100vw - 40px), 512px"', 'sizes="(max-width: 520px) calc(100vw - 30px), (max-width: 660px) calc(100vw - 40px), 620px"')
    : source;
  // Snapshot images are local figure media; wrap the image only, never the caption.
  const html = body.replace(/<img\b[^>]*>/g, '<span class="ych-photo-mark">$&</span>');

  function followInternal(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = (event.target as Element).closest('a');
    const href = link?.getAttribute('href');
    if (!href?.startsWith('/') || href.startsWith('//') || link?.target || link?.hasAttribute('download')) return;
    event.preventDefault();
    navigate(href);
  }

  return <section className={variant === 'notice' ? 'ych-official-notice' : `ych-wrap ych-section ych-editorial-body${variant === 'legal' ? ' ych-legal' : variant === 'phase' ? ' ych-phase-content' : ''}`}>
    {variant === 'legal' && <p className="ych-legal-note">{copy(entry.lang, 'legalNote')}</p>}
    <div className="ych-cms" lang={entry.documentLang} onClick={followInternal} dangerouslySetInnerHTML={{ __html: html }} />
  </section>;
}
