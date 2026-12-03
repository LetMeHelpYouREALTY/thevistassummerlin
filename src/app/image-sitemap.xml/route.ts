import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { getSiteUrl } from '@/lib/site-url';

export async function GET() {
  const baseUrl = getSiteUrl();
  
  try {
    // Get community images from public/subcommunities directory
    const subcommunitiesPath = path.join(process.cwd(), 'public', 'subcommunities');
    const files = await fs.readdir(subcommunitiesPath);
    const imageFiles = files.filter(file => 
      file.toLowerCase().endsWith('.jpg') || 
      file.toLowerCase().endsWith('.jpeg') || 
      file.toLowerCase().endsWith('.png') ||
      file.toLowerCase().endsWith('.webp')
    );

    // Get community names from neighborhoods
    const communityImages = imageFiles.map(file => {
      const slug = file.replace(/\.(jpg|jpeg|png|webp)$/i, '').toLowerCase();
      let communityName = 'The Vistas Summerlin';
      
      // Map filenames to community names
      const nameMap: Record<string, string> = {
        'img_0737': 'Barrington Community',
        'img_0738': 'Kingwood Community', 
        'img_0739': 'Santalina Community'
      };

      // img-07xx photo URLs 308 to these community pages, so reference the destinations directly
      const pageSlugMap: Record<string, string> = {
        'img_0737': 'barrington',
        'img_0738': 'kingwood',
        'img_0739': 'santalina'
      };
      
      communityName = nameMap[slug] || 'Luxury Home in The Vistas Summerlin';
      
      return {
        url: `${baseUrl}/subcommunities/${file}`,
        caption: `${communityName} - Luxury homes in The Vistas Summerlin, Las Vegas`,
        title: `${communityName} - The Vistas Summerlin Real Estate`,
        pageUrl: `${baseUrl}/communities/${pageSlugMap[slug] ?? slug.replace('img_', 'img-')}`
      };
    });

    // Add other key images
    const keyImages = [
      {
        url: `${baseUrl}/berkshire-hathaway-logo.png`,
        caption: 'The Vistas Summerlin office mark',
        title: 'The Vistas Summerlin',
        pageUrl: `${baseUrl}/about`
      },
      {
        url: `${baseUrl}/logo.png`,
        caption: 'The Vistas Summerlin Logo - Luxury Real Estate',
        title: 'The Vistas Summerlin Logo',
        pageUrl: baseUrl
      }
    ];

    const allImages = [...communityImages, ...keyImages];

    const imageSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allImages.map(img => `  <url>
    <loc>${img.pageUrl}</loc>
    <image:image>
      <image:loc>${img.url}</image:loc>
      <image:caption><![CDATA[${img.caption}]]></image:caption>
      <image:title><![CDATA[${img.title}]]></image:title>
    </image:image>
  </url>`).join('\n')}
</urlset>`;

    return new NextResponse(imageSitemap, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });
  } catch (error) {
    console.error('Error generating image sitemap:', error);
    
    // Fallback minimal image sitemap
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}</loc>
    <image:image>
      <image:loc>${baseUrl}/logo.png</image:loc>
      <image:caption><![CDATA[The Vistas Summerlin Logo - Luxury Real Estate]]></image:caption>
      <image:title><![CDATA[The Vistas Summerlin Logo]]></image:title>
    </image:image>
  </url>
</urlset>`;

    return new NextResponse(fallbackSitemap, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  }
}
