import { NextResponse } from 'next/server';
import { VISTAS_GUIDES, guidePath } from '@/constants/vistas-guides';
import { VISTAS_NEIGHBORHOODS } from '@/constants/vistas-neighborhoods';
import { getSiteUrl } from '@/lib/site-url';

type SitemapImage = {
  path: string;
  pagePath: string;
  title: string;
  caption: string;
};

/**
 * Only images that appear on live, indexable, self-canonical pages from `sitemap.ts`.
 * Page URLs must never redirect, and off-area template images are intentionally excluded.
 */
const IMAGES: readonly SitemapImage[] = [
  ...VISTAS_GUIDES.map((guide) => ({
    path: guide.heroImage,
    pagePath: guidePath(guide),
    title: guide.h1,
    caption: guide.heroFigureAlt,
  })),
  ...VISTAS_NEIGHBORHOODS.map((hood) => ({
    path: hood.heroImage,
    pagePath: `/communities/${hood.slug}`,
    title: `${hood.name} - The Vistas Summerlin`,
    caption: hood.heroAlt,
  })),
  {
    path: '/subcommunities/IMG_0737.JPG',
    pagePath: '/communities/barrington',
    title: 'Barrington Community - The Vistas Summerlin',
    caption: 'Barrington Community in The Vistas Summerlin, Las Vegas, NV',
  },
  {
    path: '/subcommunities/IMG_0738.JPG',
    pagePath: '/communities/kingwood',
    title: 'Kingwood Community - The Vistas Summerlin',
    caption: 'Kingwood Community in The Vistas Summerlin, Las Vegas, NV',
  },
  {
    path: '/subcommunities/IMG_0739.JPG',
    pagePath: '/communities/santalina',
    title: 'Santalina Community - The Vistas Summerlin',
    caption: 'Santalina Community in The Vistas Summerlin, Las Vegas, NV',
  },
  {
    path: '/images/dr-jan-duffy.png',
    pagePath: '/about',
    title: 'Dr. Jan Duffy, REALTOR',
    caption: 'Dr. Jan Duffy, Las Vegas real estate agent for The Vistas Summerlin',
  },
  {
    path: '/logo.png',
    pagePath: '',
    title: 'The Vistas Summerlin logo',
    caption: 'The Vistas Summerlin | Homes by Dr. Jan Duffy logo',
  },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET() {
  const baseUrl = getSiteUrl();

  const byPage = new Map<string, SitemapImage[]>();
  for (const image of IMAGES) {
    byPage.set(image.pagePath, [...(byPage.get(image.pagePath) ?? []), image]);
  }

  const urls = [...byPage.entries()]
    .map(([pagePath, images]) => {
      const imageXml = images
        .map(
          (image) => `    <image:image>
      <image:loc>${escapeXml(`${baseUrl}${image.path}`)}</image:loc>
      <image:caption>${escapeXml(image.caption)}</image:caption>
      <image:title>${escapeXml(image.title)}</image:title>
    </image:image>`,
        )
        .join('\n');
      return `  <url>
    <loc>${escapeXml(`${baseUrl}${pagePath}`)}</loc>
${imageXml}
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
