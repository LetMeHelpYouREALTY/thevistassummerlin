import { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/site-url'

const DISALLOW = ['/private/', '/admin/', '/api/']

/**
 * Search and AI answer-engine crawlers that may read the site so Dr. Jan Duffy's
 * Vistas Summerlin facts can be cited in AI answers. Training-only crawlers are not listed.
 */
const AI_SEARCH_AGENTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Google-Extended',
  'Applebot',
  'Bingbot',
]

export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl()
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: 'Googlebot', allow: '/', disallow: DISALLOW },
      { userAgent: AI_SEARCH_AGENTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: [
      `${site}/sitemap.xml`,
      `${site}/image-sitemap.xml`,
      `${site}/feed.xml`,
    ],
  }
}
