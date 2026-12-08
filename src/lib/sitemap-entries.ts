import { getNeighborhoodSlugs } from '@/constants/neighborhoods'
import { VISTAS_GUIDES, guidePath } from '@/constants/vistas-guides'
import { getSiteUrl } from '@/lib/site-url'

/**
 * Vistas subcommunity routes that exist in `app/(routes)/communities/*` but are not in
 * `constants/neighborhoods` (e.g. nav-only or extended coverage pages).
 * Keeps XML sitemaps aligned with real 200 URLs for Search Console.
 */
const EXTRA_COMMUNITY_SLUGS = [
  'ashton-park',
  'santaluz',
  'vistas',
  // img-0737/0738/0739 are legacy photo-named URLs that 308 to real community
  // pages (see next.config), so they stay out of the sitemap.
] as const

const STATIC_PATHS = [
  '',
  '/search',
  '/communities',
  '/properties/11773-golden-moments-avenue',
  '/valuation',
  '/sell',
  '/about',
  '/contact',
  '/agents/dr-jan-duffy',
  '/community-guide',
  '/blog',
  '/faq',
  '/testimonials',
  '/market-reports',
  '/market-analysis',
  '/investment',
  '/sold',
  '/press',
  '/privacy',
  '/terms',
] as const

export type SitemapSection = 'pages' | 'communities' | 'guides'

export const SITEMAP_SECTIONS: readonly SitemapSection[] = [
  'pages',
  'communities',
  'guides',
] as const

function absoluteUrl(path: string): string {
  return `${getSiteUrl()}${path}`
}

export function getPageSitemapUrls(): string[] {
  return STATIC_PATHS.map((path) => absoluteUrl(path))
}

export function getCommunitySitemapUrls(): string[] {
  const communitySlugs = [
    ...new Set([...getNeighborhoodSlugs(), ...EXTRA_COMMUNITY_SLUGS]),
  ].sort((a, b) => a.localeCompare(b, 'en'))

  return communitySlugs.map((slug) => absoluteUrl(`/communities/${slug}`))
}

export function getGuideSitemapUrls(): string[] {
  return VISTAS_GUIDES.map((guide) => absoluteUrl(guidePath(guide)))
}

export function getSectionSitemapUrls(section: SitemapSection): string[] {
  switch (section) {
    case 'pages':
      return getPageSitemapUrls()
    case 'communities':
      return getCommunitySitemapUrls()
    case 'guides':
      return getGuideSitemapUrls()
    default: {
      const _exhaustive: never = section
      return _exhaustive
    }
  }
}

/** Combined page URL set (what `/sitemap.xml` serves today). */
export function getAllPageSitemapUrls(): string[] {
  return [
    ...getPageSitemapUrls(),
    ...getCommunitySitemapUrls(),
    ...getGuideSitemapUrls(),
  ]
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function buildUrlSetXml(urls: readonly string[]): string {
  const body = urls
    .map(
      (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
  </url>`,
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`
}

export function buildSitemapIndexXml(
  sitemaps: readonly { loc: string; lastmod?: string }[],
): string {
  const body = sitemaps
    .map((entry) => {
      const lastmod = entry.lastmod
        ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`
        : ''
      return `  <sitemap>
    <loc>${escapeXml(entry.loc)}</loc>${lastmod}
  </sitemap>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</sitemapindex>`
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  })
}
