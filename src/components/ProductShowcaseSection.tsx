import { Link } from "react-router-dom"
import {
  ArrowRight,
  Bell,
  CalendarCheck,
  Clock,
  FileText,
  Fuel,
  Navigation,
  Smartphone,
  Wrench,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

const SHOWCASE_IMAGE =
  "/images/features/Modern Driver Fleet App Interface.webp"

type DriverAppFeature = {
  title: string
  description: string
  icon: LucideIcon
  iconColorClass: string
  iconBgClass: string
}

const DRIVER_APP_FEATURES: DriverAppFeature[] = [
  {
    title: "Trip assignments",
    description: "Get and manage trip details.",
    icon: CalendarCheck,
    iconColorClass: "text-[#2563EB]",
    iconBgClass: "bg-[#EFF6FF]",
  },
  {
    title: "Duty, attendance & leave",
    description: "Manage duty status, attendance and leave.",
    icon: Clock,
    iconColorClass: "text-[#0EA5E9]",
    iconBgClass: "bg-[#E0F2FE]",
  },
  {
    title: "Navigation",
    description: "Find the best route to the destination.",
    icon: Navigation,
    iconColorClass: "text-[#0284C7]",
    iconBgClass: "bg-[#E0F2FE]",
  },
  {
    title: "Vehicle issues",
    description: "Report issues with photos.",
    icon: Wrench,
    iconColorClass: "text-[#F59E0B]",
    iconBgClass: "bg-[#FEF3C7]/75",
  },
  {
    title: "Fuel logs",
    description: "Record fuel refills and expenses.",
    icon: Fuel,
    iconColorClass: "text-[#F59E0B]",
    iconBgClass: "bg-[#FEF3C7]/75",
  },
  {
    title: "Trip sheets",
    description: "Submit trip details and reports.",
    icon: FileText,
    iconColorClass: "text-[#8B5CF6]",
    iconBgClass: "bg-[#F3E8FF]/80",
  },
  {
    title: "Alerts & WhatsApp",
    description: "Get trip updates via app notifications & WhatsApp.",
    icon: Bell,
    iconColorClass: "text-[#16A34A]",
    iconBgClass: "bg-[#DCFCE7]/80",
  },
]

export default function ProductShowcaseSection() {
  return (
    <section
      id="product-showcase"
      className="relative overflow-x-clip border-b border-blue-200/60 py-10 sm:py-12 lg:py-14"
      style={{
        background:
          "linear-gradient(155deg, #F0F7FF 0%, #EAF5FF 50%, #FFFFFF 100%)",
      }}
      aria-label="DriveOps Driver App"
    >
      {/* Soft radial glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_26%_50%,rgba(37,99,235,0.08)_0%,rgba(56,189,248,0.05)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[46fr_54fr] md:gap-8 lg:grid-cols-[48fr_52fr] lg:gap-10 xl:gap-12">
          {/* Left column — existing Driver App illustration */}
          <div className="min-w-0 flex justify-center md:justify-start">
            <img
              src={SHOWCASE_IMAGE}
              alt="DriveOps Driver App showing My Trips, trip actions, navigation, trip sheets, fuel logs, and vehicle issue reporting"
              className="h-auto w-full max-w-xl object-contain md:w-[112%] md:max-w-none md:-ml-[10%] lg:w-[118%] lg:-ml-[16%] xl:w-[124%] xl:-ml-[22%]"
              loading="lazy"
              decoding="async"
              width={960}
              height={640}
              draggable={false}
            />
          </div>

          {/* Right column — updated content */}
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-[#2563EB]">
              <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.1em]">
                DRIVER APP
              </span>
            </div>

            <h2 className="font-manrope mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#102A56] sm:text-[36px] md:text-[34px] lg:text-[48px] xl:text-[52px]">
              Your drivers. One app.
              <span className="block text-[#2563EB]">
                Every trip connected.
              </span>
            </h2>

            <p className="mt-5 max-w-[650px] text-[16px] font-normal leading-[1.5] text-[#475569] sm:text-[17px] lg:text-[18px]">
              Give your drivers everything they need to manage trips, duty and
              vehicle updates on the go.
            </p>

            {/* Feature list: 2-column on mobile, 3-column on desktop */}
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 sm:gap-y-6 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-6 xl:gap-x-7">
              {DRIVER_APP_FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <li key={feature.title} className="flex items-start gap-2.5 sm:items-center sm:gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl xl:h-14 xl:w-14 ${feature.iconBgClass}`}
                    >
                      <Icon
                        className={`h-5 w-5 sm:h-6 sm:w-6 ${feature.iconColorClass}`}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-manrope text-[14px] font-bold leading-snug tracking-[-0.015em] text-[#102A56] sm:text-[15.5px] xl:text-[16.5px]">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] font-normal leading-snug text-[#475569] sm:text-[13.5px] xl:text-[14px]">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="mt-7">
              <Link
                to="/product/driver-app/"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-[15px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_10px_22px_-6px_rgba(37,99,235,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Explore Driver App</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
