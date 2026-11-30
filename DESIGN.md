# DriveOps marketing redesign

## Approved reference and scope

The supplied DriveOps Fleet Management Landing Page image governs composition. Full-width blue/white marketing homepage and consistent shared navigation/footer on all existing routes. No enclosing page frame. Existing product/solution/contact/legal page content, URLs, forms, SEO, signup destinations and production deployment remain intact.

## Design system ownership

Canonical runtime stylesheet: src/components/marketing/marketing.css. Homepage: ReferenceHomepage.tsx. Hybrid preview: marketing/ProductPreview.tsx. Shared Navbar.tsx and Footer.tsx own the global shell. PricingSection.tsx serves both homepage (compact) and pricing page; PricingTeaserSection delegates to it. Previous reference-homepage.css is no longer imported.

Palette: blue #2563EB, deep blue #1D4ED8, navy #102A56, light blue #EFF6FF, pale blue #F5F9FF, white #FFFFFF, ink #14213D, secondary #64748B, border #E2E8F0. No purple/pink decorative gradients. Plus Jakarta Sans headings 600/700 and Inter body 400/500/600/700 use two local Latin variable WOFF2 files, font-display swap, system fallbacks, and their OFL licenses. Only the heading font is preloaded. No Google Fonts runtime request.

Inner grid max 1280px, 40px desktop/32px tablet/20px mobile minimum gutters. Header fixed 72px desktop / 68px mobile; homepage offsets explicitly match. Existing inner routes retain their established header padding. Card radius 14–20px. Breakpoints adapt navigation at 900px and stack content at 600px.

## Composition and verified content

Navigation; hybrid split hero; five-item capability strip; six feature cards; four-step workflow; navy-blue Driver App band; three benefits cards; three paid plans plus Free-plan link; vehicle CTA; navy footer. No fabricated testimonials, user/customer counts, ratings or integrations.

Capabilities checked against maintained product-pages.ts and priority-content.ts, plus the adjacent product/server code. Trip creation/assignment, vehicle and driver records, recurring schedules, Driver App GPS and supported WhatsApp/push/email/in-app notification events are supported. Analyze means day-to-day operational summaries, not advanced BI, vehicle P&L, financial analytics or autonomous dispatch.

Hero caption is always visible: “Illustrative fleet data — not live customer activity.” Demo vehicle/trip identifiers and sample routes are fictional. All labels, metrics, trip rows, phone screens and notification text are HTML. Map streets/routes are SVG with HTML labels/markers; no external map provider/API. Existing image inventory consisted of marketing mockups, so none is relabelled as an authentic product screenshot.

## Pricing contract

Single source: src/lib/pricing/plans.ts, consumed through use-pricing-plans.ts. Public API verified during implementation: Free ₹0, Basic ₹999, Professional ₹2,499, Enterprise ₹5,999, monthly. Approved fallback values/IDs/trial terms remain unchanged. The adjacent server has a newer launch catalog that is not yet represented by the production API, so it is not substituted into marketing prices.

Only verified limits and supplied trial terms are listed; no inferred tier-specific entitlements. Finite API limits remain finite, including Enterprise 1000 vehicles/drivers. Explicit null means unlimited. Preserve existing signup URL without invented query parameters. Quote/non-self-serve flags lead to sales when actually returned.

In-memory success cache expires five minutes after request completion. No persistent browser storage. Shared subscriptions and in-flight deduplication keep both pricing surfaces consistent. On expiry remove stale plans from display and reserve card geometry; refresh on mount, visibility or explicit refresh, with no polling. Failures/malformed payloads use only approved fallback, visibly labelled, never marked fresh. Retry on next consumer mount or explicit retry. New responses replace snapshots atomically; superseded/disposed requests cannot overwrite new data. Request timeout 8 seconds. Validate identity, duplicate IDs, price, cycle, numeric/null limits, trial and boolean flags.

## Accessibility and motion

Semantic disclosure buttons/links, aria-expanded/controls, hidden closed panels, natural Tab/Shift+Tab order, Enter/Space activation, Escape restoration, outside-focus dismissal without focus theft, mobile expandable groups. No menu roles or focus trap. Visible focus on all controls.

Short 10px entrances, 4px floating notification and small card hover lift. No whole-section/text/action opacity hiding. Reduced-motion CSS disables animation, transitions, hover movement and smooth scrolling. Static export remains fully readable.

## Asset manifest

Generated with built-in image_gen, inspected before integration, optimised to WebP under public/images/redesign/. See asset-manifest.json for complete prompts and variants. hero-fleet-support.webp is supporting scenery, driver-device-frame.webp supplies only the device frame, fleet-vehicles.webp is the transparent CTA illustration. Responsive 800/300/400px variants are provided. Hero phone prioritised; lower phones/vehicles lazy-loaded. Dimensions and aspect ratios reserve media geometry.

## Validation evidence

Before/after screenshots and breakpoint captures: /tmp/driveops-final-evidence/. Automated pricing tests cover schema errors, expiry, deduplication, fallback, retry, superseded responses and cross-page consistency. Existing SEO/static export checks cover all public routes and aliases. Existing marketing browser checks are updated for disclosure navigation and the new homepage, and verify reduced motion. Two existing finance-component type errors were corrected without advertising those features on the homepage. Repository-wide lint has unrelated pre-existing issues; changed redesign files are checked separately.
