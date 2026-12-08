import { getSiteUrl } from '@/lib/site-url'
import {
  SITEMAP_SECTIONS,
  buildSitemapIndexXml,
  xmlResponse,
} from '@/lib/sitemap-entries'

/**
 * Sitemap index for Search Console “Add a new sitemap”.
 * Submit: `sitemap-index.xml`
 *
 * Lists sectioned page sitemaps + the image sitemap. The combined `/sitemap.xml`
 * stays live for the existing GSC submission and is intentionally omitted here
 * so Google does not double-count the same URLs under two page sitemaps.
 *
 * @see https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps
 */
export async function GET() {
  const site = getSiteUrl()
  const lastmod = new Date().toISOString()

  const xml = buildSitemapIndexXml([
    ...SITEMAP_SECTIONS.map((section) => ({
      loc: `${site}/sitemaps/${section}.xml`,
      lastmod,
    })),
    {
      loc: `${site}/image-sitemap.xml`,
      lastmod,
    },
  ])

  return xmlResponse(xml)
}
