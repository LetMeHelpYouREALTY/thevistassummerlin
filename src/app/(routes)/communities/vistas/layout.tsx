import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  alternates: { canonical: `${getSiteUrl()}/communities/vistas` },
};

export default function VistasLayout({ children }: { children: ReactNode }) {
  return children;
}
