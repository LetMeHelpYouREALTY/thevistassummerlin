import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  alternates: { canonical: `${getSiteUrl()}/communities/summerlin-west` },
};

export default function SummerlinWestLayout({ children }: { children: ReactNode }) {
  return children;
}
