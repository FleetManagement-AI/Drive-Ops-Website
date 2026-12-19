import type { Faq } from "@/components/FAQList"

export type FaqCategoryId =
  | "general"
  | "fleet-trips"
  | "driver-app"
  | "whatsapp"
  | "rentals"
  | "maintenance-compliance"
  | "pricing-account"

export type CategorizedFaqItem = {
  id: string
  q: string
  a: string
  bullets?: string[]
  iconKey:
    | "layers"
    | "car"
    | "map-pin"
    | "smartphone"
    | "route"
    | "whatsapp"
    | "rocket"
    | "upload"
    | "badge-check"
    | "credit-card"
    | "headphones"
    | "calendar"
    | "wrench"
    | "shield"
    | "globe"
    | "wifi-off"
    | "inbox"
    | "megaphone"
    | "star"
    | "key"
    | "wallet"
    | "bell"
    | "alert"
}

export type FaqCategory = {
  id: FaqCategoryId
  label: string
  items: CategorizedFaqItem[]
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        id: "q1",
        q: "What is DriveOps?",
        a: "DriveOps is a fleet operations management platform designed for taxi operators, travel businesses, corporate transport providers, goods transport operators and vehicle rental businesses. It helps manage vehicles, drivers, trips, bookings, customer communication and daily operations from one platform.",
        iconKey: "layers",
      },
      {
        id: "q2",
        q: "Who can use DriveOps?",
        a: "DriveOps is built for taxi and cab operators, travel and tour companies, corporate transportation providers, goods transport businesses and self-drive rental operators.",
        iconKey: "car",
      },
      {
        id: "q3",
        q: "Is DriveOps suitable for small and large fleets?",
        a: "DriveOps is designed to support different fleet sizes and operational requirements. You can manage your vehicles, drivers and trips from a centralized platform. Available functionality depends on your selected plan.",
        iconKey: "badge-check",
      },
      {
        id: "q4",
        q: "Can I manage multiple branches or locations?",
        a: "DriveOps supports multiple locations, helping businesses organize their fleet operations across different operating locations.",
        iconKey: "map-pin",
      },
      {
        id: "q5",
        q: "Is DriveOps a cloud-based platform?",
        a: "Yes. DriveOps is a web-based platform that allows authorized users to access their fleet operations through a supported web browser.",
        iconKey: "globe",
      },
    ],
  },
  {
    id: "fleet-trips",
    label: "Fleet & Trips",
    items: [
      {
        id: "q6",
        q: "Can I manage all my vehicles in one place?",
        a: "Yes. You can maintain vehicle records, manage vehicle information and monitor operational status from the fleet management console.",
        iconKey: "car",
      },
      {
        id: "q7",
        q: "Can I assign trips to drivers and vehicles?",
        a: "Yes. Operators can create trips, assign drivers and vehicles, and manage trip progress through the platform.",
        iconKey: "route",
      },
      {
        id: "q8",
        q: "Can I manage recurring trips?",
        a: "DriveOps supports recurring trip scheduling for businesses that regularly operate scheduled journeys.",
        iconKey: "calendar",
      },
      {
        id: "q9",
        q: "Can I track my vehicles in real time?",
        a: "DriveOps uses GPS location updates from the Driver App to display vehicle locations on the fleet map. It does not require dedicated hardware GPS trackers.",
        iconKey: "map-pin",
      },
      {
        id: "q10",
        q: "Can customers track their trips?",
        a: "Yes. You can share public trip-tracking links so customers can follow their journey without installing the DriveOps app.",
        iconKey: "globe",
      },
    ],
  },
  {
    id: "driver-app",
    label: "Driver App",
    items: [
      {
        id: "q11",
        q: "Does DriveOps have a mobile app for drivers?",
        a: "Yes. DriveOps provides an Android Driver App that connects drivers with trip assignments and daily operational activities.",
        iconKey: "smartphone",
      },
      {
        id: "q12",
        q: "What can drivers do using the app?",
        a: "Drivers can manage their daily trips and updates directly from the Android Driver App:",
        bullets: [
          "View and accept or reject trip assignments.",
          "Update duty status.",
          "Start and complete trips.",
          "Navigate to destinations.",
          "Submit trip sheets.",
          "Record fuel logs.",
          "Report vehicle issues.",
          "Manage leave requests.",
        ],
        iconKey: "layers",
      },
      {
        id: "q13",
        q: "Does the Driver App support multiple languages?",
        a: "Yes. The Driver App supports English, Malayalam and Hindi.",
        iconKey: "globe",
      },
      {
        id: "q14",
        q: "Can drivers use the app when internet connectivity is unavailable?",
        a: "Selected trip actions, including trip start, completion, arrivals and fuel logging, support offline queuing and synchronization when connectivity returns.",
        iconKey: "wifi-off",
      },
    ],
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    items: [
      {
        id: "q15",
        q: "Can I connect my existing WhatsApp Business account?",
        a: "Yes. DriveOps supports connecting your own WhatsApp Business account through the supported WhatsApp Business integration. You do not need to purchase a separate DriveOps phone number.",
        iconKey: "whatsapp",
      },
      {
        id: "q16",
        q: "Can I manage customer messages from DriveOps?",
        a: "Yes. The WhatsApp inbox allows you to manage customer conversations and enquiries from a centralized interface.",
        iconKey: "inbox",
      },
      {
        id: "q17",
        q: "Can I convert WhatsApp enquiries into bookings?",
        a: "Yes. You can manage enquiries, follow up with customers and convert them into bookings using the available enquiry and booking workflows.",
        iconKey: "route",
      },
      {
        id: "q18",
        q: "Can I send automatic trip updates through WhatsApp?",
        a: "DriveOps supports WhatsApp-based trip-related notifications, including driver assignment notifications and customer trip updates, subject to the configured integration and approved message templates.",
        iconKey: "bell",
      },
      {
        id: "q19",
        q: "Can I send promotional WhatsApp campaigns?",
        a: "Yes. You can use the available WhatsApp campaign functionality to send promotional messages and offers to customers, subject to WhatsApp policies, approved templates and customer consent requirements.",
        iconKey: "megaphone",
      },
      {
        id: "q20",
        q: "Can I collect customer reviews through WhatsApp?",
        a: "Yes. DriveOps supports sending post-trip review requests through WhatsApp to collect customer feedback.",
        iconKey: "star",
      },
    ],
  },
  {
    id: "rentals",
    label: "Rentals",
    items: [
      {
        id: "q21",
        q: "Does DriveOps support self-drive rentals?",
        a: "Yes. DriveOps supports self-drive rental operations, including booking management, vehicle availability and rental records.",
        iconKey: "car",
      },
      {
        id: "q22",
        q: "Can I manage chauffeur-driven and self-drive rentals?",
        a: "DriveOps supports chauffeur-driven trip operations as well as self-drive rental workflows. The available modules depend on your business configuration.",
        iconKey: "layers",
      },
      {
        id: "q23",
        q: "Can I manage vehicle availability and rental bookings?",
        a: "Yes. You can manage rental bookings, view vehicle availability and organize rental schedules.",
        iconKey: "calendar",
      },
      {
        id: "q24",
        q: "Can I record rental charges and settlements?",
        a: "Yes. DriveOps provides rental charge and settlement management, including manual payment recording.",
        iconKey: "wallet",
      },
      {
        id: "q25",
        q: "Can I manage vehicle handovers and returns?",
        a: "DriveOps supports rental handover and return management through its rental workflows.",
        iconKey: "key",
      },
    ],
  },
  {
    id: "maintenance-compliance",
    label: "Maintenance & Compliance",
    items: [
      {
        id: "q26",
        q: "Can I track vehicle maintenance schedules?",
        a: "Yes. You can manage maintenance jobs and monitor service-related activities for your vehicles.",
        iconKey: "wrench",
      },
      {
        id: "q27",
        q: "Can I manage vehicle documents and expiry dates?",
        a: "Yes. DriveOps provides document management and renewal tracking to help monitor important vehicle and driver documents.",
        iconKey: "shield",
      },
      {
        id: "q28",
        q: "Will I receive alerts for expiring documents?",
        a: "DriveOps supports renewal notifications and expiry-related alerts through its available notification workflows.",
        iconKey: "bell",
      },
      {
        id: "q29",
        q: "Can drivers report vehicle problems?",
        a: "Yes. Drivers can report vehicle issues through the Driver App, allowing operations teams to review and manage reported problems.",
        iconKey: "alert",
      },
    ],
  },
  {
    id: "pricing-account",
    label: "Pricing & Account",
    items: [
      {
        id: "q30",
        q: "Is there a free trial?",
        a: "DriveOps offers a free trial so businesses can explore the platform before choosing a suitable subscription plan. Check the current pricing page for trial availability and conditions.",
        iconKey: "badge-check",
      },
      {
        id: "q31",
        q: "Do I need special hardware to use DriveOps?",
        a: "No dedicated GPS tracking hardware is required for Driver App-based location updates. Drivers use their Android phones with the Driver App and location permissions enabled.",
        iconKey: "smartphone",
      },
      {
        id: "q32",
        q: "Can I import my existing vehicle and driver records?",
        a: "DriveOps supports CSV import for relevant records. Contact the team to understand supported import formats and migration requirements.",
        iconKey: "upload",
      },
      {
        id: "q33",
        q: "Can I upgrade my subscription later?",
        a: "You can explore available subscription plans and contact the DriveOps team for assistance with plan changes.",
        iconKey: "credit-card",
      },
      {
        id: "q34",
        q: "How can I get support or a product demonstration?",
        a: "You can contact the DriveOps team through the website or book a product demonstration to understand how the platform fits your business.",
        iconKey: "headphones",
      },
    ],
  },
]

export const priorityHomepageFaqs: Faq[] = FAQ_CATEGORIES[0].items.map((item) => ({
  q: item.q,
  a: item.a,
}))
