# Action Plan: driveopsfleet.com (2026-12-09)

## Quick Wins (Days 1-7)
| # | Task | Priority | Surface | Effort | Unblocks / Depends on | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | Add `absolute_redirect off;` so slashless URLs redirect once, on https | High | Hosting/DNS | Low | Depends on nginx access | `curl -sIL https://driveopsfleet.com/contact` shows one 301, no `http://` | Crawl shows 0 multi-hop redirects |
| 2 | Add HSTS (start max-age=86400, then 1 year) and Referrer-Policy | High | Hosting/DNS | Low | After #1 | `curl -sI` shows strict-transport-security | transport_check hsts-missing cleared |
| 3 | Apply metadata CSV (5 pages) | Medium | Codebase/CMS | Low | None | desc_len 110-160 on re-crawl | SERP snippet no longer truncated |
| 4 | Add Offer nodes and updated Organization schema | Medium | Codebase/CMS | Low | Confirm prices current | Rich Results Test / schema validator | Valid offers in test output |
| 5 | Add width/height to 6 homepage images | Medium | Codebase/CMS | Low | None | page_checks missing_dimensions = 0 | CLS in PSI |
| 6 | Create LinkedIn page; claim Facebook vanity URL; list on Capterra India and SoftwareSuggest | High | Off-Site Accounts | Low | Feeds sameAs update | Profiles link to site with identical name | Brand query shows profiles |
| 7 | Connect Google Search Console and submit sitemap | High | Off-Site Accounts | Low | Enables all measurement | Sitemap shows 31 discovered | Indexed page count |

## Strategic Investments (Weeks 2-8)
| # | Task | Priority | Surface | Effort | Unblocks / Depends on | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 8 | 301 the six duplicate URL pairs; update internal links | Medium | Codebase/CMS | Medium | None | Twins return 301; one URL per topic | No cross-canonical pages in crawl |
| 9 | Expand six thin pages (trip-sheets, alerts, recurring-trips, notifications, customers, contact) to 300+ words | Medium | Codebase/CMS | Medium | Product input | word_count >= 300 | Impressions on those URLs |
| 10 | Publish About/team page and 2-3 customer case studies (real, permissioned) | High | Codebase/CMS | Medium | Customer consent | Pages live, linked in footer | Branded search CTR |
| 11 | Publish "taxi trip sheet format" and "vehicle document compliance checklist" guides | High | Codebase/CMS | Medium | None | Indexed within 30 days | Impressions for informational queries |
| 12 | Comparison pages vs named competitors (Zoyride, FleetUp, others) with sourced facts | High | Codebase/CMS | High | Verified competitor facts | Page ranks for "X alternative" | Clicks on comparison URLs |
| 13 | Page-specific schema and multi-level breadcrumbs; unify GA4 into GTM; rename image files without spaces | Low | Codebase/CMS | Medium | None | Breadcrumb depth matches URL | Cleaner validator output |
| 14 | Publish optional `/llms.txt` | Low | Codebase/CMS | Low | None | `/llms.txt` returns 200 | n/a (not a Google signal) |
| 15 | Run PageSpeed Insights / connect CrUX to replace estimated Performance score | Medium | Codebase/CMS | Low | None | LCP <2.5s, INP <200ms, CLS <0.1 mobile | Field CWV pass |

## 30-Day Recheck Protocol (target: 2027-01-08)
Re-run these assistant-style searches and record whether driveopsfleet.com appears or is cited:
1. DriveOps fleet management software India
2. fleet management software for taxi operators India pricing
3. self drive car rental management software India
4. taxi dispatch software India
5. vehicle document expiry tracking software
6. Zoyride alternatives India

Also re-check: Rich Results Test on homepage; `curl` redirect and HSTS checks; Search Console indexation and impressions; re-run `crawl_site.py` and compare.

**Success thresholds:** one-hop https redirects, HSTS present, 0 descriptions >160 chars, valid Offer schema, domain appears for the brand query, at least 3 matching third-party profiles, GSC showing 30+ indexed pages. Falsification: if the domain is still absent for the brand query after listings are indexed, investigate indexation (GSC URL Inspection) before adding more content.
