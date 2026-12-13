import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// BASE_PATH : sous-dossier de publication.
//   - Vercel ou domaine personnalisé : "/" (par défaut)
//   - GitHub Pages (https://<user>.github.io/<repo>/) : "/<repo>/" (défini par le workflow)
const base = process.env.BASE_PATH || '/';

// SITE_URL : URL publique complète du site, nécessaire pour que l'aperçu
// Open Graph (LinkedIn…) trouve l'image. Déduite automatiquement sur Vercel
// et dans le workflow GitHub Pages ; sinon à fournir via la variable SITE_URL.
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/+$/, '');

function siteUrlPlugin() {
  return {
    name: 'inject-site-url',
    transformIndexHtml(html) {
      // Sans SITE_URL, on retombe sur des chemins relatifs à la base (aperçu local).
      const root = siteUrl ? `${siteUrl}/` : base;
      return html.replaceAll('%SITE_ROOT%', root);
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
});
