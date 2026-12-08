import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendlyButton } from '@/components/CalendlyButton';
import Navigation from '@/components/sections/navigation';
import { gbpTelHref, GBP_OFFICE_ADDRESS } from '@/lib/gbp';
import { getSiteUrl } from '@/lib/site-url';


type AgentPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: AgentPageProps): Promise<Metadata> {
  const { id } = await params;
  const canonical = `${getSiteUrl()}/agents/${id}`;

  if (id !== 'dr-jan-duffy') {
    return {
      title: 'Agent Not Found | The Vistas Summerlin',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: 'Dr. Jan Duffy REALTOR | The Vistas Summerlin Expert | Las Vegas NV',
    description:
      'Dr. Jan Duffy (S.0197614.LLC) helps buyers and sellers in The Vistas Summerlin, Summerlin West ZIP 89138. Berkshire Hathaway HomeServices Nevada Properties. Call (702) 500-0607.',
    alternates: { canonical },
    openGraph: {
      title: 'Dr. Jan Duffy REALTOR | The Vistas Summerlin',
      description:
        'Local Vistas Summerlin guidance for buyers and sellers — communities, HOA/SID, schools by address, and live MLS search.',
      url: canonical,
    },
  };
}

export default async function AgentProfilePage({ params }: AgentPageProps) {
  const { id } = await params;
  if (id !== 'dr-jan-duffy') notFound();

  const phoneDisplay = '(702) 500-0607';

  return (
    <>
      <Navigation />
      <main className="max-w-3xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-2">Dr. Jan Duffy, REALTOR®</h1>
        <p className="mb-6 text-lg text-gray-700">
          The Vistas Summerlin · Summerlin West · Las Vegas, NV 89138
        </p>

        <p className="mb-4 text-gray-700 leading-7">
          Dr. Jan Duffy helps buyers and sellers compare The Vistas subcommunities with facts that
          matter on a purchase: builder, plan size, gate access, HOA and Special Improvement District
          (SID) balances, and school zoning by address. She works with Berkshire Hathaway HomeServices
          Nevada Properties (license S.0197614.LLC) and schedules around your calendar — not a
          rigid weekday-only tour block.
        </p>

        <p className="mb-4 text-gray-700 leading-7">
          The Vistas sits in Summerlin West. Inventory and dues vary pocket by pocket, so she starts
          with live MLS data and the neighborhood profiles rather than a one-size price pitch. When
          you are ready to walk a street, she books a showing window that fits work and travel, then
          follows up with clear next steps on offers, contingencies, and closing timelines.
        </p>

        <h2 className="text-xl font-semibold text-gray-900 mt-10 mb-3">How she works with buyers</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          <li>
            Match subcommunities — for example{' '}
            <Link href="/communities/canterra" className="underline">
              Canterra
            </Link>
            ,{' '}
            <Link href="/communities/barrington" className="underline">
              Barrington
            </Link>
            ,{' '}
            <Link href="/communities/kingwood" className="underline">
              Kingwood
            </Link>
            , and{' '}
            <Link href="/communities/altessa" className="underline">
              Altessa
            </Link>{' '}
            — to your maintenance preference and access needs.
          </li>
          <li>
            Pull live listings through{' '}
            <Link href="/search" className="underline">
              MLS search
            </Link>{' '}
            and flag SID/HOA line items before you write an offer.
          </li>
          <li>
            Coordinate inspections, title questions, and lender timelines so you are not guessing
            after days on market move.
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-900 mt-10 mb-3">How she works with sellers</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          <li>
            Price from recent comps in your pocket of The Vistas, not a village-wide average that
            mixes condo and detached product.
          </li>
          <li>
            Prep disclosure packages that include association docs and SID payoff estimates buyers
            will request early.
          </li>
          <li>
            Keep showing feedback tight so you can adjust strategy within the first two weeks if the
            market response is soft.
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-gray-900 mt-10 mb-3">Start with local guides</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-8">
          <li>
            <Link href="/communities" className="underline">
              All Vistas communities
            </Link>
          </li>
          <li>
            <Link href="/vistas/hoa-fees" className="underline">
              HOA and SID fee guide
            </Link>
          </li>
          <li>
            <Link href="/vistas/schools" className="underline">
              Schools by address
            </Link>
          </li>
          <li>
            <Link href="/vistas/getting-around" className="underline">
              Getting around The Vistas
            </Link>
          </li>
          <li>
            <Link href="/market-reports" className="underline">
              Market reports
            </Link>
          </li>
        </ul>

        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Contact</h2>
          <p className="text-gray-700 leading-7 mb-2">
            Phone:{' '}
            <a className="underline" href={gbpTelHref()}>
              {phoneDisplay}
            </a>
          </p>
          <p className="text-gray-700 leading-7 mb-2">
            Email:{' '}
            <a className="underline" href="mailto:DrJanSells@TheVistasSummerlin.com">
              DrJanSells@TheVistasSummerlin.com
            </a>
          </p>
          <p className="text-gray-700 leading-7">Office: {GBP_OFFICE_ADDRESS}</p>
        </section>

        <div className="mb-6">
          <CalendlyButton utmCampaign="agents-profile" />
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/communities" className="underline">
            Explore Communities
          </Link>
          <Link href="/search" className="underline">
            Search Homes
          </Link>
          <Link href="/contact" className="underline">
            Contact Page
          </Link>
        </div>
      </main>
    </>
  );
}
