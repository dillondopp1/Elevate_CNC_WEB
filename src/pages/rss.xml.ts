import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const SITE = 'https://elevatecnc.netlify.app';
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
   .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const items = posts.map(p => `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <description>${esc(p.data.description)}</description>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
    </item>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
    <title>Elevate CNC — CNC Router Guides</title>
    <link>${SITE}/blog</link>
    <description>Straight answers on CNC router pricing, tooling and choosing a machine.</description>
    <language>en-us</language>
${items}
  </channel></rss>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
