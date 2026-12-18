// Production entrypoint; serve built Yacht pages before the SPA fallback.
import app from './api';
import { knowledgeFile } from './shared/yacht-knowledge';
import { forbiddenLanguage } from './shared/yacht-forbidden';

const dist = `${import.meta.dirname}/../dist`;
const manifest = Bun.file(`${dist}/yacht-route-manifest.json`);
const entries: { paths: string[]; aliases: Record<string, string> } = await manifest.exists() ? await manifest.json() : {paths:[], aliases:{}};
const paths = new Set(entries.paths);
const html = {'Content-Type':'text/html; charset=utf-8'};
const notIndexed = {'X-Robots-Tag':'noindex'};
const production = Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return app.fetch(request);
    if (!['HEAD', 'GET'].includes(request.method)) return new Response(null, { status:405, headers:{Allow:'GET, HEAD'} });
    if (!paths.size) return new Response('Build output not found. Run bun run build first.', {status:503, headers:notIndexed});
    let path: string;
    try { path = decodeURIComponent(url.pathname); } catch { return new Response(null, {status:400}); }
    if (!path.startsWith('/') || /[\\\0]/.test(path) || path.split('/').some(part => part === '.' || part === '..')) return new Response(null, {status:400});
    const directory = path.endsWith('/') ? path : `${path}/`;
    const alias = Object.hasOwn(entries.aliases, directory) ? entries.aliases[directory] : undefined;
    const canonical = alias ?? (paths.has(directory) && path !== directory ? directory : undefined);
    if (canonical) return new Response(null, {status:301, headers:{Location:`${canonical}${url.search}`}});
    const fileResponse = (file: ReturnType<typeof Bun.file>, status = 200, headers?: Record<string,string>) =>
      new Response(request.method === 'HEAD' ? null : file, {status, headers:{'Content-Type':file.type, ...headers}});
    const forbidden = forbiddenLanguage(path);
    if (forbidden) return fileResponse(Bun.file(`${dist}${forbidden === 'it' ? '' : `/${forbidden}`}/403.html`), 403, {...html, ...notIndexed, 'Cache-Control':'no-store'});
    if (paths.has(path)) return fileResponse(Bun.file(`${dist}${path}index.html`), 200, html);
    if (path === '/audit' || path.startsWith('/audit/')) return fileResponse(Bun.file(`${dist}/audit-shell.html`), 200, {...html, ...notIndexed});
    // Public assets only; generated shells/manifests are internal to routing.
    if (!path.endsWith('/') && !path.endsWith('.html') && path !== '/yacht-route-manifest.json' && path !== `/${knowledgeFile}`) {
      const file = Bun.file(`${dist}${path}`);
      if (await file.exists()) return fileResponse(file);
    }
    const lang = /^\/(en|es|fr)(?:\/|$)/.exec(path)?.[1];
    return fileResponse(Bun.file(`${dist}${lang ? `/${lang}` : ''}/404.html`), 404, {...html, ...notIndexed});
  },
});
console.log(`Web server listening on http://localhost:${production.port}`);
