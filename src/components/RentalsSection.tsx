import type { ComponentType } from "react"
import {
  CalendarDays,
  CarFront,
  ClipboardCheck,
  Wallet,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

const RENTAL_ILLUSTRATION_IMAGE =
  "/images/features/rental-management-illustration.webp"

type RentalFeature = {
  title: string
  description: string
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  iconBgClass: string
  iconColorClass: string
}

const RENTAL_FEATURES: RentalFeature[] = [
  {
    title: "Rental Bookings",
    description: "Manage upcoming and active rentals.",
    icon: CalendarDays,
    iconBgClass: "bg-blue-500/15 border border-blue-400/25",
    iconColorClass: "text-blue-300",
  },
  {
    title: "Vehicle Availability",
    description: "See which vehicles are available or booked.",
    icon: CarFront,
    iconBgClass: "bg-emerald-500/15 border border-emerald-400/25",
    iconColorClass: "text-emerald-300",
  },
  {
    title: "Handover & Returns",
    description: "Manage rental handover and return records.",
    icon: ClipboardCheck,
    iconBgClass: "bg-violet-500/15 border border-violet-400/25",
    iconColorClass: "text-violet-300",
  },
  {
    title: "Rental Settlements",
    description: "Record rental charges and settlements.",
    icon: Wallet,
    iconBgClass: "bg-amber-500/15 border border-amber-400/25",
    iconColorClass: "text-amber-300",
  },
  {
    title: "WhatsApp Bookings",
    description: "Manage rental bookings directly through WhatsApp.",
    icon: FaWhatsapp,
    iconBgClass: "bg-emerald-500/15 border border-emerald-400/25",
    iconColorClass: "text-[#25D366]",
  },
]

export default function RentalsSection() {
  return (
    <section
      id="rentals"
      className="relative overflow-x-clip border-y border-blue-900/60 py-14 sm:py-16 lg:py-20"
      style={{
        background:
          "linear-gradient(180deg, #09152E 0%, #0D1F42 52%, #0A1733 100%)",
      }}
      aria-label="Rental Management"
    >
      {/* Subtle blue edge accents matching HowDriveOpsWorksFlow */}
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] lg:gap-10 xl:gap-12">
          {/* LEFT COLUMN (~56% on desktop) — Rental Management illustration */}
          <div className="order-2 min-w-0 lg:order-1">
            <div className="mx-auto w-full max-w-2xl lg:max-w-none">
              <img
                src={RENTAL_ILLUSTRATION_IMAGE}
                alt="DriveOps Rental Management workspace showing vehicle availability calendar, rental fleet listing, handover details, and payment recording"
                className="block h-auto w-full object-contain drop-shadow-[0_22px_44px_rgba(0,0,0,0.35)]"
                loading="lazy"
                decoding="async"
                width={1536}
                height={1024}
              />
            </div>
          </div>

          {/* RIGHT COLUMN (~44% on desktop) — Content & Feature Items */}
          <div className="order-1 min-w-0 lg:order-2">
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 text-blue-200 shadow-sm">
              <CarFront className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em]">
                RENTAL MANAGEMENT
              </span>
            </div>

            {/* Main heading */}
            <h2 className="font-heading mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.015em] text-white sm:text-[36px] lg:text-[44px] xl:text-[48px]">
              From booking to return.
              <span className="mt-1 block text-blue-400">
                Manage every rental{" "}
                <span className="relative inline-block">
                  in one place.
                  <svg
                    viewBox="0 0 210 10"
                    className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7.5C56 2.5 148 2 208 6.5"
                      stroke="#60A5FA"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h2>

            {/* Supporting description */}
            <p className="mt-4 max-w-[620px] text-[16px] font-medium leading-[1.5] tracking-normal text-slate-300 sm:text-[17px]">
              Manage vehicle availability, rental bookings, customer details,
              handovers, returns and rental settlements from one connected
              platform.
            </p>

            {/* 2 x 2 + 1 Feature Items */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {RENTAL_FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-3.5 py-1"
                  >
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl xl:h-16 xl:w-16 ${feature.iconBgClass}`}
                    >
                      <Icon
                        className={`h-7 w-7 xl:h-8 xl:w-8 ${feature.iconColorClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[18px] font-bold leading-snug tracking-[-0.01em] text-white xl:text-[19px]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium leading-[1.5] tracking-normal text-slate-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
