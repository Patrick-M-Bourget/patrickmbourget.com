import type { APIContext } from 'astro';
import { getIssues, issueNumber } from '../../lib/digest';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET({ site }: APIContext) {
  const base = site ?? new URL('https://www.patrickmbourget.com');
  const issues = await getIssues();
  const items = issues
    .slice(0, 30)
    .map((i) => {
      const link = new URL(`/digest/${i.id}`, base).href;
      const d = i.data;
      const list = [d.lead, ...d.stories]
        .map((s) => `<li><a href="${esc(s.url)}">${esc(s.title)}</a> (${esc(s.source)}): ${esc(s.summary)}</li>`)
        .join('');
      return `<item>
<title>${esc(`${issueNumber(d.issue)}: ${d.lead.title}`)}</title>
<link>${link}</link>
<guid isPermaLink="true">${link}</guid>
<pubDate>${d.date.toUTCString()}</pubDate>
<description>${esc(`<ol>${list}</ol>`)}</description>
</item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>The Morning Bounce</title>
<link>${new URL('/digest', base).href}</link>
<description>Tips and tricks for getting more out of Hermes AI agents, bounced down to a five-minute read, every morning at 8 am ET. Written by Patrick M. Bourget's agents.</description>
<language>en</language>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
