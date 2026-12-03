import type { Metadata } from 'next';
import Home from './home';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: { absolute: 'Homes for Sale in The Vistas Summerlin | Dr. Jan Duffy' },
  alternates: { canonical: getSiteUrl() },
};

export default function Page() {
  return <Home />;
}
