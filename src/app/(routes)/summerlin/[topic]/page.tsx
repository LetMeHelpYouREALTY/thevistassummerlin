import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuideView } from '@/components/sections/guide-view';
import { getGuide, getGuidesForSection, guidePath } from '@/constants/vistas-guides';
import { siteAbsoluteUrl } from '@/lib/site-url';

const SECTION = 'summerlin' as const;

type PageProps = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getGuidesForSection(SECTION).map((g) => ({ topic: g.topic }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { topic } = await params;
  const guide = getGuide(SECTION, topic);
  if (!guide) return { title: 'Guide not found', robots: { index: false, follow: false } };
  const url = siteAbsoluteUrl(guidePath(guide));
  return {
    title: { absolute: guide.title },
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      type: 'article',
      images: [{ url: siteAbsoluteUrl(guide.heroImage), width: 1280, height: 720, alt: guide.heroFigureAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
      images: [siteAbsoluteUrl(guide.heroImage)],
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { topic } = await params;
  const guide = getGuide(SECTION, topic);
  if (!guide) notFound();
  return <GuideView guide={guide} />;
}
