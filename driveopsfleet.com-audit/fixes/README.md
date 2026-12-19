# Fix Kit - driveopsfleet.com (audit 2026-12-09)

| File | Deploy to | Notes |
|---|---|---|
| 01-organization-schema.jsonld | Homepage JSON-LD, replace Organization node | Adds address (Kochi, Kerala) and languages from site copy |
| 02-software-schema.jsonld | Homepage JSON-LD, replace SoftwareApplication node | Adds `offers` from the live pricing block |
| 03-robots-or-llms.txt | robots.txt unchanged; optional /llms.txt | |
| 04-titles-and-descriptions.csv | React Helmet metadata per page | 5 pages with length issues |
| 05-copy-and-offsite.md | nginx config, redirects, copy, profiles | |

## Verify
- Rich Results Test / validator.schema.org on the homepage
- `curl -sIL https://driveopsfleet.com/contact` shows a single https redirect
- `curl -sI https://driveopsfleet.com/ | grep -i strict-transport`

## TO CONFIRM (not invented, not in live files)
- Plan prices still current (taken from page text on 2026-12-09)
- LinkedIn company page URL (none found)
- Third-party directory profile URLs (none found)
- Whether support is truly 24/7 and the Kochi office accepts visitors (contact page claims both)
- Founding year, customer counts, ratings: absent from site; add only with proof
- Proposed descriptions for goods-transport and trip-sheets: confirm against page features
