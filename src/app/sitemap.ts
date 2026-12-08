import { MetadataRoute } from 'next'
import { getAllPageSitemapUrls } from '@/lib/sitemap-entries'

/**
 * Combined page sitemap (static + communities + guides).
 * Sectioned mirrors live at `/sitemaps/{pages|communities|guides}.xml`.
 * Submit `/sitemap-index.xml` in Search Console to cover all sitemaps at once.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // `NEXT_PUBLIC_BASE_URL` should match the canonical Search Console property host.
  return getAllPageSitemapUrls().map((url) => ({ url }))
}
