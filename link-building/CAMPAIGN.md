# Link Building Campaign: SEO, GEO, AEO

Site: https://www.thevistassummerlin.com
Business data source of truth: the live Google Business Profile (see `GOOGLE_BUSINESS_PROFILE_STRATEGY.md` and `.cursor/rules/gbp_precedence.mdc`).

## Starting point (SpyFu, checked before this campaign)

- 115 organic keywords, about 27 estimated monthly SEO clicks, 0 inbound links.
- Targets: "homes for sale in vistas in las vegas", "portofino las vegas", "vistas community center", "ashton park homeowners association", "the vistas summerlin", "summerlin market report".

Zero inbound links is the main ceiling on rankings, local pack visibility, and whether AI answer engines cite the site. Re-pull SpyFu and Search Console numbers at day 0, 30, 60 and 90. Do not promise a ranking outcome.

## Rules for every link

1. Earned or editorial only. No paid links, link swaps at scale, private blog networks, or fake reviews.
2. NAP must match the GBP exactly: The Vistas Summerlin | Homes by Dr Jan Duffy, 11312 Parkside Way, Las Vegas, NV 89138, (702) 500-0607.
3. Use "Dr. Jan Duffy", never "Janet". License S.0197614.LLC, Berkshire Hathaway HomeServices Nevada Properties.
4. Fair Housing: describe homes, amenities, and market data. Do not use "safe neighborhood", "good schools", or "family-friendly".
5. Only state facts that are on the site or in the GBP. If a number is not verified, leave it out.
6. Anything sent or posted publicly needs Dr. Duffy's go-ahead first.

## Linkable assets (already on the site)

| Asset | URL | Why it earns links |
| --- | --- | --- |
| Press and expert source page | /press | Verified citation details and topics for journalists and bloggers |
| Market reports | /market-reports | Dated local data that others can cite |
| Recent sales | /sold | Specific, dated closings by subcommunity |
| Community directory | /communities | Reference for every Vistas subcommunity |
| FAQ | /faq | Direct answers that AI answer engines can quote |

Next assets to build when real data is supplied (do not publish placeholder numbers):
- A dated quarterly "Vistas Summerlin market snapshot" with source and date on every figure.
- A subcommunity comparison table (lot size, square footage, HOA dues) using verified MLS data.

## Phases

### Phase 1: Foundations (week 1)
Claim and match NAP on the profiles in `outreach-tracker.csv` tier 1: Bing Places, Apple Business Connect, brokerage agent page, GLVAR and Nevada REALTORS profiles, Realtor.com, Zillow, Homes.com, and the Facebook About link. Ask the brokerage to link to `/about` and `/press`.

### Phase 2: Local relevance (weeks 2 to 4)
Tier 2 targets: Summerlin-area civic and community groups, the local chamber directory (confirm any fee first), veteran-owned business directories, and local newsletters and podcasts. Offer a specific asset, not a generic link request.

### Phase 3: Editorial and partners (weeks 4 to 12)
Respond to journalist-source requests only where Dr. Duffy has real expertise and the facts are verifiable. Co-author checklists with local movers, home services, lenders, and title partners. Check RESPA and referral-fee rules before any co-marketing with lenders or title companies.

## GEO and AEO tasks

- `public/llms.txt` lists the business, key pages, and citation rules, matching the GBP.
- `/press` includes ProfilePage schema and a plain citation block.
- Keep the FAQ and market pages date-stamped so answer engines can attribute a source.
- Consistent entity data: the same name, address, phone, and license everywhere, and `sameAs` links in schema only to profiles Dr. Duffy controls.
- Track AI citations monthly by asking ChatGPT, Gemini, Perplexity, and Google AI Overviews the target questions and recording whether the site appears.

## Measurement

| Metric | Source | Cadence |
| --- | --- | --- |
| Referring domains | Search Console Links report, SpyFu | Monthly |
| Target keyword positions | Search Console, SpyFu | Monthly |
| GBP views, calls, direction requests | GBP dashboard | Monthly |
| AI answer citations | Manual prompt checks | Monthly |
| Outreach sent, replies, links won | `outreach-tracker.csv` | Weekly |

## Outreach templates

See `OUTREACH_TEMPLATES.md`.
