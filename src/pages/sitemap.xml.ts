import type { APIContext } from 'astro';
import { companies } from '../data/work';
import { getIssues } from '../lib/digest';
import { pluginsDraft } from '../data/plugins';

export async function GET({ site }: APIContext) {
  const base = site ?? new URL('https://www.patrickmbourget.com');
  const issues = await getIssues();
  const paths = ['/', '/work', ...companies.map((c) => `/work/${c.slug}`), '/digest', ...issues.map((i) => `/digest/${i.id}`), '/local-models', ...(pluginsDraft ? [] : ['/plugins']), '/audio', '/about'];
  const urls = paths.map((p) => `<url><loc>${new URL(p, base).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
