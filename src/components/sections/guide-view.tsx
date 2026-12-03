import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { PhotoBackdrop } from '@/components/sections/photo-backdrop';
import { CalendlyButton } from '@/components/CalendlyButton';
import { VistasRealScoutOfficeListings } from '@/components/VistasRealScoutOfficeListings';
import { BreadcrumbSchema, FAQSchema } from '@/components/StructuredData';
import { JsonLd } from '@/components/json-ld';
import { GUIDE_LAST_VERIFIED, guidePath, type Guide, type GuideBlock } from '@/constants/vistas-guides';
import { GBP_OFFICE_ADDRESS, gbpTelHref } from '@/lib/gbp';
import { siteAbsoluteUrl } from '@/lib/site-url';

const REALSCOUT_ONBOARDING = 'http://drjanduffy.realscout.com/onboarding';

function GuideTable({ table }: { table: NonNullable<GuideBlock['table']> }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-ink-200">
      <table className="w-full text-left text-sm text-ink-800">
        <caption className="bg-ink-50 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-600">
          {table.caption}
        </caption>
        <thead className="bg-ink-100 text-ink-900">
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')} className="border-t border-ink-100 align-top">
              {row.map((cell, i) => (
                <td key={`${row[0]}-${table.headers[i]}`} className={i === 0 ? 'px-4 py-3 font-medium' : 'px-4 py-3'}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GuideBlockView({ block }: { block: GuideBlock }) {
  return (
    <section className="py-12 bg-white text-ink-800 border-t border-ink-100 first:border-t-0">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl text-ink-900 mb-6">{block.h2}</h2>
        {block.intro?.map((p) => (
          <p key={p.slice(0, 48)} className="text-lg leading-relaxed mb-4">
            {p}
          </p>
        ))}
        {block.figure ? (
          <figure className="my-8 overflow-hidden rounded-xl border border-ink-100">
            <Image
              src={block.figure.src}
              alt={block.figure.alt}
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 896px, 100vw"
              quality={75}
              className="h-auto w-full"
            />
            <figcaption className="bg-ink-50 px-4 py-2 text-xs text-ink-600">{block.figure.caption}</figcaption>
          </figure>
        ) : null}
        {block.subsections?.map((sub) => (
          <div key={sub.h3} className="mt-6">
            <h3 className="text-xl font-semibold text-ink-900 mb-2">{sub.h3}</h3>
            {sub.body.map((p) => (
              <p key={p.slice(0, 48)} className="leading-relaxed mb-3">
                {p}
              </p>
            ))}
            {sub.bullets ? (
              <ul className="list-disc pl-6 space-y-1">
                {sub.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
        {block.table ? (
          <div className="my-6">
            <GuideTable table={block.table} />
          </div>
        ) : null}
        {block.bullets ? (
          <ul className="list-disc pl-6 space-y-2 my-4 leading-relaxed">
            {block.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : null}
        {block.numbered ? (
          <ol className="list-decimal pl-6 space-y-2 my-4 leading-relaxed">
            {block.numbered.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        ) : null}
        {block.outro?.map((p) => (
          <p key={p.slice(0, 48)} className="leading-relaxed mt-4">
            {p}
          </p>
        ))}
        {block.showListings ? (
          <div className="mt-6 rounded-xl border border-ink-100 bg-white p-4 shadow-sm">
            <VistasRealScoutOfficeListings sort-order="STATUS_AND_SIGNIFICANT_CHANGE" listing-status="For Sale" property-types="SFR,LAL" />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function GuideView({ guide }: { guide: Guide }) {
  const path = guidePath(guide);
  const url = siteAbsoluteUrl(path);
  const breadcrumbItems = [
    { name: 'Home', url: siteAbsoluteUrl('/') },
    { name: 'Community Guide', url: siteAbsoluteUrl('/community-guide') },
    { name: guide.h1, url },
  ];
  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: guide.h1,
    description: guide.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': siteAbsoluteUrl('/#website') },
    about: { '@type': 'Place', name: 'The Vistas, Summerlin, Las Vegas, NV' },
    author: { '@id': siteAbsoluteUrl('/#dr-jan-duffy') },
    primaryImageOfPage: { '@type': 'ImageObject', url: siteAbsoluteUrl(guide.heroImage) },
  };

  return (
    <>
      <JsonLd id={`webpage-${guide.section}-${guide.topic}`} data={webPage} />
      <BreadcrumbSchema items={breadcrumbItems} />
      <FAQSchema items={guide.faqs} />
      <Navigation />
      <main className="flex-grow">
        <section className="relative overflow-hidden bg-ink-950 py-24 text-white">
          <PhotoBackdrop src={guide.heroImage} priority />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-200">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <span aria-hidden> / </span>
              <Link href="/community-guide" className="hover:underline">
                Community Guide
              </Link>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold-300">{guide.eyebrow}</p>
            <h1 className="font-heading text-4xl sm:text-5xl leading-tight mb-6">{guide.h1}</h1>
            <p className="text-lg sm:text-xl leading-relaxed text-ink-100 max-w-3xl">{guide.lead}</p>
            <p className="mt-6 text-sm text-ink-200">Last verified {GUIDE_LAST_VERIFIED}. Details change, so confirm before you rely on them.</p>
          </div>
        </section>

        {guide.blocks.map((block) => (
          <GuideBlockView key={block.h2} block={block} />
        ))}

        <section className="py-12 bg-ink-50 text-ink-800 border-t border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl text-ink-900 mb-6">Frequently asked questions</h2>
            <div className="space-y-6">
              {guide.faqs.map((f) => (
                <div key={f.question}>
                  <h3 className="text-lg font-semibold text-ink-900 mb-1">{f.question}</h3>
                  <p className="leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-white text-ink-800 border-t border-ink-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl text-ink-900 mb-4">Related guides</h2>
              <ul className="space-y-2">
                {guide.related.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex items-center gap-2 text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
                      {l.label}
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-heading text-2xl text-ink-900 mb-4">Sources</h2>
              <ul className="space-y-2 text-sm">
                {guide.sources.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gold-700">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-ink-600">
                Select photos are AI-generated illustrations and do not depict specific listings or businesses.
              </p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-ink-950 py-16 text-white">
          <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl mb-4">{guide.cta.heading}</h2>
            <p className="text-lg text-ink-100 mb-8">{guide.cta.body}</p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={REALSCOUT_ONBOARDING} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Start a Home Search
              </a>
              <CalendlyButton
                utmCampaign={`guide-${guide.section}-${guide.topic}`}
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
