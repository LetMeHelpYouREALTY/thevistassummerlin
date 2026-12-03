import { NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/site-url';

export async function GET() {
  const baseUrl = getSiteUrl();
  
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Vistas Summerlin - Luxury Homes by Dr. Jan Duffy</title>
    <link>${baseUrl}</link>
    <description>Homes and market updates in The Vistas Summerlin, Summerlin West, Las Vegas. Real estate guidance from Dr. Jan Duffy. Office: 11312 Parkside Way. Call (702) 500-0607.</description>
    <language>en-us</language>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    
    <item>
      <title>Homes in The Vistas Summerlin | Dr. Jan Duffy</title>
      <link>${baseUrl}/communities</link>
      <description>Browse the 28 subcommunities of The Vistas Summerlin in Summerlin West, Las Vegas, with local guidance from Dr. Jan Duffy.</description>
      <guid isPermaLink="true">${baseUrl}/communities</guid>
    </item>
    
    <item>
      <title>Market Analysis - Summerlin Real Estate Trends</title>
      <link>${baseUrl}/market-analysis</link>
      <description>Current market insights and trends for luxury real estate in Summerlin, Las Vegas. Expert analysis from Dr. Jan Duffy.</description>
      <guid isPermaLink="true">${baseUrl}/market-analysis</guid>
    </item>
    
    <item>
      <title>Home Valuation Service - Free Market Assessment</title>
      <link>${baseUrl}/valuation</link>
      <description>Get your free home valuation from Dr. Jan Duffy. Professional market assessment for properties in The Vistas Summerlin and surrounding areas.</description>
      <guid isPermaLink="true">${baseUrl}/valuation</guid>
    </item>
    
    <item>
      <title>Property Search - Find Your Dream Home</title>
      <link>${baseUrl}/search</link>
      <description>Search luxury homes in The Vistas Summerlin with advanced filters. Find your perfect property with Dr. Jan Duffy's expert guidance.</description>
      <guid isPermaLink="true">${baseUrl}/search</guid>
    </item>
    
    <item>
      <title>Community Guide - Living in The Vistas Summerlin</title>
      <link>${baseUrl}/community-guide</link>
      <description>Complete guide to life in The Vistas Summerlin including amenities, schools, dining, and lifestyle features.</description>
      <guid isPermaLink="true">${baseUrl}/community-guide</guid>
    </item>
    
    <item>
      <title>Investment Opportunities in Summerlin Real Estate</title>
      <link>${baseUrl}/investment</link>
      <description>Explore real estate investment opportunities in Summerlin with expert guidance from Dr. Jan Duffy.</description>
      <guid isPermaLink="true">${baseUrl}/investment</guid>
    </item>
    
    <item>
      <title>Featured Property - 11773 Golden Moments Avenue</title>
      <link>${baseUrl}/properties/11773-golden-moments-avenue</link>
      <description>Exquisite luxury home featuring modern amenities and stunning views in The Vistas Summerlin.</description>
      <guid isPermaLink="true">${baseUrl}/properties/11773-golden-moments-avenue</guid>
    </item>
  </channel>
</rss>`;

  return new NextResponse(feed, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
