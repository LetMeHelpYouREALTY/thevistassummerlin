import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  alternates: { canonical: `${getSiteUrl()}/communities/red-rock` },
};

export default function RedRockLayout({ children }: { children: ReactNode }) {
  return children;
}
