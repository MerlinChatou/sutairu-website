import iconsMeta from "@merlin-chatou/sutairu/icons-meta";
import { SITE_URL, canonicalUrl } from "../docs/v1/lib/icons/iconUrl.js";

const PAGES = ["/", "/install", "/playground", "/design-system", "/legal"];

export function GET() {
  const urls = [
    ...PAGES.map((path) => SITE_URL + path),
    canonicalUrl(),
    ...iconsMeta.icons.map(({ name }) => canonicalUrl(name)),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `<url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "content-type": "application/xml", "cache-control": "public, max-age=3600" },
  });
}
