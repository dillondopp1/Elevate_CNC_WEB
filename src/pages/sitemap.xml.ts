import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { PRODUCTS } from '../lib/products.js';

/**
 * Generated, not hand-maintained. The blog posts on a schedule, so a static
 * sitemap would silently go stale the moment a new post went up.
 * (@astrojs/sitemap is incompatible with this Astro version, hence by hand.)
 */
const SITE = 'https://elevatecnc.netlify.app';

export const GET: APIRoute = async () => {
  const staticPaths = [
    { url: '/', priority: '1.0' },
    { url: '/machines', priority: '0.9' },
    { url: '/quote', priority: '0.9' },
    { url: '/blog', priority: '0.8' },
    { url: '/roi', priority: '0.7' },
    { url: '/what-to-expect', priority: '0.7' },
    { url: '/financing', priority: '0.6' },
    { url: '/faq', priority: '0.6' },
    { url: '/about', priority: '0.5' },
    { url: '/support', priority: '0.5' },
    { url: '/privacy', priority: '0.2' },
    { url: '/terms', priority: '0.2' },
  ];

  const machinePaths = PRODUCTS.flatMap(p => [
    { url: `/machines/${p.slug}`, priority: '0.9' },
    { url: `/machines/${p.slug}/spec`, priority: '0.5' },
  ]);

  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const postPaths = posts.map(p => ({
    url: `/blog/${p.slug}`,
    priority: '0.7',
    lastmod: (p.data.updated ?? p.data.date).toISOString().slice(0, 10),
  }));

  const entries = [...staticPaths, ...machinePaths, ...postPaths]
    .map(e => `  <url><loc>${SITE}${e.url}</loc>` +
      (('lastmod' in e && e.lastmod) ? `<lastmod>${e.lastmod}</lastmod>` : '') +
      `<priority>${e.priority}</priority></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
