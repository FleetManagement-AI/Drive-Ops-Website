# DriveOps customer-feature audit

**Purpose:** Source of truth for **website redesign and marketing copy**. Written for fleet buyers, designers, and copy—not engineers.

**Question this file answers:** What can a fleet customer (and their drivers, rental desk, and passengers) actually do today?

**Companion:** Engineering status labels live in [`DRIVEOPS_PRODUCT_FEATURE_AUDIT.md`](./DRIVEOPS_PRODUCT_FEATURE_AUDIT.md). Prefer this file for claims, IA, and persona pages.

**Audit date:** 2026-12-17  
**Surfaces covered:** Ops web console, Android Driver App, public tracking / trip-sheet links, current marketing site.

---

## 1. Executive snapshot

DriveOps is **India-first fleet operations software**. A fleet business runs trips (or self-drive hires) from one web console, drivers execute work in the **Driver App**, and passengers (or consignees) follow a **secure tracking link**—usually sent on WhatsApp. It is not a consumer ride-hail app and not a hardware GPS tracker SKU.

Customers buy three connected products:

1. **Ops console (web)** — plan trips or rentals, dispatch, see the live map, manage vehicles/drivers, compliance, fuel, maintenance, customers, WhatsApp-led sales and reviews.
2. **Driver App (Android)** — go on duty (live location), accept or decline trips, navigate, complete with odometer, fill trip sheets, log fuel, report vehicle issues, apply for leave.
3. **Public links (no login)** — live trip tracking for the customer; tokenized trip sheets.

```mermaid
flowchart LR
  Owner[Fleet owner]
  Dispatch[Dispatcher]
  Driver[Driver App]
  Passenger[Passenger or consignee]
  Desk[Rental desk]
  Owner --> Console[Web console]
  Dispatch --> Console
  Desk --> Console
  Console --> Driver
  Console --> Passenger
  Driver --> Map[Live fleet map]
```

At signup the operator chooses **business operations**. That choice **changes which modules appear**:

| Operation type | Who it is for | What they mainly get |
|----------------|---------------|----------------------|
| **Taxi** | Cabs, chauffeur, airport, shuttles, travel/tour, corporate staff transport | Trips, dispatch, packages, drivers, customers, reviews, compliance, fuel, maintenance |
| **Goods transport** | Vans, trucks, courier | Goods-oriented trips, dispatch, drivers, customers, cargo-oriented ops, compliance, fuel, maintenance — **no** packages or review product as a first-class nav item |
| **Self-drive rental** | Daily / luxury self-drive | Rentals workspace, availability, customers, compliance, fuel, maintenance — **no** trip/dispatch/driver stack in the capability set |

Travel and corporate are **trip-heavy taxi variants** (recurring schedules, multi-location, roles)—not separate products.

**Honest differentiators (safe to headline):**

- WhatsApp-native operations (assignments, OTP, confirmations with tracking URL, compliance reminders, review requests).
- Live fleet from **Driver App phone GPS** (no hardware telematics required).
- **Human-in-the-loop dispatch** with driver accept/reject—not nearest-vehicle auto-dispatch.
- **Chauffeur trips and self-drive rentals** on one platform (when both operations are enabled).
- English / Malayalam / Hindi on the Driver App.

**Do not claim (aligned with product pages and what ships):**

- Nearest-vehicle / AI auto-dispatch or route optimization  
- Hardware OBD / GPS devices, FASTag, fuel-card or tank sensors  
- SMS  
- GST invoicing, payment gateway checkout for rentals, accounting/P&L suite  
- Google Business review autopilot  
- Predictive maintenance / “renewal intelligence” / always-on OCR  
- POD marketplaces, e-way, consignment TMS depth  
- Consumer ride-hail / Uber competitor  
- Driver earnings, scorecards, in-app SOS, in-app WhatsApp chat  

---

## 2. Personas (website audiences)

Use these as landing-page owners. Features below are **what they care about**, not a dump of every screen.

| Persona | Jobs to be done | Primary features | Suggested site landing |
|---------|-----------------|------------------|------------------------|
| **Taxi / cab operator** | Fill the day’s board, assign cars, know where drivers are | Trips, dispatch, Driver App, live map, customer tracking links | `/solutions/taxi-cab-fleets/` |
| **Travel / tour operator** | Repeat airport/tour runs, packages, customer WhatsApp | Recurring schedules, packages → trip, customers, WhatsApp confirmations | `/solutions/travel-tour-operators/` |
| **Corporate transport** | Staff shuttles, branches, who can see what | Recurring routes, multi-location, users/roles, live map | `/solutions/corporate-transport/` |
| **Self-drive rental desk** | Hold cars, handover/return, record money | Rentals dashboard, bookings, calendar, customers, documents | `/solutions/self-drive-rentals/` |
| **Goods / courier operator** | Pickup–delivery jobs, trucks on map | Goods trips, dispatch, live map, fuel, compliance | `/solutions/goods-transport/` (page exists; **not in main nav today**) |
| **Dispatcher / ops** | Clear unassigned work, reassign, share tracking | Dispatch board, fleet map, notifications, tracking links | Product: trips-dispatch + live-fleet + driver-app |
| **Driver** | Know today’s work, navigate, close the trip, stay legal | Duty, accept/reject, navigation, sheets, fuel, issues, leave | Product: driver-app |
| **Passenger / consignee** | “Where is my vehicle?” without an app | Public tracking link (status + map) | Mention on live-fleet / WhatsApp product pages |
| **Fleet owner** | One system of record, documents, people, plan | Dashboard, compliance, vehicles/drivers, subscription, locations | Home + pricing |

---

## 3. Feature catalog (customer language)

**Website readiness key**

| Label | Meaning for redesign |
|-------|----------------------|
| **Hero** | Safe as a homepage or hero claim |
| **Product page** | Deserve a dedicated product/solution section |
| **Mention** | Supporting copy, FAQ, or feature bullet |
| **Do not claim yet** | Exists weakly, flagged off, placeholder, or internal |

Each row: **what the customer does**, **who**, **where it lives**, **readiness**.

### 3.1 Run the day

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Operations dashboard** | See today’s trips/rentals, fleet health, “needs attention” | Owner, ops | Console | Product page |
| **Notifications** | Read in-app alerts; admins can broadcast to drivers/staff | All / admin | Console | Mention |
| **Command center** | Live ops board (fleet, upcoming trips, driver availability) | Dispatch | Console URL only — **not in sidebar** | Do not claim yet |

### 3.2 Plan trips (taxi, travel, corporate, goods)

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Trip list & filters** | Find trips by status, assignment, search | Dispatch | Console | Hero (as part of ops) |
| **Trip calendar** | See scheduled work on a calendar | Dispatch | Console | Mention |
| **Create trip** | One-way, round-trip, or full-day; stops; passenger **or** goods; pricing (package, per km/hour, custom); assign vehicle/driver | Dispatch | Console | Hero |
| **Recurring schedules** | Daily/weekly/monthly patterns that generate trip instances | Travel, corporate | Console | Product page |
| **Packages / templates** | Save repeat products; generate a trip from a package | Travel / taxi | Console (taxi capability) | Product page — **confirm on demo / plan** (Professional pricing already mentions templates) |
| **Trip lifecycle** | Track status, start/complete/cancel per permission | Dispatch | Console + Driver App | Hero |

### 3.3 Dispatch

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Dispatch board** | Work the unassigned queue; assign or reassign driver and vehicle (map preview, conflict-aware candidates) | Dispatcher | Console | Hero |
| **Driver accept / decline** | Driver accepts or declines with a reason | Driver | Driver App (+ WhatsApp assignment where configured) | Hero |
| **Unassigned reminders** | Stay on top of trips still without a driver | Dispatch | Console + notifications | Mention |

**Caveat:** Dispatch is **operator-led**. Do not say “auto-assigns the nearest vehicle.”

### 3.4 Execute on the road (Driver App)

See also [§4 Driver App pillar](#4-driver-app--website-pillar).

| Feature | What the driver does | Where | Website |
|---------|----------------------|-------|---------|
| **On / off duty** | Toggle duty; while on duty, share live GPS with the control room | Driver App | Hero |
| **Today’s trips** | Today vs upcoming, filters, call customer | Driver App | Hero |
| **Instant assignment** | Map-first accept/decline; push + in-app sound | Driver App | Hero |
| **Start / progress / complete** | Start within the allowed window, odometer in/out, arrived at pickup/drop | Driver App | Hero |
| **Turn-by-turn navigation** | Google in-app guidance pickup → drop | Driver App (mobile; not web) | Hero |
| **Offline trip actions** | Start/end/arrivals (and fuel) queue locally and sync later; accept/decline needs network | Driver App | Product page (be precise) |
| **Trip sheets** | Draft and submit start/end KM and times | Driver App + console | Product page |
| **Fuel log** | Log refill (qty, price, odometer, station) | Driver App + console | Product page |
| **Report vehicle issue** | Category, notes, GPS pin, optional active-trip link | Driver App + console issues | Mention |
| **Leave** | Apply / list / cancel pending leave | Driver App + console attendance | Mention |
| **Languages** | English, Malayalam, Hindi | Driver App | Mention |
| **WhatsApp OTP login / reset** | Sign in or reset password via WhatsApp | Driver App | Mention |

### 3.5 See the fleet

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Live fleet map** | See vehicles/drivers on duty, freshness (live vs stale) | Dispatch | Console — **hidden if Driver App is disabled** for the tenant | Hero |
| **Customer tracking link** | Copy a tokenized link; passenger sees map + trip status, no login | Dispatch / CS → passenger | Public `/track/:token` (often via WhatsApp) | Hero |
| **Public trip sheet** | Open a tokenized sheet on a phone | Driver / gate | Public `/trip-sheet/:token` | Mention |

**Caveat:** Tracking is **phone GPS from the Driver App**, not a fitted tracker.

### 3.6 Vehicles and drivers

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Vehicle registry** | Add/edit vehicles, statuses, bulk CSV import | Fleet admin | Console | Product page |
| **Driver registry** | Add/edit drivers, documents, bulk import | HR / fleet | Console | Product page |
| **Assign vehicle to driver** | Primary vehicle on the driver profile | Fleet admin | Console | Mention |
| **Attendance & duty** | Shifts, attendance calendar, records | HR / ops | Console | Product page |
| **Leave (ops)** | Approve/track driver leave | HR | Console | Mention |
| **License on phone** | Driver uploads license photo and expiry | Driver | Driver App | Mention |

### 3.7 Self-drive rentals

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Rentals dashboard** | Utilization, KPIs, ops tables | Rental manager | Console | Hero (rental solution) |
| **Bookings workspace** | Create/manage reservations, statuses, charges, settle | Front desk | Console | Hero |
| **Rental calendar** | See vehicle occupancy | Desk | Console (route exists; weak nav) | Mention |
| **Handover / return fields** | Capture checkout/return inspection-style fields in the booking flow | Desk | Console | Product page |
| **Record payment** | Log that money was collected | Desk | Console | Product page — **manual recording only** |

**Caveat:** No payment gateway and no automated invoicing. Say “record payments,” not “collect online” or “GST invoices.”

### 3.8 Win work (sales / WhatsApp)

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Sales inbox** | WhatsApp-style threads; enquiry detail; convert toward quote/booking | Sales | Console | Product page |
| **Enquiries list** | Table, filters, follow-ups | Sales manager | Console | Mention |
| **Quotations & bookings** | Build quotes / bookings | Sales | Console routes — **no sidebar items** | Mention — not a “full CRM suite” |
| **Convert to trip or rental** | Turn an enquiry into operational work | Sales | Console | Mention |

### 3.9 Customers and reputation

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Customer records** | List/create customers; history; start a trip from the profile | Sales / dispatch | Console | Product page |
| **WhatsApp campaigns** | Campaigns and contact lists | Marketing | Console | Mention |
| **Reviews** | Send post-trip review requests (WhatsApp); view/reply in ops | CS / owner | Console | Product page |

**Caveat:** Reviews are **ops inbox + WhatsApp request**, not Google Business autopilot.

### 3.10 Stay legal (compliance)

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Compliance dashboard** | Fleet document health, needs attention | Compliance | Console | Product page |
| **Document vault** | Upload/renew RC, insurance, permits, PUC, fitness, DL, etc. | Compliance | Console | Hero (compliance pillar) |
| **Renewals queue** | Work expiring/expired documents | Compliance | Console | Product page |
| **WhatsApp expiry alerts** | Reminders when documents lapse | Owner / driver | WhatsApp | Product page |
| **OCR** | Optional document extraction | Admin | Console | Mention only if you say **optional / off by default** |

**Caveat:** Do not claim “automated extraction and renewal intelligence” as the default product.

### 3.11 Keep vehicles running

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Maintenance jobs** | Schedule, complete, cancel; history and due scans | Workshop / fleet | Console | Product page |
| **Fuel logs (ops)** | KPIs and fill-up entries | Fleet | Console | Product page |
| **Vehicle issues / defects** | Log and close defects (incl. map pin); drivers can report from the app | Ops + driver | Console + Driver App | Mention |

**Caveat:** Not predictive / AI maintenance.

### 3.12 Money (handle carefully)

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Driver payroll** | Pay schemes, periods, advances, incentives, calculate/export | Finance / HR | Console (not behind finance flag) | Mention at most — **do not lead the homepage** |
| **Finance dashboard / transactions / P&L-style pages** | Intended money analytics | Owner | Console — **feature flag off by default** | Do not claim yet |
| **Reports hub** | Operational/financial report cards | Owner | Console — **feature flag off by default** | Do not claim yet (ops visibility on dashboard is enough) |
| **Subscription & trial** | Sign up, trial, upgrade, plan limits on vehicles/users | Owner | Console + Cashfree at signup | Pricing page |

**Caveat:** Website should **not** lead with a finance or BI suite. Dashboard “what needs attention today” is the honest analytics story.

### 3.13 Administration

| Feature | What the customer does | Who | Where | Website |
|---------|------------------------|-----|-------|---------|
| **Company profile** | Logo, timezone, fleet types, enable Driver App | Owner | Console settings | Mention |
| **Operating locations** | Branches/depots; switcher scopes all lists | Owner / multi-branch | Console | Product page (corporate) |
| **Users & roles** | Invite staff; custom permission roles | Owner | Console | Product page (corporate) |
| **WhatsApp tenant connection** | Connect WhatsApp for the organization | Admin | Settings | Mention with communication pillar |
| **Disable Driver App** | Turn off the mobile product for the tenant | Owner | Settings | Mention (drivers see a blocked screen) |

Platform Super Admin (tenants, plans, global WhatsApp logs) is **internal**. Customer-facing copy: “multi-tenant SaaS” is enough.

---

## 4. Driver App — website pillar

Treat the Driver App as a **first-class product**, not a footnote under “mobile.”

**Tagline in app:** “Smart trips. Safer drives.”  
**Languages:** English, Malayalam, Hindi.  
**Main tabs:** Trips · Sheets · Fuel · History · Alerts · Profile.

### Claim on the site

- Go **on duty** and share live location with dispatch.
- See **today’s trips**, accept or decline assignments (push + optional alert sound).
- **In-app Google navigation** from pickup to drop.
- **Start and complete** trips with odometer; arrivals at pickup/destination.
- **Trip sheets** for actual KM and times.
- **Fuel logs** from the road.
- **Report a vehicle problem** with location.
- **Apply for leave**.
- Work **offline** on start/end/arrivals and fuel; those actions sync when the network returns. Accept/decline still needs connectivity.
- **WhatsApp OTP** for login and password reset.

### Do not claim on the site

| Topic | Reality |
|-------|---------|
| **Earnings dashboard** | Screen exists in code; **not in the app’s navigation** |
| **Driver score** | Placeholder (“coming later”) |
| **Vehicle handover** | Placeholder |
| **SOS / emergency product** | Legacy screen not on the main trip flow; generic 112 dial only |
| **In-app WhatsApp chat** | WhatsApp is for OTP (and operator messages outside the app) |
| **Driver payouts / wallet** | No collection or payout execution in the app |
| **iOS** | Ship story is **Android + web**. Do not advertise iOS unless the store listing is live |

Fleet operators also get: per-tenant **Driver App on/off**, assignment pipeline into the phone, odometer/sheet discipline, and the live map that **depends on duty GPS**.

---

## 5. Current website vs product (gaps for redesign)

Live IA (navbar and homepage) is **narrower and more honest** than unused section components still in the repo.

**What is live today (high level)**

- Home, India hub, product hub + product slugs, feature SEO pages, six solution URLs, pricing, FAQ, contact, legal.
- Navbar **Solutions:** Taxi, Travel & Tour, Corporate, Self-Drive — **Goods Transport is missing** even though `/solutions/goods-transport/` exists.
- Authoritative copy in `src/data/product-pages.ts` and `src/data/seo-content.ts` is **operations-first** and includes useful **negative claims**. Prefer that layer.

**Overclaims still sitting in unused UI** (do not revive as-is)

- Payroll, driver earnings/scorecards, “revenue today,” POD & proof of delivery, loading/unloading TMS, “renewal intelligence,” inflated trust stats (e.g. 50K+ vehicles) in unused `businessTypesData` / `ecosystemData` / `ProductShowcase` / `ComplianceSection`.

**Suggested IA for redesign**

```
Home
  → Solutions
      Taxi & cab
      Travel & tour
      Corporate transport
      Self-drive rental
      Goods transport   ← include if you still sell this segment
  → Product pillars
      Dispatch & trips
      Driver App
      Live tracking
      Compliance
      Fleet care (fuel + maintenance)
      Rentals
      WhatsApp (assignments, tracking, reviews)
  → Pricing
  → FAQ / Contact
```

Do **not** build a “all features for everyone” grid. Filter pillars by solution (e.g. rentals page does not lead with dispatch).

---

## 6. Claim matrix (redesign cheat sheet)

| Feature | Safe to headline | Supporting copy | Demo caveat | Do not claim |
|---------|------------------|-----------------|-------------|--------------|
| Trip planning (one-way / round / full-day, stops) | Yes | Yes | — | Route optimization |
| Recurring schedules | Yes (travel/corporate) | Yes | — | Fully automatic “set and forget” with no ops |
| Human dispatch + accept/reject | Yes | WhatsApp assignment | Conflicts shown in product | Auto nearest-vehicle |
| Driver App duty GPS | Yes | Battery-aware tracking is duty-based | Map needs Driver App on | Hardware telematics |
| In-app navigation | Yes | Android | Web drivers use phone | iOS unless shipped |
| Offline start/complete/fuel | — | Yes, with “accept needs network” | Demo online + airplane-mode story | “Works 100% offline” |
| Customer tracking link | Yes | WhatsApp send | Token link, not a customer app | Customer mobile app |
| Trip sheets | Yes | Driver + ops | Connectivity for submit | “Fully automated sheets” as hero |
| Vehicles / drivers + CSV import | Yes | Yes | Plan limits on create | — |
| Attendance / duty / leave | — | Yes | — | Biometric attendance |
| Self-drive rentals | Yes (rental solution) | Hold → handover → return | — | Online payments / invoicing |
| WhatsApp ops | Yes | OTP, confirm, compliance, reviews | Tenant must connect WhatsApp | SMS, in-app chat for drivers |
| Reviews | — | Post-trip WhatsApp + ops reply | — | Google review bot |
| Compliance vault + expiry alerts | Yes | WhatsApp reminders | OCR optional | Auto-renewal / always-on AI OCR |
| Fuel logs | Yes | Driver + ops | Manual entry | Theft, sensors, FASTag, fuel cards |
| Maintenance jobs | Yes | History, due scan | — | Predictive AI |
| Packages | — | Taxi / travel | Confirm plan in demo | Universal for goods/rental |
| Sales inbox / enquiries | — | WhatsApp-led | Quotes/bookings not in main nav | Full CRM / marketing cloud |
| Payroll | — | Optional mention | Depth varies | “Payroll product” |
| Finance / P&L / reports suite | — | — | Flags off by default | BI, profitability engine |
| Command center | — | — | URL-only | Named product |
| Driver earnings / score / handover / SOS | — | — | Unrouted or placeholder | Any of these |
| Multi-location + roles | Yes (corporate) | Yes | — | Unlimited enterprise without plan talk |
| SaaS trial / plans | Pricing page | Vehicle/driver/user limits | Cashfree checkout | Unlimited free forever |

### Copy caveats (reuse verbatim in FAQs)

1. **Live tracking** = phone GPS via the Driver App, not a fitted tracker.  
2. **Dispatch** = your operator assigns; the driver accepts or declines.  
3. **Rental money** = recorded in DriveOps; collection happens outside (cash/UPI/bank).  
4. **Finance/reports** = not the default product story; day-to-day ops visibility is.  
5. **Packages** = available for taxi-style operations; confirm on a demo for the plan.  
6. **Not** a consumer cab app, not SMS, not FASTag, not GST invoicing.

---

## 7. Solution × feature map (what to show on each page)

| Pillar | Taxi | Travel | Corporate | Rental | Goods |
|--------|------|--------|-----------|--------|-------|
| Trips & dispatch | Primary | Primary | Primary | — | Primary (goods copy) |
| Recurring / packages | Secondary | Primary | Recurring primary | — | — |
| Driver App | Primary | Primary | Primary | — | Primary |
| Live map + tracking link | Primary | Primary | Primary | — | Primary |
| Rentals | If dual ops | If dual ops | — | Primary | — |
| Customers | Secondary | Primary | Secondary | Primary | Secondary |
| WhatsApp | Primary | Primary | Secondary | Secondary | Secondary |
| Reviews | Secondary | Secondary | — | — | — |
| Compliance | Secondary | Secondary | Secondary | Primary | Primary |
| Fuel / maintenance | Secondary | Secondary | Secondary | Secondary | Primary |
| Multi-location / roles | Mention | Mention | Primary | Mention | Mention |

“Dual ops” = tenant enabled both taxi and rental.

---

## 8. How to use this file

- **Copy and design:** Stay inside **Hero** and **Product page** rows. Put **Do not claim yet** in a parking lot, not the homepage.  
- **Sales/demo:** Use **Demo caveat** so expectations match the console.  
- **Engineering:** If marketing wants a row promoted (earnings, command center, finance), that is a **product ship** decision—do not paper over it on the site.  
- **Existing site code:** Prefer `src/data/product-pages.ts` over unused sections that overclaim.

---

*Sources: DriveOps-UI menu and business capabilities, Driver App routes and copy, Drive-Ops-Website product/SEO content. Internal Super Admin is omitted except as hosted SaaS.*
