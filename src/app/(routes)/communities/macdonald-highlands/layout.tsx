import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  alternates: { canonical: `${getSiteUrl()}/communities/macdonald-highlands` },
};

export default function MacdonaldHighlandsLayout({ children }: { children: ReactNode }) {
  return children;
}
