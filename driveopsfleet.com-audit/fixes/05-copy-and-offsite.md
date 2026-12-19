# Copy, server and off-site fixes

## 1. Fix slashless-URL redirect (nginx) - Hosting/DNS
Slashless URLs redirect to `http://` first (2 hops). Example: `/contact` -> `http://driveopsfleet.com/contact/` -> `https://driveopsfleet.com/contact/`.
Behind a proxy/TLS terminator, use relative redirects:
```nginx
absolute_redirect off;
port_in_redirect off;
```
Verify: `curl -sIL https://driveopsfleet.com/contact | grep -iE "^(HTTP|location)"` shows ONE 301 that stays on https.

## 2. HSTS and light security headers (nginx, HTTPS server block)
```nginx
add_header Strict-Transport-Security "max-age=31536000" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "geolocation=(), camera=(), microphone=()" always;
```
Start with max-age=86400 if unsure. Add includeSubDomains only once every subdomain serves HTTPS.

## 3. Duplicate URL pairs: replace canonical-only with 301s
All return 200 and rely on canonicals:
- /product/drivers/ -> /features/driver-management/
- /product/vehicles/ -> /features/vehicle-management/
- /features/fleet-compliance/ -> /product/compliance/
- /features/taxi-dispatch/ -> /product/trips-dispatch/
- /features/whatsapp-review-management/ -> /product/reviews/
- /solutions/fleet-management/ -> /fleet-management-software-india/
Pick one URL per topic, 301 the other, update internal links.

## 4. Homepage hero answer block (draft; all facts from existing site copy)
"DriveOps is fleet management software for Indian taxi, corporate-transport, goods-transport, tour-operator and self-drive rental fleets. It connects trip dispatch, a Driver App (English, Malayalam, Hindi), live tracking, compliance reminders, fuel logs, maintenance and WhatsApp customer reviews in one platform."

## 5. Off-site profiles (Off-Site Accounts)
Use one spelling: **DriveOps** (header/footer wordmark reads "Drive Ops").
- Facebook (profile.php?id=61593885576574): claim a vanity URL, add website https://driveopsfleet.com/, reuse the answer block as bio.
- Instagram @driveopsfleet: link in bio to the site, same one-line description.
- Create a LinkedIn company page; add to `sameAs` once live (TO CONFIRM: URL).
- List on Capterra India, SoftwareSuggest and similar directories with identical name, URL, description (they dominate fleet-software SERPs in this audit's searches). TO CONFIRM: profile URLs.
- Google Business Profile for the Kochi office only if it receives visitors (TO CONFIRM).
