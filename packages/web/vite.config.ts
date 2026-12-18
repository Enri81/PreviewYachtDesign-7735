import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "path";
import { readFile } from "node:fs/promises";
import runableAnalyticsPlugin from "./vite/__plugins/runable-analytics-plugin";
import honoDevPlugin from "./vite/__plugins/hono-dev-plugin";
import assetOptimizerPlugin from "./vite/__plugins/asset-optimizer-plugin";
import { forbiddenCopy, forbiddenLanguage } from "./src/shared/yacht-forbidden";
import ports from "../../__ports.cjs";

const root = path.resolve(__dirname, "../..");

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, root, "");
  Object.assign(process.env, env);

  return {
    // All env files live at the repo root — keep Vite's own env loading there too,
    // so packages/web/.env* files can never shadow the root .env.
    envDir: root,
    plugins: [
      {
        name: 'yacht-403-preview',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            const pathname = req.url?.split('?')[0] ?? '';
            const lang = forbiddenLanguage(pathname);
            if (!lang || (req.method !== 'GET' && req.method !== 'HEAD')) return next();
            try {
              const template = await readFile(path.join(server.config.root, 'index.html'), 'utf8');
              const body = await server.transformIndexHtml(pathname, template
                .replace('<html lang="it">', `<html lang="${lang}">`)
                .replace(/<title>[^<]*<\/title>/, `<title>${forbiddenCopy[lang].title} (403) | Yacht Design</title>`));
              res.writeHead(403, { 'Content-Type':'text/html; charset=utf-8', 'X-Robots-Tag':'noindex', 'Cache-Control':'no-store' });
              res.end(req.method === 'HEAD' ? undefined : body);
            } catch (error) { next(error); }
          });
        },
      },
      honoDevPlugin(),
      react(),
      runableAnalyticsPlugin(),
      tailwind(),
      assetOptimizerPlugin(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src/web"),
      },
    },
    server: {
      port: ports.website,
      strictPort: true,
      allowedHosts: true,
      hmr: { overlay: false },
      cors: false,
      // Local preview only: WordPress renders these pages in its own PHP instance.
      proxy: {
        '^/restyling(?:/|$)': {
          target: 'http://127.0.0.1:8231',
          changeOrigin: true,
          headers: { 'X-Yacht-Preview-Prefix': '/restyling' },
          rewrite: value => (value.replace(/^\/restyling(?=\/|$)/, '') || '/'),
        },
      },
    },
  };
});
