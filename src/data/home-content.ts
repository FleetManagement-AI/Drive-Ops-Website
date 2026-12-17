export const screenshots = {
  dashboard: "/images/hero/DriveOps Live Fleet Management Dashboard.webp",
  driverApp: "/images/features/Modern Driver Fleet App Interface.webp",
  dispatch: "/images/features/Dispatch Command Center Mockup.webp",
  trips: "/images/features/Create Trip Dashboard Mockup.webp",
  tracking: "/images/features/Live Fleet Tracking Dashboard.webp",
  whatsapp: "/images/hero/WhatsApp Trip Assignment to Mobile App.webp",
}

export type CapabilityKind =
  | "vehicles"
  | "drivers"
  | "compliance"
  | "fuel"
  | "maintenance"
  | "rentals"
  | "analytics"

export const capabilities: {
  title: string
  text: string
  href: string
  kind: CapabilityKind
}[] = [
  {
    title: "Vehicle Management",
    text: "Register vehicles, track documents, and see which units are ready.",
    href: "/product/vehicles/",
    kind: "vehicles",
  },
  {
    title: "Driver Management",
    text: "Maintain driver records, duty status, and assignment eligibility.",
    href: "/product/drivers/",
    kind: "drivers",
  },
  {
    title: "Compliance & Documents",
    text: "Store licences, RC, insurance, and permits with expiry reminders.",
    href: "/product/compliance/",
    kind: "compliance",
  },
  {
    title: "Fuel Management",
    text: "Record quantity, price, odometer, and receipts per vehicle.",
    href: "/product/fuel/",
    kind: "fuel",
  },
  {
    title: "Maintenance & Service",
    text: "Open jobs, track service work, and keep vehicles trip-ready.",
    href: "/product/maintenance/",
    kind: "maintenance",
  },
  {
    title: "Rentals & Bookings",
    text: "Run self-drive availability, reservations, handover, and return.",
    href: "/product/rentals/",
    kind: "rentals",
  },
  {
    title: "Reports & Analytics",
    text: "Operational summaries for trips, fuel logs, and maintenance.",
    href: "/product/analytics/",
    kind: "analytics",
  },
]

export type IndustryVehicleKind = "taxi" | "bus" | "van" | "sedan" | "truck"

export const industries: {
  title: string
  text: string
  href: string
  vehicle: IndustryVehicleKind
}[] = [
  {
    title: "Taxi & Cab Fleets",
    text: "Dispatch airport, city, and outstation trips with driver accept or reject.",
    href: "/solutions/taxi-cab-fleets/",
    vehicle: "taxi",
  },
  {
    title: "Travel & Tour Operators",
    text: "Plan multi-stop tours, assign coaches, and share live tracking links.",
    href: "/solutions/travel-tour-operators/",
    vehicle: "bus",
  },
  {
    title: "Corporate Transport",
    text: "Schedule employee and shuttle trips with live on-duty fleet visibility.",
    href: "/solutions/corporate-transport/",
    vehicle: "van",
  },
  {
    title: "Self-Drive Rentals",
    text: "Hold, confirm, hand over, inspect, and settle rental vehicles.",
    href: "/solutions/self-drive-rentals/",
    vehicle: "sedan",
  },
  {
    title: "Goods Transport",
    text: "Assign vans and trucks, track trip progress, and update customers.",
    href: "/solutions/goods-transport/",
    vehicle: "truck",
  },
]

export const whyPoints = [
  {
    title: "Centralized operations",
    text: "Trips, vehicles, drivers, rentals, fuel, and documents sit in one operations console.",
  },
  {
    title: "Connected driver workflows",
    text: "Assignments reach the Driver App and WhatsApp with accept, reject, and duty status.",
  },
  {
    title: "Better trip visibility",
    text: "Dispatch, trip detail, and the live map show where an assigned trip stands.",
  },
  {
    title: "Customer communication",
    text: "Send confirmations with a tracking link and collect review replies in the ops inbox.",
  },
  {
    title: "Document management",
    text: "Keep driver and vehicle documents on file with expiry follow-up.",
  },
  {
    title: "Operational reporting",
    text: "Use dashboard summaries for trips, fuel, and maintenance work that needs attention.",
  },
]

export const howSteps: {
  step: "1" | "2" | "3"
  title: string
  text: string
}[] = [
  {
    step: "1",
    title: "Set Up Your Fleet",
    text: "Add your business details, vehicles, and drivers.",
  },
  {
    step: "2",
    title: "Plan & Assign",
    text: "Create trips or rentals and assign drivers and vehicles.",
  },
  {
    step: "3",
    title: "Operate & Track",
    text: "Drivers complete work on the app and customers track in real time.",
  },
]
