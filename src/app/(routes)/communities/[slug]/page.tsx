import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Phone } from 'lucide-react';
import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { PhotoBackdrop } from '@/components/sections/photo-backdrop';
import { CalendlyButton } from '@/components/CalendlyButton';
import { VistasRealScoutOfficeListings } from '@/components/VistasRealScoutOfficeListings';
import { BreadcrumbSchema, CommunitySchema, FAQSchema } from '@/components/StructuredData';
import {
  VISTAS_NEIGHBORHOODS,
  VISTAS_NEIGHBORHOOD_NOTE,
  getVistasNeighborhood,
} from '@/constants/vistas-neighborhoods';
import { GBP_OFFICE_ADDRESS, gbpTelHref } from '@/lib/gbp';
import { siteAbsoluteUrl } from '@/lib/site-url';

const REALSCOUT_ONBOARDING = 'http://drjanduffy.realscout.com/onboarding';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return VISTAS_NEIGHBORHOODS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const hood = getVistasNeighborhood(slug);
  if (!hood) return { title: 'Community not found', robots: { index: false, follow: false } };
  const url = siteAbsoluteUrl(`/communities/${hood.slug}`);
  const title = `${hood.name} Homes | The Vistas Summerlin, Las Vegas`;
  const description = `${hood.name} in The Vistas, Summerlin West, Las Vegas 89138: ${hood.headline.toLowerCase()}, builder and build-year details, and what to confirm before you buy. Dr. Jan Duffy, REALTOR.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [{ url: siteAbsoluteUrl(hood.heroImage), width: 1280, height: 720, alt: hood.heroAlt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [siteAbsoluteUrl(hood.heroImage)] },
  };
}

export default async function CommunityPage({ params }: PageProps) {
  const { slug } = await params;
  const hood = getVistasNeighborhood(slug);
  if (!hood) notFound();

  const url = siteAbsoluteUrl(`/communities/${hood.slug}`);
  const facts: Array<[string, string]> = [
    ['Builder', hood.builder ?? 'Not confirmed in public sources'],
    ['Years built', hood.yearsBuilt],
    ['Number of homes', hood.homeCount],
    ['Home type', hood.homeType],
    ['Access', hood.access],
    ['Home sizes', hood.sizes],
    ['Stories', hood.stories],
    ['Architecture', hood.styleNote],
  ];

  return (
    <>
      <CommunitySchema
        communityName={hood.name}
        description={`${hood.name} is a ${hood.access.toLowerCase()} neighborhood in The Vistas, Summerlin West, Las Vegas, Nevada 89138.`}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: siteAbsoluteUrl('/') },
          { name: 'Communities', url: siteAbsoluteUrl('/communities') },
          { name: hood.name, url },
        ]}
      />
      <FAQSchema items={hood.faqs} />
      <Navigation />
      <main className="flex-grow">
        <section className="relative overflow-hidden bg-ink-950 py-24 text-white">
          <PhotoBackdrop src={hood.heroImage} priority />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-200">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span aria-hidden> / </span>
              <Link href="/communities" className="hover:underline">
                Communities
              </Link>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold-300">The Vistas, Summerlin West</p>
            <h1 className="font-heading text-4xl sm:text-5xl leading-tight mb-6">
              {hood.name}: {hood.headline}
            </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-ink-100 max-w-3xl">
              {hood.overview[0]}
            </p>
          </div>
        </section>

        <section className="py-12 bg-white text-ink-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl text-ink-900 mb-6">{hood.name} at a glance</h2>
            <dl className="grid gap-px overflow-hidden rounded-lg border border-ink-200 bg-ink-200 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="bg-white p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-600">{label}</dt>
                  <dd className="mt-1 text-ink-900">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-ink-600">{VISTAS_NEIGHBORHOOD_NOTE}</p>
            <figure className="my-10 overflow-hidden rounded-xl border border-ink-100">
              <Image
                src={hood.heroImage}
                alt={hood.heroAlt}
                width={1280}
                height={720}
                sizes="(min-width: 1024px) 896px, 100vw"
                quality={75}
                className="h-auto w-full"
              />
              <figcaption className="bg-ink-50 px-4 py-2 text-xs text-ink-600">
                AI-generated illustration for atmosphere only. It does not depict a specific home or property.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="py-12 bg-white text-ink-800 border-t border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl text-ink-900 mb-6">About {hood.name}</h2>
            {hood.overview.map((p) => (
              <p key={p.slice(0, 48)} className="text-lg leading-relaxed mb-4">
                {p}
              </p>
            ))}
            <h3 className="text-xl font-semibold text-ink-900 mt-8 mb-3">What to confirm before you buy in {hood.name}</h3>
            <ul className="list-disc pl-6 space-y-2 leading-relaxed">
              {hood.whatToCheck.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-12 bg-ink-50 text-ink-800 border-t border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl text-ink-900 mb-6">Homes for sale near {hood.name}</h2>
            <p className="mb-6 leading-relaxed">
              Live listings from Dr. Jan Duffy&apos;s office through RealScout. Availability changes daily; ask for a custom search for {hood.name}.
            </p>
            <div className="rounded-xl border border-ink-100 bg-white p-4 shadow-sm">
              <VistasRealScoutOfficeListings sort-order="STATUS_AND_SIGNIFICANT_CHANGE" listing-status="For Sale" property-types="SFR,LAL" />
            </div>
          </div>
        </section>

        <section className="py-12 bg-white text-ink-800 border-t border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl text-ink-900 mb-6">{hood.name} frequently asked questions</h2>
            <div className="space-y-6">
              {hood.faqs.map((f) => (
                <div key={f.question}>
                  <h3 className="text-lg font-semibold text-ink-900 mb-1">{f.question}</h3>
                  <p className="leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
            <h2 className="font-heading text-2xl text-ink-900 mt-12 mb-4">Nearby guides</h2>
            <ul className="space-y-2">
              {hood.nearby.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex items-center gap-2 text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
                    {l.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative overflow-hidden bg-ink-950 py-16 text-white">
          <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl mb-4">Talk with Dr. Jan about {hood.name}</h2>
            <p className="text-lg text-ink-100 mb-8">
              Get a custom {hood.name} search, current comparable sales, and the HOA details that matter before you make an offer.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={REALSCOUT_ONBOARDING} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Start a Home Search
              </a>
              <CalendlyButton
                utmCampaign={`community-${hood.slug}`}
                label="Schedule time with Dr. Jan"
                className="btn-secondary"
                showIcons={false}
              />
              <a href={gbpTelHref()} className="inline-flex items-center gap-2 text-gold-300 underline underline-offset-4">
                <Phone className="h-4 w-4" aria-hidden />
                Call
              </a>
            </div>
            <p className="mt-8 text-sm text-ink-200">
              Dr. Jan Duffy, REALTOR S.0197614.LLC, Berkshire Hathaway HomeServices Nevada Properties. {GBP_OFFICE_ADDRESS}.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
