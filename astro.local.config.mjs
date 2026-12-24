import { defineConfig } from 'astro/config';
import productionConfig from './astro.config.mjs';

// Local content development on Node.js only. The Cloudflare production adapter
// and cache are intentionally not used here; D1/KV/Workers bindings are not emulated.
// This configuration must never be used for a production build.
const { adapter: _adapter, cache: _cache, ...localConfig } = productionConfig;
if (!process.argv.includes('dev')) {
  throw new Error('astro.local.config.mjs is for astro dev only. Use the standard production configuration for builds/deploys.');
}

// Keep content preview read-only for server-side actions; the real Cloudflare
// runtime is needed for API/admin writes. Avoid sending a contact email or
// touching remote data while testing page appearance locally.
const localContentPreviewGuard = {
  name: 'local-content-preview-guard',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const method = req.method || 'GET';
      const pathname = (req.url || '').split('?')[0];
      if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && /^\/(api|admin)(\/|$)/.test(pathname)) {
        res.statusCode = 503;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ success: false, message: 'Server-side actions are disabled in local content preview. Use the verified Cloudflare development runtime to test them.' }));
        return;
      }
      next();
    });
  },
};
export default defineConfig({
  ...localConfig,
  vite: { ...localConfig.vite, plugins: [...(localConfig.vite?.plugins || []), localContentPreviewGuard] },
});
