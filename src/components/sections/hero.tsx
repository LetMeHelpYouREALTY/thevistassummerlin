import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Phone, Search, ArrowRight } from 'lucide-react';

const FEATURED_COMMUNITIES = [
  { name: 'Canterra', href: '/communities/canterra' },
  { name: 'Kingwood', href: '/communities/kingwood' },
  { name: 'Barrington', href: '/communities/barrington' },
  { name: 'Altessa', href: '/communities/altessa' },
  { name: 'Portofino', href: '/communities/portofino' },
  { name: 'Santalina', href: '/communities/santalina' },
] as const;

/**
 * Hero is LCP-critical: server component, one priority image, no mount-delayed opacity.
 * The background is an AI-generated illustration; it does not depict a specific listing.
 */
export default function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink-950 text-ivory">
      <Image
        src="/images/home/hero-summerlin-luxury-home.jpg"
        alt="Luxury desert home with reflecting pool at sunset beneath the Red Rock mountains near The Vistas Summerlin, Las Vegas"
        fill
        priority
        sizes="100vw"
        quality={80}
        className="object-cover object-[70%_center]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/10"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl space-y-8">
          <div className="flex items-center gap-4">
            <Image
              src="/images/dr-jan-duffy.png"
              alt="Dr. Jan Duffy, real estate agent for The Vistas Summerlin in Las Vegas"
              width={72}
              height={72}
              priority
              className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-gold-400"
            />
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-300 sm:text-sm">
              Dr. Jan Duffy &middot; The Vistas Summerlin
            </p>
          </div>

          <h1 className="hero-headline text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="block text-ivory">Find Your Home in</span>
            <span className="block text-gold-400">The Vistas Summerlin</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ivory/85 sm:text-xl">
            I have worked every Vistas subcommunity since 2009. Pricing in Kingwood is different from Santalina.
            I will show you where buyers are paying a premium this month.
          </p>

          <div className="rounded-sm border border-gold-400/30 bg-ink-950/70 p-4 backdrop-blur-md sm:p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-gold-300">Search The Vistas</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/search"
                className="flex flex-1 items-center gap-3 rounded-sm bg-ivory px-4 py-3.5 text-ink-900 transition hover:bg-white"
              >
                <Search className="h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                <span className="text-sm sm:text-base">Search all homes for sale in The Vistas</span>
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold-400 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-ink-900 transition hover:bg-gold-300"
              >
                See listings
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Featured communities">
              {FEATURED_COMMUNITIES.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="inline-block rounded-full border border-ivory/25 px-3.5 py-1.5 text-sm text-ivory/90 transition hover:border-gold-400 hover:text-gold-300"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/communities"
                  className="inline-block rounded-full px-3.5 py-1.5 text-sm text-gold-300 underline-offset-4 hover:underline"
                >
                  All 28 communities
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href="tel:+17025000607"
              className="inline-flex items-center gap-2 text-base font-medium text-ivory transition hover:text-gold-300"
            >
              <Phone className="h-5 w-5 text-gold-400" aria-hidden />
              Call Dr. Jan: (702) 500-0607
            </a>
            <Link
              href="/valuation"
              className="inline-flex items-center gap-2 text-base text-ivory/85 underline-offset-4 transition hover:text-gold-300 hover:underline"
            >
              Selling? Get your Vistas home value
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-ivory/70 md:block">
        <ChevronDown className="h-6 w-6 motion-safe:animate-bounce" aria-hidden />
      </div>
    </section>
  );
}
