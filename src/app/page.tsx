import type { Metadata } from 'next';
import Home from './home';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  alternates: { canonical: getSiteUrl() },
};

export default function Page() {
  return <Home />;
}
