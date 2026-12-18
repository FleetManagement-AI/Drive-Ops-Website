import { Link } from "react-router-dom"
import {
  ArrowRight,
  CalendarCheck2,
  Car,
  FileCheck2,
  KeyRound,
  MapPin,
  Smartphone,
  Star,
  UserCheck,
  Users,
  Wallet,
  Wrench,
} from "lucide-react"
import type { IconType } from "react-icons"
import { FaWhatsapp } from "react-icons/fa"
import type { LucideIcon } from "lucide-react"

type CapabilityItem = {
  title: string
  description: string
  icon: LucideIcon | IconType
  iconWrapClass: string
  iconClass: string
}

const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    title: "Trip Management",
    description:
      "Plan trips, schedules, recurring journeys and assign drivers and vehicles.",
    icon: CalendarCheck2,
    iconWrapClass: "bg-[#EFF6FF] border border-blue-200/70",
    iconClass: "text-[#2563EB]",
  },
  {
    title: "Live Fleet Tracking",
    description: "Monitor vehicle locations through the Driver App.",
    icon: MapPin,
    iconWrapClass: "bg-emerald-50 border border-emerald-200/70",
    iconClass: "text-emerald-600",
  },
  {
    title: "Driver App",
    description: "Manage duty, trips and on-road activities.",
    icon: Smartphone,
    iconWrapClass: "bg-violet-50 border border-violet-200/70",
    iconClass: "text-violet-600",
  },
  {
    title: "WhatsApp Integration",
    description: "Send trip alerts, driver notifications and customer updates.",
    icon: FaWhatsapp,
    iconWrapClass: "bg-emerald-50 border border-emerald-200/70",
    iconClass: "text-emerald-600",
  },
  {
    title: "Vehicle Management",
    description: "Manage vehicles, documents and availability.",
    icon: Car,
    iconWrapClass: "bg-[#EFF6FF] border border-blue-200/70",
    iconClass: "text-[#1D4ED8]",
  },
  {
    title: "Compliance",
    description: "Track documents, expiry dates and renewal alerts.",
    icon: FileCheck2,
    iconWrapClass: "bg-orange-50 border border-orange-200/70",
    iconClass: "text-orange-600",
  },
  {
    title: "Maintenance & Fuel",
    description: "Manage service jobs, fuel logs and vehicle issues.",
    icon: Wrench,
    iconWrapClass: "bg-orange-50 border border-orange-200/70",
    iconClass: "text-orange-600",
  },
  {
    title: "Rental Management",
    description:
      "Manage bookings, availability and returns for self-drive and chauffeur rentals.",
    icon: KeyRound,
    iconWrapClass: "bg-violet-50 border border-violet-200/70",
    iconClass: "text-violet-600",
  },
  {
    title: "Attendance & Duty",
    description:
      "Track driver attendance, duty status and shift availability.",
    icon: UserCheck,
    iconWrapClass: "bg-[#E0F7FF] border border-cyan-200/70",
    iconClass: "text-cyan-600",
  },
  {
    title: "Financials",
    description:
      "Record trip charges, expenses, fuel costs and rental payments.",
    icon: Wallet,
    iconWrapClass: "bg-emerald-50 border border-emerald-200/70",
    iconClass: "text-emerald-600",
  },
  {
    title: "Reviews",
    description:
      "Collect passenger feedback and manage customer reviews in one inbox.",
    icon: Star,
    iconWrapClass: "bg-orange-50 border border-orange-200/70",
    iconClass: "text-orange-600",
  },
  {
    title: "CRM",
    description:
      "Manage customer profiles, trip history and recurring contacts.",
    icon: Users,
    iconWrapClass: "bg-[#EFF6FF] border border-blue-200/70",
    iconClass: "text-[#2563EB]",
  },
]

type BusinessCardItem = {
  id: string
  title: string
  description: string
  cta: string
  href: string
  image: string
  imageAlt: string
  tintClass: string
}

const BUSINESS_TYPES: BusinessCardItem[] = [
  {
    id: "taxi",
    title: "Taxi & Cab Operators",
    description:
      "Manage daily trips, driver assignments, vehicles, dispatch and customer tracking.",
    cta: "Explore Taxi Solutions",
    href: "/solutions/taxi-cab-fleets/",
    image: "/images/businesses/taxi-cab-operations.webp",
    imageAlt:
      "Clean passenger sedan for taxi and cab fleet operations",
    tintClass: "bg-[#EFF6FF]",
  },
  {
    id: "travel",
    title: "Travel & Tour Operators",
    description:
      "Manage airport transfers, sightseeing trips, tour packages and recurring journeys.",
    cta: "Explore Travel Solutions",
    href: "/solutions/travel-tour-operators/",
    image: "/images/businesses/travel-tour-operations.webp",
    imageAlt:
      "Clean passenger tourist van for travel and tour operations",
    tintClass: "bg-[#E0F7FF]",
  },
  {
    id: "corporate",
    title: "Corporate Transport",
    description:
      "Coordinate employee transportation, recurring schedules, drivers and multi-location operations.",
    cta: "Explore Corporate Solutions",
    href: "/solutions/corporate-transport/",
    image: "/images/businesses/corporate-transport.webp",
    imageAlt:
      "Clean executive shuttle for corporate employee transportation",
    tintClass: "bg-[#EEF2FF]",
  },
  {
    id: "rental",
    title: "Self-Drive Rentals",
    description:
      "Manage rental bookings, vehicle availability, customer records, handovers and returns.",
    cta: "Explore Rental Solutions",
    href: "/solutions/self-drive-rentals/",
    image: "/images/businesses/self-drive-rentals.webp",
    imageAlt:
      "Clean SUV for self-drive vehicle rental operations",
    tintClass: "bg-[#F5F3FF]",
  },
]

export default function PlatformOverviewSection() {
  return (
    <section
      id="platform-overview"
      className="relative overflow-x-clip border-b border-slate-200/70"
      style={{
        background:
          "linear-gradient(180deg, #E8F4FF 0%, #EFF6FF 28%, #E0F7FF 52%, #F8FAFC 76%, #FFFFFF 100%)",
      }}
      aria-label="DriveOps core capabilities and fleet solutions"
    >
      {/* Subtle top radial highlight for seamless hero continuity */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(224,247,255,0.85)_0%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-4 sm:px-6 lg:px-8">
        {/* 1. SECTION INTRODUCTION + 2. CORE CAPABILITIES 3x3 GRID */}
        <div className="pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/25 bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB] shadow-xs sm:text-[12px]">
              WHY DRIVEOPS
            </span>

            <h2 className="font-manrope mt-4 text-[clamp(1.75rem,3.1vw+0.6rem,3.125rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#102A56]">
              Everything your fleet needs.
              <span className="mt-1 block text-[#2563EB]">
                One platform. Complete control.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[clamp(0.95rem,0.5vw+0.85rem,1.125rem)] font-normal leading-[1.6] text-[#475569]">
              Manage trips, drivers, vehicles and daily operations through one
              connected fleet management platform.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-5">
            {CORE_CAPABILITIES.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="group flex h-full flex-col items-start rounded-[18px] border border-[#E2EAF4] bg-white p-4 shadow-[0_6px_22px_-6px_rgba(16,42,86,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300/80 hover:shadow-[0_14px_30px_-8px_rgba(37,99,235,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5 lg:p-6"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px] ${item.iconWrapClass}`}
                  >
                    <Icon
                      className={`h-5 w-5 sm:h-6 sm:w-6 ${item.iconClass}`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-manrope mt-3.5 text-[clamp(0.95rem,0.4vw+0.84rem,1.15rem)] font-bold leading-snug tracking-[-0.015em] text-[#102A56] sm:mt-4">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[clamp(0.8rem,0.22vw+0.74rem,0.9375rem)] font-normal leading-[1.55] text-[#475569]">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>

        {/* 4. BUSINESS-TYPE SECTION */}
        <div
          id="solutions"
          className="scroll-mt-24 pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <span
                className="h-px w-8 bg-blue-200/80 sm:w-16"
                aria-hidden="true"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB] sm:text-[12px]">
                BUILT FOR YOUR BUSINESS
              </span>
              <span
                className="h-px w-8 bg-blue-200/80 sm:w-16"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-manrope mt-3.5 text-[clamp(1.5rem,2.2vw+0.7rem,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#102A56]">
              One platform. Built for every journey.
            </h2>

            <p className="mx-auto mt-3.5 max-w-2xl text-[clamp(0.95rem,0.45vw+0.85rem,1.0625rem)] font-normal leading-[1.6] text-[#475569]">
              Whether you manage taxi services, travel operations, corporate
              transportation or vehicle rentals, DriveOps brings your fleet
              operations together.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 xl:gap-5">
            {BUSINESS_TYPES.map((card) => (
              <Link
                key={card.id}
                to={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E2EAF4] bg-white shadow-[0_8px_28px_-8px_rgba(16,42,86,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-300/80 hover:shadow-[0_18px_38px_-10px_rgba(37,99,235,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-[22px]"
              >
                {/* Upper tinted vehicle image area */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden ${card.tintClass}`}
                >
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Lower white content panel */}
                <div className="flex flex-1 flex-col justify-between bg-white p-3.5 sm:p-6">
                  <div>
                    <h3 className="font-manrope text-[clamp(0.9rem,0.4vw+0.82rem,1.2rem)] font-bold leading-snug tracking-[-0.02em] text-[#102A56]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[clamp(0.75rem,0.22vw+0.7rem,0.9375rem)] font-normal leading-[1.55] text-[#475569] sm:mt-2 sm:leading-[1.6]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center gap-1 text-[clamp(0.75rem,0.22vw+0.7rem,0.9375rem)] font-semibold text-[#2563EB] transition-colors group-hover:text-[#1D4ED8] sm:mt-5 sm:gap-1.5">
                    <span>{card.cta}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
