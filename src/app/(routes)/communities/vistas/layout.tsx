import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: { absolute: 'The Vistas Summerlin Overview | Dr. Jan Duffy' },
  description:
    'Overview of The Vistas Summerlin, a Summerlin West village of 28 subcommunities in Las Vegas 89138, with local pricing guidance from Dr. Jan Duffy.',
  alternates: { canonical: `${getSiteUrl()}/communities/vistas` },
};

export default function VistasLayout({ children }: { children: ReactNode }) {
  return children;
}
