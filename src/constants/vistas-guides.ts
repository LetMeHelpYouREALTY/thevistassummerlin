/**
 * Source-checked local guides served by the dynamic routes
 * `/vistas/[topic]`, `/summerlin/[topic]`, and `/las-vegas/[topic]`.
 *
 * Content rules:
 * - Facts only. No ratings, rankings, "good schools", or neighborhood character claims.
 * - No invented prices, rents, or market statistics. Live numbers belong to RealScout/MLS.
 * - Anything that changes (fees, dates, hours, boundaries) says "verify" and carries the
 *   LAST_VERIFIED label shown on the page.
 */

export type GuideSection = 'vistas' | 'summerlin' | 'las-vegas';

export type GuideSubsection = {
  h3: string;
  body: string[];
  bullets?: string[];
};

export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideBlock = {
  h2: string;
  intro?: string[];
  subsections?: GuideSubsection[];
  bullets?: string[];
  numbered?: string[];
  table?: GuideTable;
  outro?: string[];
  figure?: { src: string; alt: string; caption: string };
  showListings?: boolean;
};

export type GuideFaq = { question: string; answer: string };
export type GuideLink = { label: string; href: string };
export type GuideSource = { label: string; url: string };

export type Guide = {
  section: GuideSection;
  topic: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lead: string;
  heroImage: string;
  heroFigureAlt: string;
  blocks: GuideBlock[];
  faqs: GuideFaq[];
  sources: GuideSource[];
  related: GuideLink[];
  cta: { heading: string; body: string };
};

export const GUIDE_LAST_VERIFIED = 'December 2026';

const AI_CAPTION =
  'AI-generated illustration for context. It does not depict a specific property or business.';

const SUMMERLIN_COUNCIL_SOURCE: GuideSource = {
  label: 'Summerlin Council, Summerlines newsletter (2026 governance update)',
  url: 'https://www.summerlin.com',
};

const HOWARD_HUGHES_SOURCE: GuideSource = {
  label: 'Howard Hughes Holdings, Summerlin village fact sheets (October 2025)',
  url: 'https://www.summerlin.com',
};

export const VISTAS_GUIDES: readonly Guide[] = [
  {
    section: 'vistas',
    topic: 'schools',
    title: 'Schools Near The Vistas in Summerlin | Public, Private & Charter',
    description:
      'Public, private, and charter schools near The Vistas in Summerlin, Las Vegas, NV 89138, with addresses and how to verify school zoning for a specific home.',
    h1: 'Schools Near The Vistas in Summerlin, Las Vegas',
    eyebrow: 'The Vistas Guide',
    lead:
      'Public school assignment in Clark County follows the exact address, not the neighborhood name. This guide lists the public, private, and charter campuses people most often ask about near The Vistas, and walks through how to confirm zoning before you write an offer.',
    heroImage: '/images/guides/guide-schools.jpg',
    heroFigureAlt:
      'AI-generated illustration of a modern Southwest-style school campus with a bell tower and mountain backdrop near Summerlin, Las Vegas',
    blocks: [
      {
        h2: 'Which public schools serve The Vistas?',
        intro: [
          'Linda Rankin Givens Elementary sits inside The Vistas itself. Middle and high school assignments for Summerlin homes are commonly Sig Rogich Middle School and Palo Verde High School, but zoning can differ between two homes on neighboring streets, so confirm each address with the Clark County School District (CCSD).',
        ],
        subsections: [
          {
            h3: 'Linda Rankin Givens Elementary School',
            body: [
              'Kindergarten through fifth grade, at 655 Park Vista Drive, Las Vegas, NV 89138, in the heart of The Vistas on Park Vista Drive.',
            ],
          },
          {
            h3: 'Sig Rogich Middle School',
            body: [
              'A CCSD middle school at 235 North Pavilion Center Drive, Las Vegas, NV 89144, in the Summerlin Centre area.',
            ],
          },
          {
            h3: 'Palo Verde High School',
            body: [
              'A CCSD high school at 333 South Pavilion Center Drive, Las Vegas, NV 89144. A small number of Summerlin addresses are zoned to other CCSD high schools, which is why the address check below matters.',
            ],
          },
        ],
        figure: {
          src: '/images/guides/guide-schools.jpg',
          alt: 'AI-generated illustration of a school campus with a bell tower near Summerlin, Las Vegas, representing public, private, and charter school options near The Vistas',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Private schools in and near Summerlin',
        intro: [
          'Summerlin is home to several private campuses. Each school sets its own grades, tuition, testing, and admissions calendar, so use the school websites for current details. Addresses below come from each school\u2019s own published contact information.',
        ],
        table: {
          caption: 'Private schools near Summerlin (addresses from each school; confirm before visiting)',
          headers: ['School', 'Grades served', 'Address'],
          rows: [
            ['The Meadows School', 'Preschool through grade 12', '8601 Scholar Lane, Las Vegas, NV 89128'],
            [
              'The Dr. Miriam and Sheldon G. Adelson Educational Campus',
              'Early childhood through grade 12',
              '9700 Hillpointe Road, Las Vegas, NV 89134',
            ],
            [
              'The Alexander Dawson School at Rainbow Mountain',
              'Early childhood through grade 8',
              '10845 West Desert Inn Road, Las Vegas, NV 89135',
            ],
            [
              'Faith Lutheran Middle School and High School',
              'Grades 6 through 12',
              '2015 South Hualapai Way, Las Vegas, NV 89117',
            ],
            [
              'Bishop Gorman High School',
              'Grades 9 through 12',
              '5959 South Hualapai Way, Las Vegas, NV 89148',
            ],
          ],
        },
        outro: [
          'Other private options serving Summerlin-area families include Faith Lutheran Academy, Merryhill Schools, Sholom Schechter Day School, St. Elizabeth Ann Seton Catholic School, and The Schenker Academy. Contact each school directly for its address, grades, and application dates.',
        ],
      },
      {
        h2: 'Charter and magnet options',
        intro: [
          'Charter and magnet seats are not tied to your address the way zoned schools are, so they should not be the reason you choose one house over another. They also do not change the CCSD zone attached to the home.',
        ],
        bullets: [
          'Doral Academy Red Rock: kindergarten through 12th grade, 610 and 626 Crossbridge Drive, Las Vegas.',
          'Discovery Preparatory Academy, Hillpointe campus: kindergarten through 8th grade, 8941 Hillpointe Road, Las Vegas.',
          'West Career and Technical Academy: a CCSD magnet for grades 9 through 12 at 11945 West Charleston Boulevard. Nobody is zoned to it; qualified applicants from across the county enter a lottery.',
        ],
        outro: [
          'CCSD\u2019s School Choice application for 2027-28 opened October 5, 2026, with an on-time deadline of January 12, 2027. Dates change each cycle, so verify on ccsd.net.',
        ],
      },
      {
        h2: 'How do I verify schools for a specific Vistas home?',
        numbered: [
          'Run the exact street address on CCSD\u2019s zoning search and save a dated screenshot. It shows elementary, middle, and high school assignments.',
          'Run every home on your shortlist. Neighboring streets can be zoned to different schools at one or more levels.',
          'Check CCSD\u2019s annual attendance-boundary review. Zones can be reviewed between August and March and approved changes take effect at the start of a school year.',
          'Do not rely on the school field in a listing. It is not the district\u2019s record and can be out of date.',
          'Put any magnet, charter, or private application deadline on your calendar before your closing date.',
          'Ask about transportation. Busing eligibility depends on zoning and, for magnets, on transportation zones.',
        ],
        outro: [
          'This guide does not rate or rank schools. For performance data, use the state and district reports and visit campuses yourself.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What elementary school is in The Vistas?',
        answer:
          'Linda Rankin Givens Elementary School is at 655 Park Vista Drive in The Vistas, Las Vegas, NV 89138. Confirm that a specific home is zoned to it using CCSD\u2019s address-based zoning search.',
      },
      {
        question: 'Are Vistas homes zoned to Palo Verde High School?',
        answer:
          'Many Summerlin addresses are zoned to Palo Verde High School at 333 South Pavilion Center Drive, but zoning is assigned by address and can change. Check each address on the CCSD zoning search before you buy.',
      },
      {
        question: 'Does a gated neighborhood change school zoning?',
        answer:
          'No. In Clark County the assigned public school follows the parcel address, not the gate or the neighborhood name.',
      },
      {
        question: 'What private schools are near The Vistas in Summerlin?',
        answer:
          'Nearby private campuses include The Meadows School, the Adelson Educational Campus, The Alexander Dawson School, Faith Lutheran Middle School and High School, and Bishop Gorman High School. Each sets its own tuition and admissions calendar.',
      },
    ],
    sources: [
      { label: 'Clark County School District (CCSD) address-based zoning search', url: 'https://www.ccsd.net' },
      { label: 'Summerlin official site (schools and community information)', url: 'https://www.summerlin.com' },
      { label: 'Each school\u2019s own website and contact page (addresses and grades)', url: 'https://www.ccsd.net' },
    ],
    related: [
      { label: 'The Vistas parks and community center', href: '/vistas/parks' },
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Neighborhood: Capri', href: '/communities/capri' },
    ],
    cta: {
      heading: 'Want school zoning checked for your shortlist?',
      body: 'Send Dr. Jan the addresses you are considering and she will run each one through the district\u2019s zoning search before you tour.',
    },
  },
  {
    section: 'vistas',
    topic: 'parks',
    title: 'The Vistas Parks & Community Center | North Tower, South Tower, Community Park',
    description:
      'Guide to The Vistas parks in Summerlin, Las Vegas: North Tower Park, South Tower Park, The Vistas Community Park, and the Vistas Community Center at 11312 Parkside Way.',
    h1: 'The Vistas Parks in Summerlin, Las Vegas',
    eyebrow: 'The Vistas Guide',
    lead:
      'The Vistas was the first village to take shape in Summerlin\u2019s western region, and its parks are built around two clock-tower parks, a large lighted community park, and a community center with a pool.',
    heroImage: '/images/guides/guide-parks.jpg',
    heroFigureAlt:
      'AI-generated illustration of a neighborhood park with a clock tower, shade trees, and walking paths at golden hour in Summerlin, Las Vegas',
    blocks: [
      {
        h2: 'North Tower Park and South Tower Park',
        intro: [
          'Two parks of roughly six to seven acres each are anchored by 48-foot clock towers and are the visual landmarks of The Vistas. Both have children\u2019s play areas, picnic and barbecue areas, and open play space.',
        ],
        subsections: [
          {
            h3: 'North Tower Park',
            body: [
              'Located at 45 Park Vista Drive. Two children\u2019s play areas, picnic and barbecue areas, and an open play area.',
            ],
          },
          {
            h3: 'South Tower Park',
            body: [
              'Located at 1022 Park Vista Drive. Two children\u2019s play areas, an interactive water feature, open play areas, and picnic and barbecue areas.',
            ],
          },
        ],
        figure: {
          src: '/images/guides/guide-parks.jpg',
          alt: 'AI-generated illustration of a clock-tower neighborhood park with grass lawns and play areas in The Vistas, Summerlin',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'The Vistas Community Park',
        intro: [
          'The largest park in the village is roughly 23 to 24 acres (Summerlin\u2019s published figures differ slightly by document). It was Summerlin\u2019s first park with a lighted football field.',
        ],
        bullets: [
          'Lighted football field and lighted baseball and softball fields',
          'Lighted tennis and basketball courts',
          'Group picnic pavilion',
          'Children\u2019s play areas',
        ],
        figure: {
          src: '/images/guides/section-community-park.jpg',
          alt: 'AI-generated illustration of lighted ball fields, tennis courts, and a picnic pavilion at a large community park in Summerlin',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'The Vistas Community Center and pool',
        intro: [
          'The Vistas Community Center is at 11312 Parkside Way, Las Vegas, NV 89138, phone 702-360-1370. Summerlin\u2019s October 2025 village fact sheet lists it at about 12,000 square feet, opened in 2016, with community meeting rooms, a kitchen, an outdoor pool with a slide, and a children\u2019s lagoon with water features. Earlier Summerlin documents list a smaller figure, so treat square footage as approximate.',
          'The center is owned and operated by The Summerlin Council and is listed as a resident-only facility. Ask the Council about access, amenity cards, and guest rules.',
        ],
      },
      {
        h2: 'Trails and nearby recreation',
        intro: [
          'The Vistas connects to Summerlin\u2019s citywide trail network. See the outdoor recreation guide for trails and Red Rock Canyon, and the getting-around guide for drive times.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where are North Tower Park and South Tower Park?',
        answer:
          'North Tower Park is at 45 Park Vista Drive and South Tower Park is at 1022 Park Vista Drive in The Vistas, Las Vegas, NV 89138. Each is anchored by a 48-foot clock tower.',
      },
      {
        question: 'Does The Vistas have a community pool?',
        answer:
          'Yes. The Vistas Community Center at 11312 Parkside Way includes an outdoor pool with a slide and a children\u2019s lagoon. It is owned by The Summerlin Council and listed as resident-only; confirm access rules with the Council.',
      },
      {
        question: 'What sports facilities does The Vistas Community Park have?',
        answer:
          'Summerlin lists lighted football and baseball or softball fields, lighted tennis and basketball courts, a group picnic pavilion, and children\u2019s play areas.',
      },
    ],
    sources: [
      HOWARD_HUGHES_SOURCE,
      SUMMERLIN_COUNCIL_SOURCE,
      { label: 'Summerlin Council community-center directory', url: 'https://www.summerlin.com' },
    ],
    related: [
      { label: 'Outdoor recreation and trails', href: '/vistas/outdoor-recreation' },
      { label: 'Schools near The Vistas', href: '/vistas/schools' },
      { label: 'Neighborhood: Miramonte', href: '/communities/miramonte' },
      { label: 'Neighborhood: Altessa', href: '/communities/altessa' },
    ],
    cta: {
      heading: 'Want a home near the parks?',
      body: 'Tell Dr. Jan which park or street you want to be near and she will build a search around it.',
    },
  },
  {
    section: 'vistas',
    topic: 'hoa-fees',
    title: 'The Vistas HOA Fees, SID & LID Guide | Summerlin West',
    description:
      'Summerlin West HOA assessment, capital contribution fee, and City of Las Vegas special improvement district (SID 808 and 810) billing for The Vistas, Las Vegas NV 89138.',
    h1: 'The Vistas HOA Fees, SIDs and LIDs in Summerlin West',
    eyebrow: 'The Vistas Guide',
    lead:
      'Most Vistas homeowners pay a master-association assessment, a neighborhood sub-association (where one exists), and, on many parcels, a special improvement district assessment billed separately by the district. Here is what each one is and how to confirm the current numbers.',
    heroImage: '/images/guides/guide-hoa-fees.jpg',
    heroFigureAlt:
      'AI-generated illustration of a homeowner reviewing association documents and a utility bill at a kitchen table in a Summerlin home',
    blocks: [
      {
        h2: 'Summerlin West Community Association assessment',
        intro: [
          'The Vistas belongs to the Summerlin West Community Association. Per the Summerlin Council\u2019s 2026 governance update, the monthly assessment is $69. The same update lists a capital contribution fee of $414, split $138 to the West association and $276 to the Council, and an operating budget of about $13.4 million for 2026.',
          'Fees can change every year, so confirm the current figures on the resale documents for the specific home.',
        ],
        table: {
          caption: 'Summerlin master association monthly assessments, 2026 (Summerlin Council update)',
          headers: ['Association', 'Monthly assessment', 'Capital contribution fee'],
          rows: [
            ['Summerlin North Community Association', '$74', '$444 ($148 to North, $296 to Council)'],
            ['Summerlin South Community Association', '$76', '$456 ($152 to South, $304 to Council)'],
            ['Summerlin West Community Association (includes The Vistas)', '$69', '$414 ($138 to West, $276 to Council)'],
          ],
        },
        figure: {
          src: '/images/guides/guide-hoa-fees.jpg',
          alt: 'AI-generated illustration of a homeowner reviewing HOA and assessment paperwork at a kitchen table in a Summerlin, Las Vegas home',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Neighborhood sub-association dues',
        intro: [
          'Some Vistas neighborhoods, especially gated ones and condominium-style communities such as Altessa, carry their own association dues in addition to the master assessment. Public listing sites report a wide range of neighborhood-level figures (some cite roughly $35 to $115 a month). Treat any such figure as a starting point only and get the current number from the association\u2019s resale package.',
        ],
      },
      {
        h2: 'What is a SID, and what is an LID?',
        intro: [
          'A special improvement district (SID) is a financing tool. A government forms the district to pay for infrastructure such as streets, sewers, and lighting, then bills the benefiting parcels over time. In Clark County, related districts may be called SIDs or local improvement districts (LIDs) depending on the governing entity.',
          'For The Vistas, the City of Las Vegas lists special improvement districts 808 and 810 (shown on Summerlin\u2019s SID map for The Vistas and The Paseos). Per the district schedule reviewed in October 2026, the first payment was October 1, 2001 and the final payment is April 1, 2031. Assessments are billed March 1 and September 1, with installments due April 1 and October 1.',
        ],
        bullets: [
          'The balance is tied to the parcel, not the owner, and usually shrinks each year as installments are paid.',
          'Ask the title or escrow company for the remaining SID balance and next due dates on any home you are buying.',
          'Billing is handled by the district\u2019s assessment administrator, not the county tax bill.',
        ],
      },
      {
        h2: 'What should I request before I make an offer?',
        numbered: [
          'Resale package with current master and sub-association dues and any special assessments.',
          'Latest budget and reserve study for any sub-association or condominium building.',
          'Remaining SID balance and billing dates for the parcel.',
          'CC&Rs and rental, parking, and architectural rules.',
          'A lender estimate that includes association dues and assessments.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the Summerlin West HOA fee in 2026?',
        answer:
          'The Summerlin Council\u2019s 2026 update lists a $69 monthly assessment for the Summerlin West Community Association and a $414 capital contribution fee. Always confirm current figures on the resale documents.',
      },
      {
        question: 'Does The Vistas have a SID?',
        answer:
          'Yes. The City of Las Vegas lists SID 808 and 810 for The Vistas and The Paseos, with a final payment scheduled for April 1, 2031. Confirm the remaining balance for any parcel with the title or escrow company.',
      },
      {
        question: 'When are SID installments due?',
        answer:
          'Per the district schedule reviewed in October 2026, assessments are billed March 1 and September 1 with installments due April 1 and October 1.',
      },
      {
        question: 'Do all Vistas neighborhoods have a separate HOA?',
        answer:
          'Not necessarily. Many have a sub-association in addition to the master assessment, especially gated and condominium-style communities. Ask for the resale package to see exactly what applies.',
      },
    ],
    sources: [
      SUMMERLIN_COUNCIL_SOURCE,
      { label: 'City of Las Vegas special improvement district schedule (Assessment Management Group)', url: 'https://www.lasvegasnevada.gov' },
      { label: 'Summerlin SID map', url: 'https://www.summerlin.com' },
    ],
    related: [
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
      { label: 'New-home builders in The Vistas', href: '/vistas/builders' },
      { label: 'Neighborhood: Altessa', href: '/communities/altessa' },
      { label: 'Summerlin ZIP code map', href: '/summerlin/zip-codes' },
    ],
    cta: {
      heading: 'Want the true monthly cost of a Vistas home?',
      body: 'Dr. Jan will pull the resale package and SID balance for any home you like so the payment you see is the payment you pay.',
    },
  },
  {
    section: 'vistas',
    topic: 'builders',
    title: 'The Vistas Builders | KB Home, Pulte, Toll Brothers & More',
    description:
      'Which builders developed The Vistas in Summerlin, Las Vegas: KB Home, Kimball Hill, Pulte, R/S Homes, Richmond American, Ryland, Toll Brothers, William Lyon, and Woodside.',
    h1: 'The Vistas Builders in Summerlin, Las Vegas',
    eyebrow: 'The Vistas Guide',
    lead:
      'The Vistas began development in 2000 and is now built out, so nearly every home is resale. Knowing the builder helps you compare floor plans, construction era, and warranty history.',
    heroImage: '/images/guides/guide-builders.jpg',
    heroFigureAlt:
      'AI-generated illustration of a home under construction beside finished stucco homes with a Summerlin mountain backdrop',
    blocks: [
      {
        h2: 'Which builders worked in The Vistas?',
        intro: [
          'Summerlin\u2019s published village profile lists these builders among those that built in The Vistas. Where a builder can be tied to a specific neighborhood from public sources, it is noted below; the rest should be confirmed from the home\u2019s MLS record or county parcel history.',
        ],
        table: {
          caption: 'Builders reported in The Vistas and neighborhood links we can confirm',
          headers: ['Builder', 'Confirmed Vistas neighborhoods', 'Note'],
          rows: [
            ['KB Home', 'Capri', 'Neighborhood built 2003 to 2004'],
            ['Pulte Homes', 'Miramonte, Paradiso', 'Neighborhoods built from 2003 to 2005'],
            ['Toll Brothers', 'Barrington, Monterossa', 'Neighborhoods built from 2002 to 2004'],
            ['Kimball Hill Homes', 'Not confirmed here', 'Company filed for bankruptcy in 2008'],
            ['R/S Homes', 'Not confirmed here', 'Confirm from MLS or parcel history'],
            ['Richmond American Homes', 'Not confirmed here', 'Confirm from MLS or parcel history'],
            ['Ryland Homes', 'Not confirmed here', 'Later part of CalAtlantic, acquired by Lennar in 2018'],
            ['William Lyon Homes', 'Not confirmed here', 'Acquired by Taylor Morrison in 2020'],
            ['Woodside Homes', 'Not confirmed here', 'Confirm from MLS or parcel history'],
          ],
        },
        figure: {
          src: '/images/guides/guide-builders.jpg',
          alt: 'AI-generated illustration of a new home under construction next to finished homes in a Summerlin, Las Vegas neighborhood',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'What does builder history mean for a resale buyer?',
        bullets: [
          'Plan names and original specs are usually available from the MLS record or the original sales brochure.',
          'Construction-era systems (HVAC, water heaters, roof underlayment) are more relevant than the builder name for a home built in the early 2000s.',
          'Builder warranties have expired on a village that began development in 2000. Rely on a home inspection and any seller disclosures.',
          'Some builders no longer exist or have merged, so do not assume a warranty or documents can be obtained from the original company.',
        ],
      },
      {
        h2: 'Looking for new construction?',
        intro: [
          'New-construction communities are in other Summerlin villages. Dr. Jan can show you what is currently available in Summerlin through RealScout, along with resale alternatives in The Vistas.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Who built Capri in The Vistas?',
        answer: 'KB Home built Capri in 2003 and 2004, according to public sources.',
      },
      {
        question: 'Which Vistas neighborhoods were built by Toll Brothers?',
        answer: 'Barrington and Monterossa are Toll Brothers neighborhoods built from roughly 2002 to 2004.',
      },
      {
        question: 'Are there new homes for sale in The Vistas?',
        answer:
          'The Vistas began development in 2000 and is built out, so nearly all homes are resale. New construction is available in other Summerlin villages.',
      },
    ],
    sources: [
      HOWARD_HUGHES_SOURCE,
      { label: 'Clark County Assessor parcel search (year built and parcel history)', url: 'https://www.clarkcountynv.gov' },
    ],
    related: [
      { label: 'Neighborhood: Barrington', href: '/communities/barrington' },
      { label: 'Neighborhood: Capri', href: '/communities/capri' },
      { label: 'Neighborhood: Paradiso', href: '/communities/paradiso' },
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
    ],
    cta: {
      heading: 'Want to compare builders and plans?',
      body: 'Dr. Jan can put two or three Vistas neighborhoods side by side with real comparable sales.',
    },
  },
  {
    section: 'vistas',
    topic: 'outdoor-recreation',
    title: 'Outdoor Recreation Near The Vistas | Red Rock Canyon & Summerlin Trails',
    description:
      'Outdoor recreation near The Vistas in Summerlin, Las Vegas: Red Rock Canyon National Conservation Area and Summerlin\u2019s 150-plus miles of trails.',
    h1: 'Outdoor Recreation Near The Vistas in Summerlin',
    eyebrow: 'The Vistas Guide',
    lead:
      'Summerlin sits at the base of the Spring Mountains and beside Red Rock Canyon. The Vistas is on the west side of the community, so trailheads and open space are part of daily life for many residents.',
    heroImage: '/images/guides/guide-outdoor-recreation.jpg',
    heroFigureAlt:
      'AI-generated illustration of hikers on a desert trail with red sandstone peaks near Summerlin, Las Vegas, at sunrise',
    blocks: [
      {
        h2: 'Red Rock Canyon National Conservation Area',
        intro: [
          'Red Rock Canyon is a Bureau of Land Management conservation area just west of Summerlin with hiking, climbing, and a scenic drive. Entry rules, fees, and timed-entry reservations have changed from season to season, so check the official site before you go.',
        ],
        figure: {
          src: '/images/guides/guide-outdoor-recreation.jpg',
          alt: 'AI-generated illustration of hikers on a desert trail with red sandstone cliffs near Red Rock Canyon and Summerlin',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Summerlin trails',
        intro: [
          'Summerlin publishes a trail network of more than 150 miles of paved and natural-surface trails that link villages, parks, and open space. Trail availability and closures change, so use Summerlin\u2019s trail map for current routes.',
        ],
        figure: {
          src: '/images/guides/section-trails.jpg',
          alt: 'AI-generated illustration of a paved multi-use trail winding through desert landscaping beside Summerlin neighborhoods',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Parks inside The Vistas',
        intro: [
          'For play areas, ball fields, and the community pool, see the Vistas parks guide. Named stops buyers ask about most often include The Vistas Community Park and Center, North Tower Park, and South Tower Park.',
        ],
        bullets: [
          'Start with the parks guide for addresses and what each site includes.',
          'Confirm pool and center hours with the association before you plan around them.',
          'Pair park proximity with street-level comps \u2014 two homes a few blocks apart can feel very different.',
        ],
      },
      {
        h2: 'Desert safety basics',
        bullets: [
          'Carry more water than you think you need, especially from May through September.',
          'Start early in summer; surface temperatures can be dangerous by mid-morning.',
          'Tell someone your route and check weather for flash-flood risk before heading into canyons.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How far is Red Rock Canyon from The Vistas?',
        answer:
          'Red Rock Canyon is a short drive west of Summerlin. Check a map app for the exact route and timing from your address, and confirm current entry rules with the Bureau of Land Management.',
      },
      {
        question: 'How many miles of trails does Summerlin have?',
        answer: 'Summerlin publishes more than 150 miles of trails. Use Summerlin\u2019s trail map for current routes.',
      },
      {
        question: 'Which parks are inside The Vistas?',
        answer:
          'Buyers most often ask about The Vistas Community Park and Center, North Tower Park, and South Tower Park. See the Vistas parks guide for details and verify hours with the association.',
      },
    ],
    sources: [
      { label: 'Bureau of Land Management, Red Rock Canyon National Conservation Area', url: 'https://www.blm.gov' },
      { label: 'Summerlin trail map and community information', url: 'https://www.summerlin.com' },
    ],
    related: [
      { label: 'The Vistas parks', href: '/vistas/parks' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Dining, shopping and entertainment', href: '/vistas/dining-shopping-entertainment' },
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
    ],
    cta: {
      heading: 'Want to live closer to the trails?',
      body: 'Tell Dr. Jan which trailhead or park you use most and she will search around it.',
    },
  },
  {
    section: 'vistas',
    topic: 'dining-shopping-entertainment',
    title: 'Dining, Shopping & Entertainment Near The Vistas | Summerlin',
    description:
      'Where residents of The Vistas in Summerlin shop, dine, and spend an evening out: Vista Commons, Downtown Summerlin, Red Rock Casino Resort Spa, and more.',
    h1: 'Dining, Shopping and Entertainment Near The Vistas',
    eyebrow: 'The Vistas Guide',
    lead:
      'The Vistas has a neighborhood shopping center inside the village, and Summerlin\u2019s larger retail and entertainment centers are a short drive away.',
    heroImage: '/images/guides/guide-dining-shopping-entertainment.jpg',
    heroFigureAlt:
      'AI-generated illustration of an open-air shopping and dining plaza at dusk with string lights and mountains beyond, Summerlin Las Vegas',
    blocks: [
      {
        h2: 'Everyday shopping inside The Vistas',
        intro: [
          'Vista Commons is a 13-acre neighborhood shopping center of more than 100,000 square feet anchored by Albertsons, according to Summerlin\u2019s village profile. Tenants change, so check current listings online.',
        ],
        table: {
          caption: 'Centers Vistas residents use most (tenants change \u2014 verify before you go)',
          headers: ['Center', 'Rough role', 'Notes'],
          rows: [
            ['Vista Commons', 'In-village grocery and daily errands', '13 acres; Albertsons-anchored per Summerlin village profile'],
            ['Downtown Summerlin', 'Open-air retail, dining, events', 'Also home to Las Vegas Ballpark (Aviators)'],
            ['Red Rock Casino Resort Spa', 'Dining and entertainment', 'West Charleston near the beltway; check age rules'],
            ['Sahara & Town Center retail', 'Larger grocery / retail trip', 'Whole Foods center opened May 2025 per Summerlin info'],
          ],
        },
        figure: {
          src: '/images/guides/guide-dining-shopping-entertainment.jpg',
          alt: 'AI-generated illustration of an open-air plaza with restaurants and shops at dusk near Summerlin, Las Vegas',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Downtown Summerlin',
        intro: [
          'Downtown Summerlin is the community\u2019s open-air center for shopping, dining, and events. It is also home to Las Vegas Ballpark, where the Las Vegas Aviators play. Hours, events, and tenants change often; use the center\u2019s own site for current information.',
        ],
      },
      {
        h2: 'Red Rock Casino Resort Spa',
        intro: [
          'Red Rock Casino Resort Spa is a resort on West Charleston Boulevard near the Summerlin beltway interchange with gaming, restaurants, and entertainment. Check the resort\u2019s website for current offerings and age restrictions.',
        ],
      },
      {
        h2: 'Other everyday needs',
        bullets: [
          'A Whole Foods Market retail center, a 74-acre development at Sahara Avenue and Town Center Drive, opened in May 2025 per Summerlin\u2019s village information.',
          'Summerlin Hospital Medical Center is roughly 2.7 miles from Altessa by public mapping; distances from other Vistas addresses will differ.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there a grocery store in The Vistas?',
        answer:
          'Vista Commons, a 13-acre neighborhood shopping center, is anchored by Albertsons according to Summerlin\u2019s village profile. Confirm current tenants before you rely on a specific store.',
      },
      {
        question: 'What is Downtown Summerlin?',
        answer:
          'Downtown Summerlin is Summerlin\u2019s open-air shopping, dining, and entertainment district and the home of Las Vegas Ballpark, where the Las Vegas Aviators play.',
      },
      {
        question: 'Where do Vistas residents go for a larger night out?',
        answer:
          'Downtown Summerlin and Red Rock Casino Resort Spa are the usual short drives. Confirm hours, events, and any age restrictions on each venue\u2019s site before you go.',
      },
    ],
    sources: [HOWARD_HUGHES_SOURCE, { label: 'Downtown Summerlin official site', url: 'https://www.downtownsummerlin.com' }],
    related: [
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Outdoor recreation', href: '/vistas/outdoor-recreation' },
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
      { label: 'The Vistas parks', href: '/vistas/parks' },
    ],
    cta: {
      heading: 'Want to see The Vistas in person?',
      body: 'Book a short call with Dr. Jan and she will plan a tour route that includes the shops and amenities you care about.',
    },
  },
  {
    section: 'vistas',
    topic: 'getting-around',
    title: 'Getting Around The Vistas | I-215 Access, Roads & Airport Drive Time',
    description:
      'Major road access to The Vistas in Summerlin, Las Vegas: the I-215 Beltway, Alta Drive, Town Center Drive, Hualapai Way, Far Hills Avenue, and drive time to Harry Reid International Airport.',
    h1: 'Getting Around The Vistas: Roads, I-215 and the Airport',
    eyebrow: 'The Vistas Guide',
    lead:
      'The Vistas sits near the I-215 Beltway on Summerlin\u2019s west side. This guide covers the main roads and what to expect for the airport run.',
    heroImage: '/images/guides/guide-getting-around.jpg',
    heroFigureAlt:
      'AI-generated illustration of a divided boulevard with palm trees and distant mountains leading toward Summerlin, Las Vegas',
    blocks: [
      {
        h2: 'Main roads and freeway access',
        bullets: [
          'I-215 Beltway: the freeway that serves Summerlin\u2019s west side and connects to the rest of the valley.',
          'Far Hills Avenue and Alta Drive: local arterials near the Vistas neighborhoods of Barrington, Altessa, and Paradiso.',
          'Town Center Drive and Hualapai Way: north-south routes toward Downtown Summerlin and Charleston Boulevard.',
          'Charleston Boulevard: the main east-west corridor linking Summerlin to Red Rock Canyon and toward the Strip.',
        ],
        outro: [
          'Which interchange is fastest depends on your street, so check a map app for your address and the time of day you travel.',
        ],
        table: {
          caption: 'Arterials near The Vistas and what they connect (verify routing for your street)',
          headers: ['Road', 'Useful for', 'Nearby neighborhoods'],
          rows: [
            ['I-215 Beltway', 'Valley-wide freeway access', 'West edge of The Vistas'],
            ['Far Hills Avenue', 'Local east-west travel inside the village', 'Barrington, Altessa'],
            ['Alta Drive', 'East-west arterial toward the beltway', 'Paradiso, Canterra area'],
            ['Town Center Drive', 'North-south toward Downtown Summerlin', 'Central Summerlin West'],
            ['Hualapai Way', 'North-south connector toward Charleston', 'Western Summerlin routes'],
            ['Charleston Boulevard', 'Red Rock Canyon and east toward the Strip', 'Southern approach corridors'],
          ],
        },
        figure: {
          src: '/images/guides/guide-getting-around.jpg',
          alt: 'AI-generated illustration of a palm-lined boulevard heading toward the Spring Mountains in Summerlin, Las Vegas',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'How far is Harry Reid International Airport?',
        intro: [
          'Harry Reid International Airport (formerly McCarran) is roughly 20 miles from The Vistas. Public mapping from Altessa estimates about 19.6 miles and 25 minutes in normal conditions. Rush hour, events, and construction can add time, so allow extra on travel days.',
        ],
        numbered: [
          'Check your map app for the exact I-215 route from your street, not a village average.',
          'Add buffer for morning and evening peaks on the beltway.',
          'On flight days, check NDOT alerts for construction before you leave.',
        ],
      },
      {
        h2: 'Everyday errands',
        bullets: [
          'Public mapping from Altessa lists three shopping centers within 2.6 miles, about a six-minute drive.',
          'Summerlin Hospital Medical Center is about 2.7 miles from Altessa, about five minutes.',
          'ZIP 89138 covers The Vistas; see the Summerlin ZIP guide for how 89135 and 89134 sit relative to West.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How far is The Vistas from the Las Vegas airport?',
        answer:
          'Roughly 20 miles. Public mapping from Altessa estimates about 25 minutes in normal traffic. Peak times and events can add time.',
      },
      {
        question: 'What freeway serves The Vistas?',
        answer: 'The I-215 Beltway runs along Summerlin\u2019s west side near The Vistas.',
      },
      {
        question: 'Which roads matter most inside The Vistas?',
        answer:
          'Far Hills Avenue and Alta Drive handle a lot of local trips. Town Center Drive and Hualapai Way connect toward Downtown Summerlin and Charleston Boulevard. Confirm the best exit for your street with a map app.',
      },
    ],
    sources: [
      { label: 'Public mapping data for distances from Altessa (Apartments.com neighborhood page)', url: 'https://www.apartments.com' },
      { label: 'Nevada Department of Transportation road information', url: 'https://www.dot.nv.gov' },
    ],
    related: [
      { label: 'Summerlin ZIP code map', href: '/summerlin/zip-codes' },
      { label: 'Dining, shopping and entertainment', href: '/vistas/dining-shopping-entertainment' },
      { label: 'Outdoor recreation', href: '/vistas/outdoor-recreation' },
      { label: 'Las Vegas ZIP code map', href: '/las-vegas/zip-codes' },
    ],
    cta: {
      heading: 'Want to test your commute before you buy?',
      body: 'Dr. Jan can suggest the times of day to drive your route so you see what it is actually like.',
    },
  },
  {
    section: 'summerlin',
    topic: 'homes-for-sale',
    title: 'Homes for Sale in Summerlin, Las Vegas | Live MLS Listings',
    description:
      'Search Summerlin homes for sale in Las Vegas, NV, including The Vistas, with live MLS listings and Dr. Jan Duffy of Berkshire Hathaway HomeServices Nevada Properties.',
    h1: 'Homes for Sale in Summerlin, Las Vegas',
    eyebrow: 'Summerlin Real Estate',
    lead:
      'Search current Summerlin listings below, then use the guides on this site to check fees, schools, and neighborhoods before you tour.',
    heroImage: '/images/guides/guide-homes-for-sale.jpg',
    heroFigureAlt:
      'AI-generated illustration of a modern stucco home with tile roof and desert landscaping at golden hour in Summerlin, Las Vegas',
    blocks: [
      {
        h2: 'Current Summerlin listings',
        intro: [
          'Listings below update from the MLS through RealScout. Save a search to be alerted when new homes match.',
        ],
        showListings: true,
        figure: {
          src: '/images/guides/guide-homes-for-sale.jpg',
          alt: 'AI-generated illustration of a desert-landscaped stucco home with a tile roof in Summerlin, Las Vegas',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Summerlin has three master associations',
        intro: [
          'Summerlin is governed by three master associations plus the Summerlin Council. Per the Council\u2019s 2026 update, monthly assessments are $74 (North), $76 (South), and $69 (West, which includes The Vistas). Sub-association dues and special assessments are separate.',
        ],
      },
      {
        h2: 'Summerlin West vs North and South',
        intro: [
          'The Vistas sits in Summerlin West. Master assessments differ across West, North, and South, and many neighborhoods add sub-association dues. When you compare two listings, match the master association first, then the sub-HOA, then SID balances.',
        ],
        bullets: [
          'West (includes The Vistas): start with the HOA/SID guide on this site, then confirm the parcel numbers on title.',
          'North and South: useful comps for lifestyle, but not interchangeable for monthly cost.',
          'New construction and resale mix differs by village — ask which inventory type you are seeing.',
        ],
      },
      {
        h2: 'Where do I start?',
        numbered: [
          'Pick the part of Summerlin that fits your commute and schedule.',
          'Compare monthly cost with the HOA, SID, and tax estimates, not list price alone.',
          'Check school zoning for each address by street, not by village name.',
          'Tour in person and ask for the resale package early.',
          'Save a RealScout search so new MLS matches reach you the same day.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I search Summerlin homes for sale?',
        answer:
          'Use the live listing widget on this page or create a RealScout account to save a search and get alerts when new Summerlin homes hit the MLS.',
      },
      {
        question: 'Are Summerlin HOA fees the same everywhere?',
        answer:
          'No. Summerlin North, South, and West have different master assessments, and many neighborhoods add sub-association dues and special assessments.',
      },
      {
        question: 'Is The Vistas in Summerlin West?',
        answer:
          'Yes. The Vistas is a Summerlin West village in ZIP 89138. Confirm master and sub-association dues for the specific parcel before you write an offer.',
      },
    ],
    sources: [
      SUMMERLIN_COUNCIL_SOURCE,
      { label: 'Nevada MLS data via RealScout', url: 'https://drjanduffy.realscout.com' },
    ],
    related: [
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Schools near The Vistas', href: '/vistas/schools' },
      { label: 'Summerlin ZIP code map', href: '/summerlin/zip-codes' },
      { label: 'Homes for rent in Summerlin', href: '/summerlin/homes-for-rent' },
    ],
    cta: {
      heading: 'Ready to start your Summerlin home search?',
      body: 'Create a free RealScout search or book a short call with Dr. Jan.',
    },
  },
  {
    section: 'summerlin',
    topic: 'homes-for-rent',
    title: 'Homes for Rent in Summerlin, Las Vegas | Renter & Landlord Basics',
    description:
      'Renting in Summerlin, Las Vegas: how to search, what to ask, and Nevada security-deposit basics, plus options if you are deciding between renting and buying.',
    h1: 'Homes for Rent in Summerlin, Las Vegas',
    eyebrow: 'Summerlin Real Estate',
    lead:
      'Rent levels move quickly, so this page does not quote rents. It explains how to search, what to ask, and when it may make sense to compare buying.',
    heroImage: '/images/guides/guide-homes-for-rent.jpg',
    heroFigureAlt:
      'AI-generated illustration of a home with a for-lease sign in the front yard of a Summerlin neighborhood',
    blocks: [
      {
        h2: 'How to search for a Summerlin rental',
        bullets: [
          'Use major rental platforms and property-manager sites; rentals are not part of the for-sale search on this page.',
          'Search by ZIP code (Summerlin ZIPs include 89134, 89135, 89138, and 89144) and then verify the exact address.',
          'Some community types, such as Altessa in The Vistas, are marketed as apartment homes; ask the property manager how units are owned and leased.',
        ],
        figure: {
          src: '/images/guides/guide-homes-for-rent.jpg',
          alt: 'AI-generated illustration of a single-family home with a for-lease sign in a Summerlin, Las Vegas neighborhood',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Nevada rental basics',
        intro: [
          'Under NRS 118A.242, a residential landlord may not charge a security deposit of more than three months of rent. Under NRS 118A.250, a landlord must give a written receipt for the deposit on request. Laws change and this is not legal advice; confirm with Nevada Legal Aid or an attorney.',
        ],
      },
      {
        h2: 'What to ask before you sign',
        numbered: [
          'Who pays association fees, and are there rules the tenant must follow?',
          'What is the deposit, and what is the move-out inspection process?',
          'Is the home a single-family house, townhome, or condominium-style unit, and who owns it?',
          'How are maintenance requests handled and what are the response times?',
          'What are the pet policy and any related fees?',
        ],
      },
      {
        h2: 'Thinking about buying instead?',
        intro: [
          'Compare the full monthly cost of owning, including association dues, special assessments, insurance, and taxes, against rent. Dr. Jan can run that comparison for a specific home.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the maximum security deposit in Nevada?',
        answer:
          'Nevada law (NRS 118A.242) caps a residential security deposit at three months of rent. This is general information and not legal advice.',
      },
      {
        question: 'Does this page list Summerlin rentals?',
        answer:
          'No. This site\u2019s live search covers homes for sale. Use rental platforms or property managers for current leases.',
      },
    ],
    sources: [
      { label: 'Nevada Revised Statutes Chapter 118A (landlord and tenant)', url: 'https://www.leg.state.nv.us/nrs/nrs-118a.html' },
    ],
    related: [
      { label: 'Homes for sale in Summerlin', href: '/summerlin/homes-for-sale' },
      { label: 'Summerlin ZIP code map', href: '/summerlin/zip-codes' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
      { label: 'Neighborhood: Altessa', href: '/communities/altessa' },
    ],
    cta: {
      heading: 'Deciding between renting and buying?',
      body: 'Book a short call and Dr. Jan will compare the true monthly cost of owning in Summerlin to what you are paying now.',
    },
  },
  {
    section: 'summerlin',
    topic: 'zip-codes',
    title: 'Summerlin ZIP Code Map | 89134, 89135, 89138, 89144',
    description:
      'Summerlin ZIP codes explained: 89134, 89135, 89138 (The Vistas and Summerlin West), and 89144, with which city or county jurisdiction applies.',
    h1: 'Summerlin ZIP Code Map and Guide',
    eyebrow: 'Summerlin Real Estate',
    lead:
      'The Vistas is in ZIP 89138. This table shows the four main Summerlin ZIP codes and neighboring areas, and explains why a mailing address does not always match a city limit.',
    heroImage: '/images/guides/guide-summerlin-zip-codes.jpg',
    heroFigureAlt:
      'AI-generated illustration of a stylized map of Summerlin Las Vegas with color-coded ZIP code areas and a mountain backdrop',
    blocks: [
      {
        h2: 'Summerlin ZIP codes at a glance',
        table: {
          caption: 'Summerlin ZIP codes (Census ZIP area and place boundaries; confirm the exact parcel)',
          headers: ['ZIP', 'Jurisdiction', 'Main communities and landmarks'],
          rows: [
            ['89134', 'City of Las Vegas (Summerlin)', 'Sun City Summerlin (age-restricted 55+), Tournament Hills, The Trails'],
            ['89135', 'Summerlin South (Clark County), plus open county land', 'The Ridges, Red Rock Country Club, The Summit Club, Downtown Summerlin'],
            ['89138', 'City of Las Vegas (Summerlin)', 'Summerlin West villages, including The Vistas'],
            ['89144', 'City of Las Vegas (Summerlin)', 'The Hills villages'],
          ],
        },
        figure: {
          src: '/images/guides/guide-summerlin-zip-codes.jpg',
          alt: 'AI-generated illustration of a stylized Summerlin ZIP code map with Red Rock mountains in the background',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'Why jurisdiction matters',
        intro: [
          'A Las Vegas mailing address can sit in the City of Las Vegas or in unincorporated Clark County. That changes who handles zoning and permits, which property-tax district applies, and which agency provides some services. Every home in the valley is in the Clark County School District.',
          'Use the Clark County Assessor parcel search to confirm the tax district and jurisdiction for any home.',
        ],
      },
      {
        h2: 'Nearby ZIP codes buyers often compare',
        bullets: [
          '89128: City of Las Vegas, Desert Shores area.',
          '89117: City of Las Vegas and Spring Valley (county), including The Lakes and Canyon Gate.',
          '89129 and 89149: City of Las Vegas and unincorporated Lone Mountain area.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What ZIP code is The Vistas in Summerlin?',
        answer: 'The Vistas is in ZIP code 89138, Las Vegas, NV.',
      },
      {
        question: 'Is Summerlin in the City of Las Vegas?',
        answer:
          'Parts of Summerlin are in the City of Las Vegas and parts of Summerlin South are in unincorporated Clark County. The 89135 ZIP includes Summerlin South (county) land. Confirm with the Clark County Assessor.',
      },
    ],
    sources: [
      { label: 'U.S. Census Bureau ZIP Code Tabulation Areas (2020) and place boundaries', url: 'https://www.census.gov' },
      { label: 'Clark County Assessor parcel search', url: 'https://www.clarkcountynv.gov' },
    ],
    related: [
      { label: 'Las Vegas ZIP code map', href: '/las-vegas/zip-codes' },
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
      { label: 'Schools near The Vistas', href: '/vistas/schools' },
      { label: 'HOA, SID and fee guide', href: '/vistas/hoa-fees' },
    ],
    cta: {
      heading: 'Not sure which Summerlin ZIP fits?',
      body: 'Tell Dr. Jan your commute and lifestyle priorities and she will point you to the right villages.',
    },
  },
  {
    section: 'las-vegas',
    topic: 'zip-codes',
    title: 'Las Vegas ZIP Code Map | Valley ZIPs & Which City or County Applies',
    description:
      'Las Vegas Valley ZIP codes explained, with Summerlin, Spring Valley, Henderson, and the Strip areas and how to check whether an address is in the City of Las Vegas or unincorporated Clark County.',
    h1: 'Las Vegas ZIP Code Map and Guide',
    eyebrow: 'Las Vegas Real Estate',
    lead:
      'A Las Vegas mailing address does not always mean the City of Las Vegas. This guide covers the ZIPs most buyers compare with Summerlin and how to confirm the jurisdiction for a specific home.',
    heroImage: '/images/guides/guide-las-vegas-zip-codes.jpg',
    heroFigureAlt:
      'AI-generated illustration of a stylized Las Vegas Valley ZIP code map with the Strip skyline and mountains',
    blocks: [
      {
        h2: 'Why a Las Vegas address is not always the City of Las Vegas',
        intro: [
          'The Postal Service assigns ZIP codes to deliver mail and does not draw city limits. Many homes with a Las Vegas address sit in unincorporated Clark County towns such as Paradise, Spring Valley, Enterprise, and Summerlin South.',
          'That matters because zoning, permits, property-tax district, and some services depend on the jurisdiction. Every home in the valley is in the Clark County School District.',
        ],
        figure: {
          src: '/images/guides/guide-las-vegas-zip-codes.jpg',
          alt: 'AI-generated illustration of the Las Vegas Valley with ZIP code areas and the Strip skyline',
          caption: AI_CAPTION,
        },
      },
      {
        h2: 'ZIP codes buyers often compare',
        table: {
          caption: 'Selected Las Vegas Valley ZIPs (Census ZIP area and place boundaries; confirm the exact parcel)',
          headers: ['ZIP', 'City or town', 'Main communities and landmarks'],
          rows: [
            ['89101', 'City of Las Vegas', 'Downtown Las Vegas, Fremont Street'],
            ['89117', 'City of Las Vegas and Spring Valley (county)', 'The Lakes, Canyon Gate, Peccole Ranch'],
            ['89119', 'Paradise (county), small part Enterprise', 'Harry Reid International Airport, south Strip'],
            ['89128', 'City of Las Vegas', 'Desert Shores'],
            ['89134', 'City of Las Vegas (Summerlin)', 'Sun City Summerlin, Tournament Hills, The Trails'],
            ['89135', 'Summerlin South (county), plus open county land', 'The Ridges, Red Rock Country Club, Downtown Summerlin'],
            ['89138', 'City of Las Vegas (Summerlin)', 'Summerlin West villages, including The Vistas'],
            ['89141', 'Enterprise (county)', 'Southern Highlands'],
            ['89144', 'City of Las Vegas (Summerlin)', 'The Hills villages'],
            ['89145', 'City of Las Vegas', 'Queensridge, Peccole Ranch'],
            ['89147', 'Spring Valley (county)', 'Desert Breeze Park'],
            ['89148', 'Spring Valley and Enterprise (county)', 'Rhodes Ranch'],
            ['89166', 'City of Las Vegas, plus open county land', 'Skye Canyon, Providence'],
            ['89011', 'Henderson', 'Lake Las Vegas, Cadence'],
          ],
        },
      },
      {
        h2: 'How do I confirm the jurisdiction for a home?',
        numbered: [
          'Look up the parcel on the Clark County Assessor parcel search. It shows the tax district and the city or town.',
          'Ask the title or escrow company to confirm the tax district and any special assessments.',
          'Run the address through the CCSD zoning search for school assignments.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is every Las Vegas ZIP code inside the City of Las Vegas?',
        answer:
          'No. Many Las Vegas-addressed homes are in unincorporated Clark County towns such as Paradise, Spring Valley, and Enterprise. Check the parcel on the Clark County Assessor site.',
      },
      {
        question: 'Which ZIP code is Summerlin?',
        answer:
          'Summerlin includes 89134, 89135, 89138 (The Vistas), and 89144. See the Summerlin ZIP code page for details.',
      },
    ],
    sources: [
      { label: 'U.S. Census Bureau ZIP Code Tabulation Areas (2020) and place boundaries', url: 'https://www.census.gov' },
      { label: 'Clark County Assessor parcel search', url: 'https://www.clarkcountynv.gov' },
    ],
    related: [
      { label: 'Summerlin ZIP code map', href: '/summerlin/zip-codes' },
      { label: 'Summerlin homes for sale', href: '/summerlin/homes-for-sale' },
      { label: 'Getting around The Vistas', href: '/vistas/getting-around' },
      { label: 'Schools near The Vistas', href: '/vistas/schools' },
    ],
    cta: {
      heading: 'Comparing Summerlin with other Las Vegas areas?',
      body: 'Dr. Jan can walk you through jurisdiction, fees, and commute trade-offs between the areas on your list.',
    },
  },
] as const;

export function guidePath(g: Pick<Guide, 'section' | 'topic'>): string {
  return `/${g.section}/${g.topic}`;
}

export function getGuide(section: GuideSection, topic: string): Guide | undefined {
  return VISTAS_GUIDES.find((g) => g.section === section && g.topic === topic);
}

export function getGuidesForSection(section: GuideSection): Guide[] {
  return VISTAS_GUIDES.filter((g) => g.section === section);
}
