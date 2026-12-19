# SEO Audit: driveopsfleet.com (2026-12-09)

## 1. Executive Verdict
**SEO Health Score: 72 / 100.** Business type: B2B SaaS (fleet management for Indian taxi, rental, corporate, goods and tour operators).

The site is technically clean and well structured (server-rendered pages, valid schema, one H1 and canonical per page, a correct sitemap). Its weakness is off-page and content: no blog, no customer proof, no directory presence, and three WebSearch checks (brand, category, use-case) did not surface the domain at all, while Capterra, SoftwareSuggest and Fleetx did.

**Biggest lever:** build content and third-party presence (comparisons, guides, case studies, directory listings).
**Top blockers:**
1. No educational or proof content; brand invisible in category searches.
2. Slashless URLs redirect through `http://` (2 hops) and HSTS is missing.
3. Six duplicate URL pairs rely on canonicals; six product pages have under 110 words.

## 2. Coverage & Data Limitations
| Item | Status |
|---|---|
| Pages crawled | 40 (34 HTML 200s, 6 are 301s of slashless variants) |
| Sitemap URLs | 31, valid, all self-canonical |
| Used | render_page, sitemap_discovery, crawl_site, transport_check, page_checks, curl, WebSearch (3 queries) |
| Unavailable | GSC, GA4, CrUX, PSI, DataForSEO, Playwright screenshots, backlink APIs |
| Not run | Specialist subagents (analysis done inline); drift (no baseline) |

Performance is a structural estimate, not measured. Keyword volumes and rankings are unmeasured.

## 3. Weighted Score Breakdown
| Category | Weight | Score | Points | Takeaway |
|---|---|---|---|---|
| Technical SEO | 22% | 78 | 17.2 | Redirect via http, no HSTS, duplicate URL pairs |
| Content Quality | 23% | 62 | 14.3 | No blog or proof; thin product pages |
| On-Page SEO | 20% | 80 | 16.0 | Good basics; 5 descriptions over/under length |
| Schema | 10% | 70 | 7.0 | Valid graph; add offers, address, sameAs |
| Performance (est.) | 10% | 74 | 7.4 | Unmeasured; 6 images lack dimensions |
| AI Search Readiness | 10% | 58 | 5.8 | Open to crawlers; no footprint, no llms.txt |
| Images | 5% | 80 | 4.0 | Alt text good; filenames contain spaces |
| **Total** | | | **72** | |

## 4. Keyword Opportunities & PAA
Source: WebSearch fallback. Volume, difficulty score and position are **unmeasured (null)**; difficulty is qualitative.

| Keyword | Intent | Est. difficulty | Opportunity | Action | Target |
|---|---|---|---|---|---|
| fleet management software india | Commercial | High | Medium | Optimize | /fleet-management-software-india/ |
| taxi fleet management software india | Commercial | Medium | High | Optimize | /solutions/taxi-cab-fleets/ |
| taxi dispatch software india | Commercial | Medium | High | Optimize | /product/trips-dispatch/ |
| cab operator software | Commercial | Medium | Medium | Optimize | /solutions/taxi-cab-fleets/ |
| self drive car rental software india | Commercial | Medium | High | Optimize | /solutions/self-drive-rentals/ |
| car rental management software | Commercial | Medium | Medium | Optimize | /product/rentals/ |
| travel agency vehicle management software | Commercial | Low | Medium | Optimize | /solutions/travel-tour-operators/ |
| corporate employee transport software | Commercial | Medium | Medium | Optimize | /solutions/corporate-transport/ |
| truck fleet management software india | Commercial | High | Low | Optimize | /solutions/goods-transport/ |
| vehicle document expiry tracking software | Commercial | Low | High | Optimize | /product/compliance/ |
| driver app for taxi fleet | Commercial | Low | Medium | Optimize | /product/driver-app/ |
| fleet fuel log software | Commercial | Low | Medium | Optimize | /product/fuel/ |
| vehicle maintenance management software india | Commercial | Medium | Medium | Optimize | /product/maintenance/ |
| whatsapp review collection for taxi operators | Commercial | Low | High | Optimize | /product/reviews/ |
| fleet management software pricing india | Transactional | Medium | Medium | Optimize | /pricing/ |
| DriveOps | Navigational | Low | High | Optimize | / |
| taxi trip sheet format | Informational | Low | High | **Create** | /blog/taxi-trip-sheet-format/ |
| how to track vehicle document expiry | Informational | Low | High | **Create** | /blog/vehicle-document-expiry-tracking/ |

Question mining (inferred, not live PAA): pricing (answered), trip sheet meaning (not answered), document expiry tracking (answered), Malayalam/Hindi app (answered), self-drive software needs (not answered), WhatsApp reviews vs Google (answered), accept/reject dispatch (answered), DriveOps vs competitors (not answered).

## 5. Competitor Snapshot & Content Gaps
Competitors chosen from vendors in the search results: Fleetx, Zoyride, FleetUp India.

| Dimension | DriveOps | Competitors | Winner |
|---|---|---|---|
| Educational content | None | Fleetx has a large blog | Competitors |
| Third-party listings | Not found | Capterra / SoftwareSuggest listings | Competitors |
| Published pricing | 4 INR tiers | Mostly hidden | DriveOps |
| Vertical landing pages | 5 solution pages | Mixed | Comparable |

Gap priorities: (High) comparison pages, trip sheet guide, compliance checklist, case studies; (Medium) buyer's guide, About/team page.

## 6. AI / Agentic Readiness, Entity Grounding, Off-Site
- Crawlers: robots.txt `User-agent: * / Allow: /`; no AI-bot-specific rules. Content is in raw HTML. `/llms.txt` is 404 (optional). Agentic fraction not measured.
- **Search & Entity Grounding Check (WebSearch Proxy)**, 2026-12-09:

| Query | Type | Site appeared | Sources shown |
|---|---|---|---|
| DriveOps fleet management software India driveopsfleet.com | Brand | No | Fleetx blog, Capterra, SoftwareSuggest |
| fleet management software for taxi operators India pricing | Category | No | Capterra, Slashdot, SourceForge |
| self drive car rental management software India | Use-case | No | Capterra, PROVAB, TeleCRM |

- Entity: wordmark reads "Drive Ops" vs "DriveOps". Off-site profiles found only via schema: Instagram, Facebook (ID URL); not fetched. No LinkedIn, directories or GBP found.

## 7. Top Inline Fixes (full files in `fixes/`)
1. **nginx redirect + HSTS** (`fixes/05-copy-and-offsite.md`):
```nginx
absolute_redirect off;
add_header Strict-Transport-Security "max-age=31536000" always;
```
2. **Offer schema** (`fixes/02-software-schema.jsonld`): adds Free, 999, 2,499, 5,999 INR tiers from the pricing page (confirm still current).
3. **Metadata** (`fixes/04-titles-and-descriptions.csv`): homepage description 193 chars becomes "Dispatch trips, run the Driver App, track vehicles live and manage compliance, fuel and maintenance in one platform for Indian fleets. Free 30-day trial."
4. **Organization schema** (`fixes/01-organization-schema.jsonld`): adds Kochi address, languages.
5. **llms.txt draft** (`fixes/03-robots-or-llms.txt`), optional.

## 8. Category Findings
Full evidence-backed list with severity, effort, surface and verification is in `audit-data.json` (`categories[]`). Summary:

**Technical (78):** Medium: slashless URLs redirect to `http://` first (verified with `curl -IL`); Medium: no HSTS (also no Referrer-Policy/CSP); Medium: six canonical-only duplicate pairs; Low: slashless variants discovered by crawler. Works: TLS 1.3, cert valid to 2027-02-21, www to apex, sitemap clean, real 404s, immutable asset cache.

**Content (62):** High: no blog; High: no proof or team/About; Medium: thin pages (trip-sheets 98, alerts 88, recurring-trips 97, notifications 101, customers 99, contact 69 words); Low: "Drive Ops" spelling.

**On-Page (80):** Medium: descriptions too long (home 193, india page 185, pricing 170, goods 166); Low: too short (trip-sheets 72); Low: generic titles ("Fleet Driver Registry").

**Schema (70):** Medium: no `offers`; Low: sameAs only Instagram and Facebook, no address; Low: identical 5-node graph on all pages and one-level breadcrumb; Info: FAQPage gives no Google rich result for commercial sites.

**Performance (74, estimate):** HTML 129 KB, hero preloaded; 6 of 19 homepage images lack width/height; GTM and GA4 loaded separately.

**AI Search (58):** see section 6.

**Images (80):** 0 missing alt; filenames with spaces (also in og:image).

**Supplementary:** Backlinks, visual/mobile: not collected. SXO: pages fit SaaS intent; comparison and informational page types seen in SERPs are missing.
