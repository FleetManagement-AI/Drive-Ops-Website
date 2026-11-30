import SolutionPageLayout, { type SolutionPageContent } from "@/components/SolutionPageLayout"

const page: SolutionPageContent = {
  slug: "taxi-cab-fleets",
  eyebrow: "Taxi & Cab Fleets",
  title: "Run every taxi trip.",
  highlight: "Dispatch with clarity.",
  seoH1: "Taxi Management Software",
  description:
    "Taxi management software for cab fleets—create trips, allocate drivers and vehicles with conflict checks, confirm via Driver App or WhatsApp accept/reject, share tracking links, capture trip sheets, and collect WhatsApp reviews.",
  image: "/images/features/Create Trip Dashboard Mockup.webp",
  imageAlt: "DriveOps taxi management software showing trip creation and cab fleet dispatch",
  capabilities: [
    {
      title: "Trip management",
      description: "One-way, round-trip, and full-day trips with pickup, drop, and waypoints.",
      bullets: [
        "Statuses: scheduled, in progress, completed, cancelled, expired",
        "Stops and itinerary support",
        "Trip sheets after completion",
      ],
    },
    {
      title: "Dispatch",
      description: "Human-in-the-loop allocation—not nearest-vehicle auto-dispatch.",
      bullets: [
        "Conflict and candidate availability checks",
        "Driver accept/reject in App + WhatsApp",
        "Unassigned trip reminders",
      ],
    },
    {
      title: "Drivers & vehicles",
      description: "Registry, duty, imports, and Driver App execution.",
      bullets: [
        "Driver and vehicle master data",
        "Multilingual Driver App (en/ml/hi)",
        "Duty, GPS, fuel, and issues",
      ],
    },
    {
      title: "Live tracking & customers",
      description: "Ops map plus secure customer tracking links.",
      bullets: [
        "Live fleet map from driver GPS",
        "Customer confirmation with tracking URL",
        "WhatsApp review inbox (not Google autopilot)",
      ],
    },
  ],
  workflow: [
    "Create trip",
    "Allocate",
    "Accept/Reject",
    "Live track",
    "Trip sheet",
    "Review",
  ],
  faqs: [
    {
      q: "Does DriveOps auto-dispatch the nearest taxi?",
      a: "No. DriveOps supports allocate flows with availability/conflict checks and driver accept/reject. Nearest-vehicle auto-dispatch and route optimization are not productized.",
    },
    {
      q: "What happens if a scheduled trip never starts?",
      a: "Scheduled trips that remain unstarted past the configured grace window can move to Expired so ops can filter and follow up. Drivers cannot start expired trips.",
    },
    {
      q: "How do drivers get assignments?",
      a: "Through the Driver App and WhatsApp assignment templates with Accept/Reject actions where configured.",
    },
    {
      q: "Can customers track their trip?",
      a: "Yes. Customer trip confirmation can include a secure tracking link with live updates from driver GPS.",
    },
    {
      q: "Are reviews collected into Google Business automatically?",
      a: "No. DriveOps can send WhatsApp review requests and ingest replies into an ops inbox. It is not a Google Business review autopilot.",
    },
  ],
  seoTitle: "Taxi Management Software | DriveOps",
  seoDescription:
    "Taxi management software for cab fleets—trip dispatch, Driver App accept/reject, live tracking, trip sheets, and WhatsApp review collection in India.",
  keywords:
    "taxi management software, cab fleet management, taxi dispatch software India, taxi operations platform",
}

export default function TaxiCabFleets() {
  return <SolutionPageLayout page={page} />
}
