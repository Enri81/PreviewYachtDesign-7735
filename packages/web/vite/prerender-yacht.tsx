import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { Router } from 'wouter';
import { JSDOM } from 'jsdom';
import { knowledgeFile, type Knowledge } from '../src/shared/yacht-knowledge';
import Yacht from '../src/web/pages/yacht';
import { langs, page, routes, type YachtRoute } from '../src/web/yacht/data';
import { indexablePaths, isDocument, isSearchPage, localizedRoutes, searchHead, siteOrigin } from '../src/web/yacht/search';
import { forbiddenCopy, forbiddenPath } from '../src/shared/yacht-forbidden';
import type { Lang } from '../src/web/queries/wordpress';

const dist = join(import.meta.dir, '../dist');
const template = await Bun.file(join(dist, 'index.html')).text();
const indexable = process.env.YACHT_INDEXABLE === '1';
const escape = (value: string) => value.replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]!));
const save = async (file: string, content: string) => {
  const path = join(dist, file);
  await mkdir(dirname(path), {recursive:true});
  await Bun.write(path, content);
};
if (!template.includes('<div id="root"></div>') || !template.includes('<!-- yacht-search -->')) throw new Error('Missing prerender markers in built HTML');

function html(path: string, lang: Lang, entry?: YachtRoute, errorTitle?: string) {
  const {title, nodes} = searchHead(entry, lang);
  const tags = nodes.map(([tag, attrs, text]) => {
    const attributes = Object.entries(attrs).map(([key, value]) => `${key}="${escape(value)}"`).join(' ');
    return `<${tag} data-yacht-search ${attributes}>${tag === 'script' ? `${text ?? ''}</script>` : ''}`;
  });
  const body = renderToString(<Router ssrPath={path}><Yacht/></Router>);
  return template
    .replace('<html lang="it">', `<html lang="${lang}"${indexable ? ' data-yacht-indexable="true"' : ''}>`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(errorTitle ?? title)}</title>`)
    .replace('<!-- yacht-search -->', () => tags.join('\n'))
    .replace('noindex, nofollow', indexable && entry && isSearchPage(entry) ? 'index, follow, max-image-preview:large' : 'noindex, nofollow')
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

const pages = routes.filter(isDocument);
const paths = new Set(pages.map(route => route.path));
if (pages.length !== paths.size) throw new Error('Duplicate Yacht Design routes');
const aliases: Record<string, string> = {};
for (const route of pages) if (route.original?.startsWith('/') && !paths.has(route.original) && route.original !== route.path) aliases[route.original] = route.path;
for (const lang of langs) if (!paths.has(`/${lang}/`)) aliases[`/${lang}/`] = page('home',lang)!.path;
for (const lang of langs) if (!paths.has(`/${lang}/press-area/`)) aliases[`/${lang}/press-area/`] = page('press',lang)!.path;
await save('audit-shell.html', template.replace('<!-- yacht-search -->',''));
const knowledge: Knowledge[] = [];
for (const route of pages) {
  const markup = html(route.path, route.lang, route);
  await save(`${route.path.slice(1)}index.html`, markup);
  if (!isSearchPage(route)) continue;
  const { window } = new JSDOM(markup);
  try {
    const main = window.document.querySelector('main');
    const clean = (value: string) => value.replace(/\s+/g, ' ').trim();
    main?.querySelectorAll('br').forEach(br => br.replaceWith(' '));
    const paragraphs = [...(main?.querySelectorAll('h1,h2,h3,p,li,address,figcaption,dd') ?? [])]
      .filter(el => !el.parentElement?.closest('p,li,address,figcaption,dd'))
      .map(el => clean(el.tagName === 'ADDRESS' ? [...el.children].map(child => child.textContent).join(' · ') : el.textContent ?? ''))
      .filter(Boolean);
    let chunk = '';
    for (const paragraph of [...new Set(paragraphs)]) {
      const sentence = paragraph.slice(0, 1400);
      if (chunk && chunk.length + 1 + sentence.length > 1400) {
        knowledge.push({path:route.path, lang:route.lang, title:route.label, text:chunk});
        chunk = '';
      }
      chunk += `${chunk ? '\n' : ''}${sentence}`;
    }
    if (chunk) knowledge.push({path:route.path, lang:route.lang, title:route.label, text:chunk});
  } finally { window.close(); }
}
if (!knowledge.length) throw new Error('Empty Yacht Design assistant index');
await save(knowledgeFile, JSON.stringify(knowledge));
for (const lang of langs) await save(lang === 'it' ? '404.html' : `${lang}/404.html`, html(`/${lang}/__404/`, lang));
for (const lang of langs) await save(lang === 'it' ? '403.html' : `${lang}/403.html`, html(forbiddenPath(lang), lang, undefined, `${forbiddenCopy[lang].title} (403) | Yacht Design`));
await save('yacht-route-manifest.json', JSON.stringify({paths:[...paths],aliases}));
await save('robots.txt', `User-agent: *\nAllow: /\n${indexable ? `Sitemap: ${siteOrigin}/sitemap.xml\n` : ''}`);
if (indexable) {
  const sitemapRows = indexablePaths.map(entry => {
    const localized = localizedRoutes(entry);
    const alternates = localized.map(route => `<xhtml:link rel="alternate" hreflang="${route.lang}" href="${escape(siteOrigin + route.path)}"/>`);
    const fallback = localized.find(route => route.lang === 'it');
    if (fallback) alternates.push(`<xhtml:link rel="alternate" hreflang="x-default" href="${escape(siteOrigin + fallback.path)}"/>`);
    return `<url><loc>${escape(siteOrigin + entry.path)}</loc>${alternates.join('')}</url>`;
  });
  await save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapRows.join('\n')}\n</urlset>\n`);
}
console.log(`Yacht Design: ${pages.length} localized HTML pages; ${indexable ? `${indexablePaths.length} public sitemap URLs` : 'noindex preview'}.`);
