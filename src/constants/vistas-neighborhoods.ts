/**
 * Fact-checked profiles for Vistas neighborhoods served by the dynamic
 * `/communities/[slug]` route. Only facts that appear in at least one public,
 * non-brokerage-marketing source are listed here. Anything not confirmed is
 * omitted on purpose — do not add prices, price ranges, or market statistics
 * here; those must come from live MLS data.
 */

export type NeighborhoodFaq = { question: string; answer: string };

export type VistasNeighborhood = {
  slug: string;
  name: string;
  /** Short descriptor used in the H1 and meta title. */
  headline: string;
  builder: string | null;
  yearsBuilt: string;
  homeCount: string;
  homeType: string;
  access: string;
  sizes: string;
  stories: string;
  styleNote: string;
  heroImage: string;
  heroAlt: string;
  overview: string[];
  whatToCheck: string[];
  nearby: Array<{ label: string; href: string }>;
  faqs: NeighborhoodFaq[];
};

const SITE_VERIFY_NOTE =
  'Details come from public sources and builder records and can differ by street and plan, so confirm square footage, lot size, and HOA terms on the MLS sheet before you write an offer.';

export const VISTAS_NEIGHBORHOODS: readonly VistasNeighborhood[] = [
  {
    slug: 'altessa',
    name: 'Altessa',
    headline: 'Gated Condominium-Style Living',
    builder: null,
    yearsBuilt: 'Late 2000s (public sources cite about 2008)',
    homeCount: 'Roughly 280 units (sources report 277 to 280)',
    homeType: 'Condominium-style residences at 100 Park Vista Drive (Park Vista Drive near Far Hills Avenue)',
    access: 'Gated',
    sizes: 'About 684 to 1,390 sq ft (1- to 3-bedroom plans)',
    stories: 'Two- and three-story buildings',
    styleNote: 'European-inspired architecture with landscaped common areas',
    heroImage: '/images/heroes/hero-altessa.jpg',
    heroAlt:
      'AI-generated illustration of a gated Mediterranean-style condominium community in Summerlin with mountains behind (not a photo of the property)',
    overview: [
      'Altessa is the lowest-maintenance address in The Vistas: a gated, condominium-style community at 100 Park Vista Drive. It is the one Vistas neighborhood that is not a street of detached single-family homes.',
      'Public listing sites describe Altessa as an apartment community, while other records treat it as a for-sale condominium community. Both can be true in the same complex, so ask Dr. Jan which units are owner-occupied, which are investor-owned rentals, and what the association says about rental caps before you decide.',
      'Because ownership mix drives lending, the first question for any Altessa purchase is financing: some loan programs look at the percentage of owner-occupied units and the association budget. A lender can confirm that quickly once you have a target unit.',
    ],
    whatToCheck: [
      'Association dues, what they cover, and the current reserve study and budget',
      'Owner-occupied versus rental mix and any rental restrictions in the CC&Rs',
      'Loan eligibility for the building (conventional, FHA, or VA) before you tour',
      'Floor, orientation, and parking assignment for the specific unit',
      'Special Improvement District (SID 808 and 810) balance and billing on the parcel',
    ],
    nearby: [
      { label: 'North Tower Park and South Tower Park', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
    ],
    faqs: [
      {
        question: 'Is Altessa a gated community?',
        answer:
          'Yes. Public sources describe Altessa as a gated, condominium-style community at 100 Park Vista Drive in The Vistas, Las Vegas, NV 89138. Confirm gate and access details with the association.',
      },
      {
        question: 'How many units are in Altessa?',
        answer:
          'Public sources report roughly 277 to 280 units. The association can confirm the exact count and the owner-occupied share.',
      },
      {
        question: 'Does Altessa have a separate HOA from the Summerlin West association?',
        answer:
          'Condominium-style communities typically carry their own association dues in addition to the Summerlin West Community Association assessment. Ask for the current figures and what each covers before you make an offer.',
      },
    ],
  },
  {
    slug: 'barrington',
    name: 'Barrington',
    headline: 'Gated Toll Brothers Homes',
    builder: 'Toll Brothers',
    yearsBuilt: '2003 to 2004',
    homeCount: 'Approximately 74 single-family homes',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 3,000 to 4,000+ sq ft',
    stories: 'One- and two-story plans',
    styleNote: 'Mediterranean and traditional floor plans; two- and three-car garages, near North Tower Park',
    heroImage: '/images/heroes/hero-barrington.jpg',
    heroAlt:
      'AI-generated illustration of a gated enclave of Mediterranean-style two-story homes in Summerlin (not a photo of a specific home)',
    overview: [
      'Barrington is one of the smaller gated enclaves in The Vistas. Toll Brothers built roughly 74 single-family homes here in 2003 and 2004, mixing one- and two-story plans of about 3,000 to more than 4,000 square feet with two- and three-car garages.',
      'Every Barrington home is now resale, so condition, updates, and lot orientation vary house to house. Many yards include pools, and homes of this era often have original mechanical systems that are worth inspecting closely.',
      'With so few homes, a handful of sales can swing the numbers. Dr. Jan pulls Barrington-only comparable sales from the MLS rather than relying on Vistas-wide averages, which is the only way to price a pocket this small accurately.',
    ],
    whatToCheck: [
      'Age and condition of the HVAC, roof underlayment, and water heaters on 2003 to 2004 construction',
      'Pool equipment age and any recent resurfacing',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Barrington-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'North Tower Park and South Tower Park', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Other Toll Brothers neighborhood: Monterossa', href: '/communities/monterossa' },
    ],
    faqs: [
      {
        question: 'Who built Barrington in The Vistas?',
        answer:
          'Toll Brothers built Barrington in 2003 and 2004. Public sources describe roughly 74 single-family homes in a gated setting.',
      },
      {
        question: 'How big are homes in Barrington?',
        answer:
          'Public sources describe plans from about 3,000 to more than 4,000 square feet, in one- and two-story layouts. Check the MLS record for the exact home.',
      },
      {
        question: 'Is Barrington gated?',
        answer: 'Yes, Barrington is described as a gated community. Ask the association for current access and guest rules.',
      },
    ],
  },
  {
    slug: 'capri',
    name: 'Capri',
    headline: 'Gated KB Home Neighborhood',
    builder: 'KB Home',
    yearsBuilt: '2003 to 2004',
    homeCount: 'About 152 homes',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 1,713 to 2,532 sq ft',
    stories: 'All two-story plans',
    styleNote: 'Gated KB Home enclave on the southwest side of The Vistas',
    heroImage: '/images/heroes/hero-capri.jpg',
    heroAlt:
      'AI-generated illustration of a quiet gated neighborhood of two-story stucco homes in Summerlin (not a photo of a specific home)',
    overview: [
      'Capri is a gated KB Home neighborhood in the southwest part of The Vistas, built in 2003 and 2004. Public sources describe about 152 two-story single-family homes with plans of roughly 1,713 to 2,532 square feet.',
      'That size range makes Capri one of the more approachable entry points into the gated side of The Vistas. It suits buyers who want a gated address and a manageable home without moving into the larger lots of the Toll Brothers and Pulte neighborhoods.',
      'Homes here are now resale, and many have been updated since 2004. When you compare Capri to neighboring pockets, compare price per square foot as well as list price, since plan sizes differ widely between builders.',
    ],
    whatToCheck: [
      'Which of the KB Home plans the house is (they vary in bedroom count and layout)',
      'Interior updates versus original 2003 to 2004 finishes',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Capri-only comparable sales rather than Vistas-wide averages',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
    ],
    faqs: [
      {
        question: 'Who built Capri in The Vistas?',
        answer: 'KB Home built Capri in 2003 and 2004. Public sources describe about 152 gated, two-story single-family homes.',
      },
      {
        question: 'What size are homes in Capri?',
        answer:
          'Public sources describe plans from roughly 1,713 to 2,532 square feet, all two-story. Confirm the exact square footage on the MLS record.',
      },
      {
        question: 'Is Capri gated?',
        answer: 'Yes, Capri is described as a gated community. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'miramonte',
    name: 'Miramonte',
    headline: 'Single-Story Pulte Homes',
    builder: 'Pulte Homes',
    yearsBuilt: '2004 to 2005',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 2,600 to 2,800 sq ft',
    stories: 'Single-story plans',
    styleNote: 'Spanish-inspired styling with rounded arches, tile roofs, and warm stucco',
    heroImage: '/images/heroes/hero-miramonte.jpg',
    heroAlt:
      'AI-generated illustration of single-story Spanish-inspired homes beside a neighborhood park in Summerlin (not a photo of a specific home)',
    overview: [
      'Miramonte is a single-story Pulte neighborhood in The Vistas, built in 2004 and 2005. Public sources describe three- and four-bedroom plans of roughly 2,600 to 2,800 square feet with Spanish-inspired styling: rounded arches, tile roofs, and warm stucco. The neighborhood sits between The Vistas Community Park and Pool and South Tower Park.',
      'Single-story floor plans of this size are a draw for buyers who want to avoid stairs without giving up space, including move-down buyers and anyone planning to age in place. They also tend to be the plans that attract the most interest when they reach the market.',
      'Because the sources disagree on small details such as the exact home count and gate status, treat those as items to confirm in writing from the association or title company rather than assuming.',
    ],
    whatToCheck: [
      'Floor plan and lot orientation, since single-story homes vary by exposure',
      'Roof, HVAC, and window age on 2004 to 2005 construction',
      'Sub-association dues plus the Summerlin West master assessment',
      'Distance to the park and community center for the specific street',
      'Miramonte-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'South Tower Park', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'Another Pulte neighborhood: Paradiso', href: '/communities/paradiso' },
    ],
    faqs: [
      {
        question: 'Who built Miramonte?',
        answer: 'Pulte Homes built Miramonte in 2004 and 2005, according to public sources.',
      },
      {
        question: 'Are Miramonte homes single-story?',
        answer:
          'Public sources describe Miramonte as an all single-story neighborhood with plans of roughly 2,600 to 2,800 square feet. Verify the specifics on the MLS record.',
      },
      {
        question: 'Is Miramonte gated?',
        answer:
          'Sources disagree or are silent on gate status. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'monterossa',
    name: 'Monterossa',
    headline: 'Gated Toll Brothers Neighborhood',
    builder: 'Toll Brothers',
    yearsBuilt: '2002 to 2004',
    homeCount: 'About 123 homes',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 2,100 to 3,400 sq ft',
    stories: 'Predominantly single-story, with some two-story plans',
    styleNote: 'Elevated lots above the village green near Far Hills Avenue',
    heroImage: '/images/heroes/hero-monterossa.jpg',
    heroAlt:
      'AI-generated illustration of Tuscan-inspired homes behind a private stone gate in Summerlin (not a photo of a specific home)',
    overview: [
      'Monterossa is a gated Toll Brothers neighborhood in The Vistas with about 123 single-family homes built from 2002 to 2004. Public sources describe predominantly single-story plans, with some two-story homes, from roughly 2,100 to 3,400 square feet, with the larger designs on the neighborhood\'s elevated lots.',
      'That range gives buyers real choice inside one gate: a smaller single-story plan at one end and a larger multi-bedroom home at the other. It is a natural comparison for buyers who like the Toll Brothers build quality but want something between Capri and the larger homes in Barrington.',
      'Because the plans differ so much, comparing two Monterossa homes on list price alone is misleading. Dr. Jan compares price per square foot, lot, pool, and updates to show what a given home is actually worth.',
    ],
    whatToCheck: [
      'Plan type and story count for the specific home',
      'Pool, spa, and landscaping condition',
      'Sub-association dues plus the Summerlin West master assessment',
      'Roof, HVAC, and water heater ages on early-2000s construction',
      'Monterossa-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'North Tower Park and South Tower Park', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Another Toll Brothers neighborhood: Barrington', href: '/communities/barrington' },
    ],
    faqs: [
      {
        question: 'Who built Monterossa?',
        answer:
          'Toll Brothers built Monterossa from 2002 to 2004, with public sources counting about 123 homes.',
      },
      {
        question: 'How large are Monterossa homes?',
        answer:
          'Public sources describe plans from about 2,100 to 3,400 square feet, predominantly single-story with some two-story homes. Check the MLS record for the exact home.',
      },
      {
        question: 'Is Monterossa gated?',
        answer: 'Yes, Monterossa is described as a gated neighborhood. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'paradiso',
    name: 'Paradiso',
    headline: 'Gated Pulte Homes on Larger Lots',
    builder: 'Pulte Homes',
    yearsBuilt: '2003 to 2005',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 3,000 to 3,850 sq ft',
    stories: 'One- and two-story plans',
    styleNote: 'Lots start around a quarter-acre, with a small gated park near Alta Drive',
    heroImage: '/images/heroes/hero-paradiso.jpg',
    heroAlt:
      'AI-generated illustration of large gated-neighborhood homes with a backyard pool at dusk in Summerlin (not a photo of a specific home)',
    overview: [
      'Paradiso is a gated Pulte neighborhood in The Vistas, built between 2003 and 2005. Public sources describe one- and two-story plans of roughly 3,000 to 3,850 square feet, placing it among the larger-home neighborhoods in the village. Public sources also note lots starting around a quarter-acre and a small gated park inside the neighborhood, near Alta Drive.',
      'Larger plans mean more bedrooms, more storage, and more flexibility for home offices, multi-generational living, and entertaining. They also mean more to inspect, so ask for service records on the HVAC and pool equipment.',
      'Paradiso sits next to other Pulte and Toll Brothers pockets of similar vintage. Comparing Paradiso with Barrington and Monterossa is the fastest way to see how builder, plan size, and lot affect value.',
    ],
    whatToCheck: [
      'Plan size, bedroom count, and lot size for the specific home',
      'Pool equipment and landscaping condition',
      'Sub-association dues plus the Summerlin West master assessment',
      'HVAC capacity and age on larger floor plans',
      'Paradiso-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Another Pulte neighborhood: Miramonte', href: '/communities/miramonte' },
    ],
    faqs: [
      {
        question: 'Who built Paradiso in The Vistas?',
        answer: 'Pulte Homes built Paradiso between 2003 and 2005, according to public sources.',
      },
      {
        question: 'How big are Paradiso homes?',
        answer:
          'Public sources describe plans from about 3,000 to 3,850 square feet, in one- and two-story layouts. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Is Paradiso gated?',
        answer: 'Yes, Paradiso is described as a gated neighborhood. Confirm access and guest rules with the association.',
      },
    ],
  },
] as const;

export const VISTAS_NEIGHBORHOOD_NOTE = SITE_VERIFY_NOTE;

export function getVistasNeighborhood(slug: string): VistasNeighborhood | undefined {
  return VISTAS_NEIGHBORHOODS.find((n) => n.slug === slug);
}

export function getVistasNeighborhoodSlugs(): string[] {
  return VISTAS_NEIGHBORHOODS.map((n) => n.slug);
}
