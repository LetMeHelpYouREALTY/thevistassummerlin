import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { BreadcrumbSchema } from '@/components/StructuredData';
import { JsonLd } from '@/components/json-ld';
import { GBP_OFFICE_ADDRESS, gbpTelHref } from '@/lib/gbp';
import { getSiteUrl } from '@/lib/site-url';

const siteUrl = getSiteUrl();
const pageUrl = `${siteUrl}/press`;

export const metadata: Metadata = {
  title: 'Press & Expert Source | Dr. Jan Duffy, The Vistas Summerlin',
  description:
    'Media kit and citation guide for Dr. Jan Duffy, Las Vegas REALTOR for The Vistas Summerlin (89138). Verified contact details, topics, and how to cite local market information.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Press & Expert Source | Dr. Jan Duffy, The Vistas Summerlin',
    description:
      'Verified contact details, topics, and citation guidance for journalists, bloggers, and local organizations covering The Vistas Summerlin in Las Vegas.',
    url: pageUrl,
  },
};

const expertTopics = [
  'Pricing a home for sale in The Vistas Summerlin using recent nearby closings',
  'Differences between Vistas subcommunities for buyers and sellers',
  'Relocating to Summerlin West in Las Vegas: process and timeline',
  'Preparing a Las Vegas home for sale and understanding days on market',
  'Reading local market reports without mistaking averages for your street',
];

const citationFacts = [
  { label: 'Name', value: 'Dr. Jan Duffy' },
  { label: 'Business', value: 'The Vistas Summerlin | Homes by Dr Jan Duffy' },
  { label: 'Established', value: 'September 15, 2007' },
  { label: 'Ownership', value: 'Veteran-owned' },
  { label: 'Service area', value: 'Summerlin West, Las Vegas, NV' },
  { label: 'Hours', value: 'Daily, 8:00 AM to 8:00 PM' },
  { label: 'Brokerage', value: 'Berkshire Hathaway HomeServices Nevada Properties' },
  { label: 'Nevada license', value: 'S.0197614.LLC' },
  { label: 'Office', value: GBP_OFFICE_ADDRESS },
  { label: 'Phone and text', value: '(702) 500-0607' },
  { label: 'Email', value: 'DrJanSells@TheVistasSummerlin.com' },
  { label: 'Website', value: siteUrl },
];

const referenceLinks = [
  { href: '/about', label: 'About Dr. Jan Duffy' },
  { href: '/communities', label: 'All Vistas Summerlin communities' },
  { href: '/market-reports', label: 'Summerlin market reports' },
  { href: '/sold', label: 'Recent Vistas Summerlin sales' },
  { href: '/faq', label: 'Vistas Summerlin FAQ' },
];

export default function PressPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl,
    name: 'Press & Expert Source | Dr. Jan Duffy',
    mainEntity: {
      '@type': 'Person',
      name: 'Dr. Jan Duffy',
      jobTitle: 'REALTOR',
      worksFor: {
        '@type': 'RealEstateAgent',
        name: 'The Vistas Summerlin | Homes by Dr Jan Duffy',
        foundingDate: '2007-09-15',
        telephone: '+1-702-500-0607',
        url: siteUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '11312 Parkside Way',
          addressLocality: 'Las Vegas',
          addressRegion: 'NV',
          postalCode: '89138',
          addressCountry: 'US',
        },
      },
      knowsAbout: expertTopics,
      image: `${siteUrl}/images/dr-jan-duffy.png`,
      url: `${siteUrl}/about`,
    },
  };

  return (
    <>
      <JsonLd id="press-profile-schema" data={schema} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteUrl },
          { name: 'Press & Expert Source', url: pageUrl },
        ]}
      />
      <Navigation />
      <main className="flex-grow dark-luxury-bg text-[#f0eaff]">
        <section className="px-4 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[240px_1fr] md:items-start">
            <Image
              src="/images/dr-jan-duffy.png"
              alt="Dr. Jan Duffy, REALTOR for The Vistas Summerlin in Las Vegas"
              width={240}
              height={300}
              priority
              className="rounded-lg object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold md:text-4xl">
                Press &amp; Expert Source: Dr. Jan Duffy, The Vistas Summerlin
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-blue-100">
                Dr. Jan Duffy is the Las Vegas REALTOR for The Vistas Summerlin in
                Summerlin West (89138). Journalists, bloggers, and local
                organizations can use this page for verified contact details and
                accurate attribution.
              </p>
              <p className="mt-6">
                <a
                  href={gbpTelHref()}
                  className="inline-block rounded-md bg-[#D4A843] px-5 py-3 font-semibold text-[#1a1033] hover:opacity-90"
                >
                  Call (702) 500-0607
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="px-4 pb-12">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-bold">Topics Dr. Jan Duffy can speak to</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-blue-100">
              {expertTopics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 pb-12">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-bold">How to cite and link</h2>
            <p className="mt-4 text-blue-100">
              Please use these details exactly as written. Market figures change,
              so link to the dated page you are citing and include the date you
              viewed it.
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {citationFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-white/15 bg-white/5 p-4"
                >
                  <dt className="text-sm uppercase tracking-[0.12em] text-[#D4A843]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-blue-50">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="px-4 pb-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-bold">Reference pages</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {referenceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-100 underline decoration-[#D4A843] underline-offset-4 hover:text-[#D4A843]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-blue-200">
              Listing information on this site is provided under MLS and IDX
              rules and is deemed reliable but not guaranteed. Berkshire
              Hathaway HomeServices Nevada Properties. Equal Housing
              Opportunity.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
