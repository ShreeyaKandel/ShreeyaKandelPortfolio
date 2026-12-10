import { site } from "../data/profile";
import { abs } from "../lib/text";

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${site.url}</loc>
    <lastmod>${site.modified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${abs(site.photo)}</image:loc><image:title>Shreeya Kandel, Chartered Accountant in Oslo</image:title></image:image>
  </url>
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
