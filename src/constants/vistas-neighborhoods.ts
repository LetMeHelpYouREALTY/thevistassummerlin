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
  {
    slug: 'canterra',
    name: 'Canterra',
    headline: 'Open-Access R/S Homes on Varied Lots',
    builder: 'R/S Development',
    yearsBuilt: '2003 to 2004',
    homeCount: 'About 97 homes',
    homeType: 'Single-family homes',
    access: 'Not gated (open access)',
    sizes: 'About 1,829 to 2,787 sq ft; lots roughly 5,227 to 11,761 sq ft',
    stories: 'One- and two-story plans',
    styleNote: 'Mix of one- and two-story plans on a wide range of lot sizes',
    heroImage: '/images/heroes/hero-community-contemporary.jpg',
    heroAlt:
      'AI-generated illustration of contemporary single-family homes on varied lots in Summerlin (not a photo of a specific home)',
    overview: [
      'Canterra is an open-access pocket in The Vistas built by R/S Development in 2003 and 2004. Public sources describe roughly 97 one- and two-story single-family homes of about 1,829 to 2,787 square feet, with lot sizes often cited from about 5,227 to 11,761 square feet.',
      'That lot spread is the practical story here: two homes of similar living area can sit on very different parcels, which changes outdoor options, setbacks, and how a yard feels day to day. Compare the lot on the survey or MLS sheet, not just the interior square footage.',
      'Homes are now resale, so finishes, mechanical ages, and landscaping vary house to house. Dr. Jan pulls Canterra-only comparable sales when pricing a listing in a pocket this size.',
    ],
    whatToCheck: [
      'Lot size and shape for the specific address (they vary widely in Canterra)',
      'Plan type and story count on the MLS record',
      'Roof, HVAC, and water heater ages on 2003 to 2004 construction',
      'HOA dues and any Special Improvement District (SID) balance on the parcel',
      'Canterra-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Related larger pocket: Kingwood', href: '/communities/kingwood' },
    ],
    faqs: [
      {
        question: 'Who built Canterra in The Vistas?',
        answer:
          'Public sources describe Canterra as an R/S Development neighborhood built in 2003 and 2004, with roughly 97 single-family homes.',
      },
      {
        question: 'Is Canterra gated?',
        answer:
          'Public sources describe Canterra as not gated (open access). Confirm street and guest access details for the specific address.',
      },
      {
        question: 'How large are Canterra homes and lots?',
        answer:
          'Public sources describe living areas of about 1,829 to 2,787 square feet and lots of roughly 5,227 to 11,761 square feet. Confirm exact figures on the MLS record and survey.',
      },
    ],
  },
  {
    slug: 'kingwood',
    name: 'Kingwood',
    headline: 'Largest Vistas Pocket with Multiple Builders',
    builder: 'R/S Homes (started); finished by KB Home, Ryland, and William Lyon',
    yearsBuilt: 'Started about 2006 (confirm completion years by street)',
    homeCount: 'About 322 homes',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,511 to 3,258 sq ft',
    stories: 'One- and two-story plans',
    styleNote: 'Largest Vistas neighborhood pocket by home count; builder and plan mix by street',
    heroImage: '/images/heroes/hero-communities.jpg',
    heroAlt:
      'AI-generated illustration of a large Summerlin neighborhood of mixed one- and two-story homes (not a photo of a specific home)',
    overview: [
      'Kingwood is the largest neighborhood pocket in The Vistas by home count. Public sources describe roughly 322 single-family homes, with living areas of about 1,511 to 3,258 square feet in one- and two-story plans.',
      'Public sources describe construction starting with R/S Homes around 2006, with later phases finished by KB Home, Ryland, and William Lyon. That multi-builder history means floor plans, finishes, and lot patterns can differ by street, so treat builder claims on any listing as something to verify.',
      'Because the pocket is large, Vistas-wide averages can hide Kingwood-specific trends. Dr. Jan compares Kingwood sales by plan size and street when pricing a home here.',
    ],
    whatToCheck: [
      'Which builder phase and plan the house is (R/S, KB, Ryland, or William Lyon)',
      'Story count, bedroom layout, and exact square footage on the MLS record',
      'Roof, HVAC, and window ages for mid-2000s construction',
      'HOA dues, any sub-association fees, and SID balances on the parcel',
      'Kingwood-only comparable sales filtered by similar plan size',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Related open-access pocket: Canterra', href: '/communities/canterra' },
      { label: 'William Lyon pocket: Encanto', href: '/communities/encanto' },
    ],
    faqs: [
      {
        question: 'How many homes are in Kingwood?',
        answer:
          'Public sources describe roughly 322 homes, making Kingwood the largest Vistas pocket by count. Confirm the association roster if you need an exact figure.',
      },
      {
        question: 'Who built Kingwood?',
        answer:
          'Public sources describe R/S Homes starting Kingwood around 2006, with later homes finished by KB Home, Ryland, and William Lyon. Confirm the builder for the specific street and plan.',
      },
      {
        question: 'What size are Kingwood homes?',
        answer:
          'Public sources describe plans from about 1,511 to 3,258 square feet, in one- and two-story layouts. Check the MLS record for the exact home.',
      },
    ],
  },
  {
    slug: 'portofino',
    name: 'Portofino',
    headline: 'KB Home One- and Two-Story Plans',
    builder: 'KB Home',
    yearsBuilt: 'About 2003',
    homeCount: 'About 213 homes',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,257 to 2,111 sq ft',
    stories: 'One- and two-story plans',
    styleNote: 'Compact-to-midsize KB Home plans; useful comparison to Capri',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of Mediterranean-style stucco homes in a Summerlin neighborhood (not a photo of a specific home)',
    overview: [
      'Portofino is a KB Home neighborhood in The Vistas. Public sources describe roughly 213 single-family homes built around 2003, with one- and two-story plans of about 1,257 to 2,111 square feet.',
      'That size band sits below Capri\'s gated KB plans, so Portofino often comes up for buyers who want KB construction in The Vistas at a more compact living area. Compare story count and lot as carefully as list price.',
      'Homes are resale now. Interior updates, mechanical ages, and yard improvements vary widely across more than 200 addresses, so Portofino-only comps matter more than village-wide averages.',
    ],
    whatToCheck: [
      'Which KB plan and story count the house is',
      'Interior updates versus original early-2000s finishes',
      'HOA dues and any sub-association fees',
      'Roof, HVAC, and water heater ages',
      'Portofino-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Another KB Home neighborhood: Capri', href: '/communities/capri' },
    ],
    faqs: [
      {
        question: 'Who built Portofino in The Vistas?',
        answer:
          'Public sources describe Portofino as a KB Home neighborhood from about 2003, with roughly 213 single-family homes.',
      },
      {
        question: 'How large are Portofino homes?',
        answer:
          'Public sources describe plans from about 1,257 to 2,111 square feet, in one- and two-story layouts. Confirm exact square footage on the MLS record.',
      },
      {
        question: 'Is Portofino gated?',
        answer:
          'Gate status is not consistently confirmed across public sources. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'sonesta',
    name: 'Sonesta',
    headline: 'Gated Woodside Two-Story Homes',
    builder: 'Woodside Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 1,819 to 2,461 sq ft',
    stories: 'All two-story plans',
    styleNote: 'Gated Woodside enclave; all two-story floor plans',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of gated two-story stucco homes in Summerlin (not a photo of a specific home)',
    overview: [
      'Sonesta is a gated Woodside Homes pocket in The Vistas. Public sources describe all two-story plans of about 1,819 to 2,461 square feet.',
      'Among the Woodside enclaves here, Sonesta sits in a midsize band: larger than many compact plans elsewhere in the village, yet below the Palmilla and Estancia living-area ranges often cited publicly.',
      'Confirm home count, year built, and sub-association dues in writing. Dr. Jan compares Sonesta with nearby Woodside pockets when buyers are choosing among gated options.',
    ],
    whatToCheck: [
      'Exact plan, bedroom count, and square footage on the MLS record',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Roof, HVAC, and water heater ages',
      'Sonesta-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Related Woodside: Palmilla', href: '/communities/palmilla' },
      { label: 'Related Woodside: Estancia', href: '/communities/estancia' },
      { label: 'Related Woodside: Talaverde', href: '/communities/talaverde' },
    ],
    faqs: [
      {
        question: 'Who built Sonesta?',
        answer: 'Public sources describe Sonesta as a Woodside Homes neighborhood in The Vistas.',
      },
      {
        question: 'Are Sonesta homes two-story?',
        answer:
          'Public sources describe Sonesta as all two-story plans of about 1,819 to 2,461 square feet. Verify the specifics on the MLS record.',
      },
      {
        question: 'Is Sonesta gated?',
        answer: 'Yes, Sonesta is described as gated. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'palmilla',
    name: 'Palmilla',
    headline: 'Gated Woodside Mid-to-Large Plans',
    builder: 'Woodside Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 2,500 to 3,400 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Gated Woodside pocket with mid-to-large living areas',
    heroImage: '/images/heroes/hero-community-estate.jpg',
    heroAlt:
      'AI-generated illustration of larger estate-style homes behind a neighborhood gate in Summerlin (not a photo of a specific home)',
    overview: [
      'Palmilla is a gated Woodside Homes neighborhood in The Vistas. Public sources describe living areas of about 2,500 to 3,400 square feet.',
      'That range places Palmilla between Sonesta\'s midsize two-story plans and the larger Estancia sizes often cited publicly. Buyers comparing Woodside enclaves should look at plan layout, lot, and updates—not only list price.',
      'Home count and year built are not consistently confirmed here, so treat those as Confirm items with the association or MLS record. Dr. Jan pulls Palmilla-only comps when pricing.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Mechanical ages and any pool or spa equipment condition',
      'Palmilla-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Related Woodside: Sonesta', href: '/communities/sonesta' },
      { label: 'Related Woodside: Estancia', href: '/communities/estancia' },
      { label: 'Related Woodside: Talaverde', href: '/communities/talaverde' },
    ],
    faqs: [
      {
        question: 'Who built Palmilla?',
        answer: 'Public sources describe Palmilla as a Woodside Homes neighborhood in The Vistas.',
      },
      {
        question: 'How large are Palmilla homes?',
        answer:
          'Public sources describe plans of about 2,500 to 3,400 square feet. Confirm exact figures and story count on the MLS record.',
      },
      {
        question: 'Is Palmilla gated?',
        answer: 'Yes, Palmilla is described as gated. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'estancia',
    name: 'Estancia',
    headline: 'Gated Woodside Larger-Home Plans',
    builder: 'Woodside Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 2,700 to 3,900 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Gated Woodside pocket with some of the larger living areas among Woodside enclaves',
    heroImage: '/images/heroes/hero-community-estate.jpg',
    heroAlt:
      'AI-generated illustration of spacious gated-neighborhood homes with desert landscaping in Summerlin (not a photo of a specific home)',
    overview: [
      'Estancia is a gated Woodside Homes neighborhood in The Vistas. Public sources describe living areas of about 2,700 to 3,900 square feet—among the larger Woodside pockets often compared here.',
      'Larger plans usually mean more rooms to inspect and more mechanical capacity to verify. Ask for service records on HVAC and any pool equipment when you tour.',
      'Home count and year built should be confirmed on the MLS or with the association. Dr. Jan compares Estancia with Palmilla and nearby Toll Brothers pockets when buyers want more square footage inside a gate.',
    ],
    whatToCheck: [
      'Plan size, bedroom count, and lot for the specific home',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'HVAC capacity and age on larger floor plans',
      'Estancia-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Related Woodside: Palmilla', href: '/communities/palmilla' },
      { label: 'Related Woodside: Sonesta', href: '/communities/sonesta' },
      { label: 'Related Woodside: Talaverde', href: '/communities/talaverde' },
    ],
    faqs: [
      {
        question: 'Who built Estancia?',
        answer: 'Public sources describe Estancia as a Woodside Homes neighborhood in The Vistas.',
      },
      {
        question: 'How large are Estancia homes?',
        answer:
          'Public sources describe plans of about 2,700 to 3,900 square feet. Confirm exact figures and story count on the MLS record.',
      },
      {
        question: 'Is Estancia gated?',
        answer: 'Yes, Estancia is described as gated. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'talaverde',
    name: 'Talaverde',
    headline: 'Gated Woodside Single-Story Homes',
    builder: 'Woodside Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 2,058 to 2,537 sq ft',
    stories: 'All single-story plans',
    styleNote: 'Gated Woodside enclave with all single-story floor plans',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of single-story Mediterranean-style homes in a gated Summerlin neighborhood (not a photo of a specific home)',
    overview: [
      'Talaverde is a gated Woodside Homes neighborhood in The Vistas. Public sources describe all single-story plans of about 2,058 to 2,537 square feet.',
      'Single-story layouts of this size draw buyers who want to avoid stairs without moving into the largest estate plans. Compare lot orientation and exposure as carefully as interior square footage.',
      'Among Woodside pockets, Talaverde is the clear single-story contrast to Sonesta\'s all two-story plans. Confirm home count and year built with the association or MLS record.',
    ],
    whatToCheck: [
      'Floor plan and lot orientation for the specific single-story home',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Roof, HVAC, and window ages',
      'Talaverde-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Related Woodside: Sonesta', href: '/communities/sonesta' },
      { label: 'Related Woodside: Palmilla', href: '/communities/palmilla' },
      { label: 'Single-story comparison: Miramonte', href: '/communities/miramonte' },
    ],
    faqs: [
      {
        question: 'Who built Talaverde?',
        answer: 'Public sources describe Talaverde as a Woodside Homes neighborhood in The Vistas.',
      },
      {
        question: 'Are Talaverde homes single-story?',
        answer:
          'Public sources describe Talaverde as all single-story plans of about 2,058 to 2,537 square feet. Verify the specifics on the MLS record.',
      },
      {
        question: 'Is Talaverde gated?',
        answer: 'Yes, Talaverde is described as gated. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'casa-rosa',
    name: 'Casa Rosa',
    headline: 'Gated Kimball Hill Homes',
    builder: 'Kimball Hill Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 1,800 to 2,400 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Gated Kimball Hill pocket; natural comparison with San Marcos',
    heroImage: '/images/heroes/hero-community-contemporary.jpg',
    heroAlt:
      'AI-generated illustration of contemporary gated neighborhood homes in Summerlin (not a photo of a specific home)',
    overview: [
      'Casa Rosa is a gated Kimball Hill Homes neighborhood in The Vistas. Public sources describe living areas of about 1,800 to 2,400 square feet.',
      'That midsize band pairs naturally with San Marcos, another Kimball Hill pocket often cited in a similar living-area range. Compare plan layout, lot, and updates when choosing between the two.',
      'Home count and year built should be confirmed on the MLS or with the association. Dr. Jan pulls Casa Rosa-only comps rather than blending them into village-wide averages.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Roof, HVAC, and water heater ages',
      'Casa Rosa-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Related Kimball Hill: San Marcos', href: '/communities/san-marcos' },
    ],
    faqs: [
      {
        question: 'Who built Casa Rosa?',
        answer: 'Public sources describe Casa Rosa as a Kimball Hill Homes neighborhood in The Vistas.',
      },
      {
        question: 'How large are Casa Rosa homes?',
        answer:
          'Public sources describe plans of about 1,800 to 2,400 square feet. Confirm exact figures and story count on the MLS record.',
      },
      {
        question: 'Is Casa Rosa gated?',
        answer: 'Yes, Casa Rosa is described as gated. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'san-marcos',
    name: 'San Marcos',
    headline: 'Gated Kimball Hill Midsize Plans',
    builder: 'Kimball Hill Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 1,900 to 2,500 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Gated Kimball Hill pocket; often compared with Casa Rosa',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of Mediterranean-style homes in a gated Summerlin enclave (not a photo of a specific home)',
    overview: [
      'San Marcos is a gated Kimball Hill Homes neighborhood in The Vistas. Public sources describe living areas of about 1,900 to 2,500 square feet.',
      'Buyers often compare San Marcos with Casa Rosa because both are gated Kimball Hill pockets in overlapping size bands. Lot, updates, and exact plan still decide which home fits better.',
      'Confirm home count and year built with the association or MLS record. Dr. Jan uses San Marcos-only comparable sales when pricing.',
    ],
    whatToCheck: [
      'Exact plan, square footage, and story count on the MLS record',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Roof, HVAC, and window ages',
      'San Marcos-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Related Kimball Hill: Casa Rosa', href: '/communities/casa-rosa' },
    ],
    faqs: [
      {
        question: 'Who built San Marcos?',
        answer: 'Public sources describe San Marcos as a Kimball Hill Homes neighborhood in The Vistas.',
      },
      {
        question: 'How large are San Marcos homes?',
        answer:
          'Public sources describe plans of about 1,900 to 2,500 square feet. Confirm exact figures and story count on the MLS record.',
      },
      {
        question: 'Is San Marcos gated?',
        answer: 'Yes, San Marcos is described as gated. Confirm access and guest rules with the association.',
      },
    ],
  },
  {
    slug: 'ashton-park',
    name: 'Ashton Park',
    headline: 'Midsize Vistas Pocket of About 118 Homes',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'About 118 homes',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,600 to 2,700 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Midsize pocket by home count; living areas span compact to mid-large plans',
    heroImage: '/images/heroes/hero-communities.jpg',
    heroAlt:
      'AI-generated illustration of a Summerlin neighborhood street with mixed home sizes (not a photo of a specific home)',
    overview: [
      'Ashton Park is a single-family neighborhood pocket in The Vistas. Public sources describe roughly 118 homes with living areas of about 1,600 to 2,700 square feet.',
      'That size spread means two Ashton Park listings can serve very different needs. Compare bedroom layout, lot, and updates rather than assuming every home in the pocket is interchangeable.',
      'Builder name and gate status are not consistently confirmed across public sources. Confirm both in writing before you rely on them. Dr. Jan pulls Ashton Park-only comps for pricing.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Builder attribution on the listing versus association records',
      'Gate status and guest-access rules if applicable',
      'HOA dues and any SID balance on the parcel',
      'Ashton Park-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Nearby pocket by count: Bella Vista', href: '/communities/bella-vista' },
      { label: 'Nearby pocket by count: Hillstone', href: '/communities/hillstone' },
    ],
    faqs: [
      {
        question: 'How many homes are in Ashton Park?',
        answer:
          'Public sources describe roughly 118 homes. Confirm the association roster if you need an exact count.',
      },
      {
        question: 'How large are Ashton Park homes?',
        answer:
          'Public sources describe plans of about 1,600 to 2,700 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Ashton Park?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address with the listing agent, association, or title records.',
      },
    ],
  },
  {
    slug: 'bella-vista',
    name: 'Bella Vista',
    headline: 'Compact Plans in a Pocket of About 106 Homes',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'About 106 homes',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,400 to 1,900 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Compact living-area band among Vistas single-family pockets',
    heroImage: '/images/heroes/hero-community-contemporary.jpg',
    heroAlt:
      'AI-generated illustration of compact contemporary homes along a quiet Summerlin street (not a photo of a specific home)',
    overview: [
      'Bella Vista is a single-family neighborhood pocket in The Vistas. Public sources describe roughly 106 homes with living areas of about 1,400 to 1,900 square feet.',
      'That compact size band can suit buyers who want less interior space to maintain while staying inside The Vistas. Compare lot size and story count carefully—two homes in this range can still feel very different.',
      'Builder name and gate status are not consistently confirmed. Confirm both before you write an offer. Dr. Jan uses Bella Vista-only comps when pricing.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Lot size and orientation for the specific address',
      'Gate status and HOA dues',
      'Roof, HVAC, and water heater ages',
      'Bella Vista-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Nearby pocket: Ashton Park', href: '/communities/ashton-park' },
      { label: 'Nearby pocket: Hillstone', href: '/communities/hillstone' },
    ],
    faqs: [
      {
        question: 'How many homes are in Bella Vista?',
        answer:
          'Public sources describe roughly 106 homes. Confirm the association roster if you need an exact count.',
      },
      {
        question: 'How large are Bella Vista homes?',
        answer:
          'Public sources describe plans of about 1,400 to 1,900 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Bella Vista?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
    ],
  },
  {
    slug: 'hillstone',
    name: 'Hillstone',
    headline: 'About 145 Homes in a Compact Size Band',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'About 145 homes',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,500 to 1,900 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Larger pocket by count than Bella Vista, with a similar compact living-area band',
    heroImage: '/images/heroes/hero-communities.jpg',
    heroAlt:
      'AI-generated illustration of a Summerlin neighborhood of compact single-family homes (not a photo of a specific home)',
    overview: [
      'Hillstone is a single-family neighborhood pocket in The Vistas. Public sources describe roughly 145 homes with living areas of about 1,500 to 1,900 square feet.',
      'By home count it sits above Bella Vista and Ashton Park, while the living-area band stays relatively compact. That combination means more inventory to compare, but still a narrow size range.',
      'Builder name and gate status are not consistently confirmed across public sources. Confirm both in writing. Dr. Jan pulls Hillstone-only comps for pricing.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Lot size and any yard improvements',
      'Gate status, HOA dues, and SID balances',
      'Roof, HVAC, and window ages',
      'Hillstone-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Nearby pocket: Bella Vista', href: '/communities/bella-vista' },
      { label: 'Nearby pocket: Ashton Park', href: '/communities/ashton-park' },
    ],
    faqs: [
      {
        question: 'How many homes are in Hillstone?',
        answer:
          'Public sources describe roughly 145 homes. Confirm the association roster if you need an exact count.',
      },
      {
        question: 'How large are Hillstone homes?',
        answer:
          'Public sources describe plans of about 1,500 to 1,900 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Hillstone?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
    ],
  },
  {
    slug: 'encanto',
    name: 'Encanto',
    headline: 'William Lyon One- and Two-Story Plans',
    builder: 'William Lyon Homes',
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 2,000 to 3,000 sq ft',
    stories: 'One- and two-story plans',
    styleNote: 'William Lyon pocket spanning midsize to larger living areas',
    heroImage: '/images/heroes/hero-community-estate.jpg',
    heroAlt:
      'AI-generated illustration of mid-to-large Summerlin homes with tile roofs (not a photo of a specific home)',
    overview: [
      'Encanto is a William Lyon Homes neighborhood in The Vistas. Public sources describe one- and two-story plans of about 2,000 to 3,000 square feet.',
      'That range overlaps midsize and larger Vistas pockets, so Encanto often appears in comparisons with Kingwood\'s William Lyon phases and with Woodside enclaves of similar living area.',
      'Home count and gate status should be confirmed with the association or MLS record. Dr. Jan compares Encanto sales by story count and plan size when pricing.',
    ],
    whatToCheck: [
      'Plan type, story count, and exact square footage on the MLS record',
      'Gate status and guest-access rules if applicable',
      'HOA dues and any SID balance on the parcel',
      'Roof, HVAC, and water heater ages',
      'Encanto-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Related multi-builder pocket: Kingwood', href: '/communities/kingwood' },
    ],
    faqs: [
      {
        question: 'Who built Encanto?',
        answer: 'Public sources describe Encanto as a William Lyon Homes neighborhood in The Vistas.',
      },
      {
        question: 'How large are Encanto homes?',
        answer:
          'Public sources describe plans of about 2,000 to 3,000 square feet, in one- and two-story layouts. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Is Encanto gated?',
        answer:
          'Gate status is not consistently confirmed across public sources. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'somerset',
    name: 'Somerset',
    headline: 'Compact-to-Midsize Living Areas',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,255 to 2,027 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Compact-to-midsize living-area band; builder and count largely unconfirmed',
    heroImage: '/images/heroes/hero-community-contemporary.jpg',
    heroAlt:
      'AI-generated illustration of compact Summerlin homes with desert landscaping (not a photo of a specific home)',
    overview: [
      'Somerset is a single-family neighborhood pocket in The Vistas. Public sources describe living areas of about 1,255 to 2,027 square feet.',
      'That band overlaps Portofino and other compact-to-midsize Vistas plans, so buyers often compare Somerset listings against similar square footage elsewhere in the village rather than against larger gated enclaves.',
      'Builder name, home count, and gate status are not consistently confirmed. Confirm each on the MLS record or with the association before you write an offer.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Builder attribution and year built for the specific address',
      'Gate status, HOA dues, and SID balances',
      'Roof, HVAC, and water heater ages',
      'Somerset-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Similar size band: Portofino', href: '/communities/portofino' },
      { label: 'Similar size band: Summerfield', href: '/communities/summerfield' },
    ],
    faqs: [
      {
        question: 'How large are Somerset homes?',
        answer:
          'Public sources describe plans of about 1,255 to 2,027 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Somerset?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'Is Somerset gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'summerfield',
    name: 'Summerfield',
    headline: 'Gated Compact-to-Midsize Plans',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Gated',
    sizes: 'About 1,568 to 2,031 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Gated pocket with compact-to-midsize living areas',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of gated compact homes in a Summerlin neighborhood (not a photo of a specific home)',
    overview: [
      'Summerfield is a gated single-family neighborhood pocket in The Vistas. Public sources describe living areas of about 1,568 to 2,031 square feet.',
      'That size band sits near Somerset and the lower end of Capri\'s KB plans, while the gated access is the practical differentiator for many buyers comparing these pockets.',
      'Builder name and home count are not consistently confirmed. Confirm both with the association or MLS record. Dr. Jan pulls Summerfield-only comps when pricing.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Sub-association dues plus the Summerlin West master assessment',
      'Gate and guest-access rules',
      'Roof, HVAC, and window ages',
      'Summerfield-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Similar size band: Somerset', href: '/communities/somerset' },
      { label: 'Gated KB comparison: Capri', href: '/communities/capri' },
    ],
    faqs: [
      {
        question: 'Is Summerfield gated?',
        answer: 'Yes, Summerfield is described as gated. Confirm access and guest rules with the association.',
      },
      {
        question: 'How large are Summerfield homes?',
        answer:
          'Public sources describe plans of about 1,568 to 2,031 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Summerfield?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
    ],
  },
  {
    slug: 'vista-verde',
    name: 'Vista Verde',
    headline: 'Midsize Living Areas in The Vistas',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 2,003 to 2,542 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Midsize living-area band; builder and count largely unconfirmed',
    heroImage: '/images/heroes/hero-communities.jpg',
    heroAlt:
      'AI-generated illustration of midsize Summerlin homes near desert hills (not a photo of a specific home)',
    overview: [
      'Vista Verde is a single-family neighborhood pocket in The Vistas. Public sources describe living areas of about 2,003 to 2,542 square feet.',
      'That midsize band overlaps Capri, Sonesta, and Talaverde ranges often cited publicly, so buyers usually decide based on gate status, story count, lot, and updates rather than square footage alone.',
      'Builder name, home count, and gate status are not consistently confirmed. Confirm each before you rely on them. Dr. Jan uses Vista Verde-only comps for pricing.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Builder attribution and year built for the specific address',
      'Gate status, HOA dues, and SID balances',
      'Roof, HVAC, and water heater ages',
      'Vista Verde-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Similar size band: Capri', href: '/communities/capri' },
      { label: 'Similar size band: Talaverde', href: '/communities/talaverde' },
    ],
    faqs: [
      {
        question: 'How large are Vista Verde homes?',
        answer:
          'Public sources describe plans of about 2,003 to 2,542 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Vista Verde?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'Is Vista Verde gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'talega',
    name: 'Talega',
    headline: 'Compact Living Areas in The Vistas',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,555 to 1,923 sq ft',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Compact living-area band; builder and count largely unconfirmed',
    heroImage: '/images/heroes/hero-community-contemporary.jpg',
    heroAlt:
      'AI-generated illustration of compact contemporary homes in Summerlin (not a photo of a specific home)',
    overview: [
      'Talega is a single-family neighborhood pocket in The Vistas. Public sources describe living areas of about 1,555 to 1,923 square feet.',
      'That compact band sits near Bella Vista, Hillstone, and Summerfield ranges often cited publicly. Compare lot, story count, and association rules when choosing among these pockets.',
      'Builder name, home count, and gate status are not consistently confirmed. Confirm each on the MLS record or with the association before you write an offer.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Builder attribution and year built for the specific address',
      'Gate status, HOA dues, and SID balances',
      'Roof, HVAC, and window ages',
      'Talega-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Similar size band: Summerfield', href: '/communities/summerfield' },
      { label: 'Similar size band: Bella Vista', href: '/communities/bella-vista' },
    ],
    faqs: [
      {
        question: 'How large are Talega homes?',
        answer:
          'Public sources describe plans of about 1,555 to 1,923 square feet. Confirm exact figures on the MLS record.',
      },
      {
        question: 'Who built Talega?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'Is Talega gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'santalina',
    name: 'Santalina',
    headline: 'Mid-to-Large Living Areas Often Cited',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'About 1,800 to 3,200 sq ft (sizes often cited publicly; confirm on MLS)',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Living-area range often cited publicly; home count not confirmed',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of Mediterranean-inspired homes in Summerlin (not a photo of a specific home)',
    overview: [
      'Santalina is a single-family neighborhood pocket in The Vistas. Public sources often cite living areas of about 1,800 to 3,200 square feet—a wide band that can include very different floor plans under one neighborhood name.',
      'Home count is not confirmed in the sources used for this profile, so do not rely on informal counts circulating online. Ask the association or title company for a verified roster if the number matters to your decision.',
      'Builder name and gate status should also be confirmed in writing. Dr. Jan compares Santalina listings by exact plan size and lot rather than treating the pocket as uniform.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, and story count on the MLS record',
      'Verified home count from the association if the pocket size matters to you',
      'Builder attribution, year built, and gate status',
      'HOA dues and any SID balance on the parcel',
      'Santalina-only comparable sales filtered by similar living area',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Related naming nearby: Santaluz', href: '/communities/santaluz' },
    ],
    faqs: [
      {
        question: 'How large are Santalina homes?',
        answer:
          'Public sources often cite plans of about 1,800 to 3,200 square feet. Confirm exact figures on the MLS record for the specific home.',
      },
      {
        question: 'How many homes are in Santalina?',
        answer:
          'Home count is not confirmed in the public sources used for this profile. Confirm the association roster rather than relying on informal online counts.',
      },
      {
        question: 'Who built Santalina?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
    ],
  },
  {
    slug: 'miraleste',
    name: 'Miraleste',
    headline: 'Vistas Pocket to Confirm Street by Street',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'Confirm square footage on the MLS record',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Builder, count, and sizes largely unconfirmed; verify every detail on the listing',
    heroImage: '/images/heroes/hero-community-estate.jpg',
    heroAlt:
      'AI-generated illustration of Summerlin homes with mountain views in the distance (not a photo of a specific home)',
    overview: [
      'Miraleste is a named neighborhood pocket inside The Vistas. Builder, home count, living-area ranges, and gate status are largely unconfirmed in the public sources used for this profile, so treat every detail as something to verify for the specific address.',
      'Buyers still use the name when searching MLS inventory and when comparing nearby streets. The useful work is street-level: plan, lot, association dues, and recent sales that match the house—not a village-wide average.',
      'Dr. Jan can pull current Miraleste listings and sold comps from the MLS and confirm association documents before you write an offer.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, story count, and year built on the MLS record',
      'Builder attribution from listing, association, or title records',
      'Gate status and guest-access rules if applicable',
      'HOA dues, any sub-association fees, and SID balances',
      'Miraleste-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
    ],
    faqs: [
      {
        question: 'Who built Miraleste?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'How many homes are in Miraleste?',
        answer:
          'Home count is not confirmed in the public sources used for this profile. Ask the association for a verified roster.',
      },
      {
        question: 'Is Miraleste gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'solano',
    name: 'Solano',
    headline: 'Vistas Pocket to Confirm Street by Street',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'Confirm square footage on the MLS record',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Builder, count, and sizes largely unconfirmed; verify every detail on the listing',
    heroImage: '/images/heroes/hero-community-contemporary.jpg',
    heroAlt:
      'AI-generated illustration of contemporary Summerlin homes along a landscaped street (not a photo of a specific home)',
    overview: [
      'Solano is a named neighborhood pocket inside The Vistas. Public sources used for this profile do not consistently confirm builder, home count, living-area ranges, or gate status, so verify those facts on the MLS sheet and with the association.',
      'The neighborhood name still matters for search and for isolating comps. Two Solano listings can differ by plan, lot, and updates even when they share a marketing label.',
      'Dr. Jan reviews Solano inventory against nearby Vistas pockets so you can compare real alternatives instead of relying on incomplete online summaries.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, story count, and year built on the MLS record',
      'Builder attribution from listing, association, or title records',
      'Gate status and guest-access rules if applicable',
      'HOA dues, any sub-association fees, and SID balances',
      'Solano-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
    ],
    faqs: [
      {
        question: 'Who built Solano?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'How many homes are in Solano?',
        answer:
          'Home count is not confirmed in the public sources used for this profile. Ask the association for a verified roster.',
      },
      {
        question: 'Is Solano gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'cara-vella',
    name: 'Cara Vella',
    headline: 'Vistas Pocket to Confirm Street by Street',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'Confirm square footage on the MLS record',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Builder, count, and sizes largely unconfirmed; verify every detail on the listing',
    heroImage: '/images/heroes/hero-communities.jpg',
    heroAlt:
      'AI-generated illustration of a Summerlin neighborhood street with desert landscaping (not a photo of a specific home)',
    overview: [
      'Cara Vella is a named neighborhood pocket inside The Vistas. Builder, home count, living-area ranges, and gate status are largely unconfirmed in the public sources used for this profile.',
      'When a listing uses the Cara Vella name, treat the MLS fields as the source of truth for size, year built, and association fees. Street-level comps matter more than incomplete neighborhood summaries.',
      'Dr. Jan can confirm current inventory, recent sales, and association documents so you are not guessing from marketing copy alone.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, story count, and year built on the MLS record',
      'Builder attribution from listing, association, or title records',
      'Gate status and guest-access rules if applicable',
      'HOA dues, any sub-association fees, and SID balances',
      'Cara Vella-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
    ],
    faqs: [
      {
        question: 'Who built Cara Vella?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'How many homes are in Cara Vella?',
        answer:
          'Home count is not confirmed in the public sources used for this profile. Ask the association for a verified roster.',
      },
      {
        question: 'Is Cara Vella gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'sage-hills',
    name: 'Sage Hills',
    headline: 'Vistas Pocket to Confirm Street by Street',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'Confirm square footage on the MLS record',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Builder, count, and sizes largely unconfirmed; verify every detail on the listing',
    heroImage: '/images/heroes/hero-community-estate.jpg',
    heroAlt:
      'AI-generated illustration of Summerlin homes near desert foothills (not a photo of a specific home)',
    overview: [
      'Sage Hills is a named neighborhood pocket inside The Vistas. Public sources used for this profile do not consistently confirm builder, home count, living-area ranges, or gate status.',
      'Use the MLS record for the specific address as the factual baseline, then compare recent Sage Hills sales with nearby Vistas streets that match plan size and lot.',
      'Dr. Jan helps buyers separate marketing neighborhood labels from documented facts before they schedule tours or write offers.',
    ],
    whatToCheck: [
      'Exact square footage, bedroom count, story count, and year built on the MLS record',
      'Builder attribution from listing, association, or title records',
      'Gate status and guest-access rules if applicable',
      'HOA dues, any sub-association fees, and SID balances',
      'Sage Hills-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
    ],
    faqs: [
      {
        question: 'Who built Sage Hills?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'How many homes are in Sage Hills?',
        answer:
          'Home count is not confirmed in the public sources used for this profile. Ask the association for a verified roster.',
      },
      {
        question: 'Is Sage Hills gated?',
        answer:
          'Gate status is not consistently confirmed. Ask the association or confirm through the MLS record before you rely on it.',
      },
    ],
  },
  {
    slug: 'santaluz',
    name: 'Santaluz',
    headline: 'Vistas Pocket to Confirm Street by Street',
    builder: null,
    yearsBuilt: 'Confirm year built on the MLS record',
    homeCount: 'Confirm count on the MLS or association record',
    homeType: 'Single-family homes',
    access: 'Confirm gate status with the association',
    sizes: 'Confirm square footage on the MLS record',
    stories: 'Confirm story count on the MLS record',
    styleNote: 'Builder, count, and sizes largely unconfirmed; verify every detail on the listing',
    heroImage: '/images/heroes/hero-community-mediterranean.jpg',
    heroAlt:
      'AI-generated illustration of Mediterranean-style Summerlin homes with desert landscaping (not a photo of a specific home)',
    overview: [
      'Santaluz is a named neighborhood pocket inside The Vistas. Builder, home count, living-area ranges, and gate status are largely unconfirmed in the public sources used for this profile.',
      'Buyers sometimes confuse Santaluz with nearby names such as Santalina. Confirm the exact neighborhood label on the MLS record and association documents so comps stay clean.',
      'Dr. Jan can isolate current Santaluz listings and sold data, then compare them with adjacent Vistas pockets that match the home\'s plan and lot.',
    ],
    whatToCheck: [
      'Exact neighborhood label, square footage, bedroom count, and year built on the MLS record',
      'Builder attribution from listing, association, or title records',
      'Gate status and guest-access rules if applicable',
      'HOA dues, any sub-association fees, and SID balances',
      'Santaluz-only comparable sales from the last six months',
    ],
    nearby: [
      { label: 'The Vistas Community Park and Center', href: '/vistas/parks' },
      { label: 'Schools by address', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Related naming nearby: Santalina', href: '/communities/santalina' },
    ],
    faqs: [
      {
        question: 'Who built Santaluz?',
        answer:
          'Builder attribution is not consistently confirmed across public sources. Confirm the builder for the specific address before you rely on it.',
      },
      {
        question: 'How many homes are in Santaluz?',
        answer:
          'Home count is not confirmed in the public sources used for this profile. Ask the association for a verified roster.',
      },
      {
        question: 'Is Santaluz the same as Santalina?',
        answer:
          'They are listed as separate neighborhood names in The Vistas. Confirm the exact label on the MLS record and association documents so you compare the correct comps.',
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
