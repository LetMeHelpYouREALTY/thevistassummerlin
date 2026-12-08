import {
  buildUrlSetXml,
  getSectionSitemapUrls,
  xmlResponse,
} from '@/lib/sitemap-entries'

export async function GET() {
  return xmlResponse(buildUrlSetXml(getSectionSitemapUrls('communities')))
}
