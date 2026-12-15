// The list of pages for search engines (Google, Bing), at /sitemap.xml.
// Built from the page files, so a new page is listed without editing this file.
const site = 'https://www.musicall.lu';

export function GET() {
  const files = Object.keys(import.meta.glob('./**/*.astro'));
  const urls = files
    .filter((f) => !f.includes('404') && !f.includes('thanks') && !f.includes('['))
    .map((f) => f.replace(/^\./, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, '$1'))
    .map((p) => (p.endsWith('/') ? p : p + '/'))
    .sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site}${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
