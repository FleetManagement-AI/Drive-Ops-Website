import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  CalendarCheck,
  Layers,
  Monitor,
  PlayCircle,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

type ConsoleFeature = {
  title: string
  description: string
  icon: LucideIcon
  cardBgClass: string
  iconWrapClass: string
  iconClass: string
}

const CONSOLE_FEATURES: ConsoleFeature[] = [
  {
    title: "Trip Management",
    description: "Create, schedule and track trips in one place.",
    icon: CalendarCheck,
    cardBgClass: "bg-[#EFF6FF]/95",
    iconWrapClass: "bg-[#DBEAFE]",
    iconClass: "text-[#2563EB]",
  },
  {
    title: "Driver & Vehicle Management",
    description: "Manage drivers, vehicles, availability and allocations.",
    icon: Users,
    cardBgClass: "bg-[#ECFDF5]/95",
    iconWrapClass: "bg-[#DCFCE7]",
    iconClass: "text-[#16A34A]",
  },
  {
    title: "Rentals & Operations",
    description: "Handle rentals, outstation trips and daily bookings.",
    icon: Layers,
    cardBgClass: "bg-[#F5F3FF]/95",
    iconWrapClass: "bg-[#EDE9FE]",
    iconClass: "text-violet-600",
  },
  {
    title: "Maintenance & Fuel Logs",
    description: "Schedule maintenance, log fuel and track vehicle health.",
    icon: Wrench,
    cardBgClass: "bg-[#FFFBEB]/95",
    iconWrapClass: "bg-[#FEF3C7]",
    iconClass: "text-amber-600",
  },
  {
    title: "Compliance Management",
    description: "Keep documents, permits and renewals up to date.",
    icon: ShieldCheck,
    cardBgClass: "bg-[#E0F2FE]/80",
    iconWrapClass: "bg-[#BAE6FD]/70",
    iconClass: "text-[#1D4ED8]",
  },
]

export default function FleetConsoleSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="fleet-console"
      className="relative overflow-x-clip border-b border-blue-200/60 py-8 sm:py-10 lg:py-10"
      style={{
        background:
          "linear-gradient(155deg, #F0F7FF 0%, #EAF5FF 48%, #FFFFFF 100%)",
      }}
      aria-label="Fleet Management Console"
    >
      {/* Subtle radial blue glow behind the right-column illustration */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[64%] bg-[radial-gradient(ellipse_64%_60%_at_56%_48%,rgba(37,99,235,0.14)_0%,rgba(56,189,248,0.09)_44%,transparent_74%)]"
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.85, 1, 0.85], scale: [1, 1.03, 1] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] md:gap-4 lg:grid-cols-[minmax(0,39fr)_minmax(0,61fr)] lg:gap-4 xl:gap-6">
          {/* LEFT COLUMN — ~40% ON DESKTOP */}
          <motion.div
            className="min-w-0"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/90 bg-white/90 px-3 py-1 shadow-[0_2px_8px_-4px_rgba(16,42,86,0.08)]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB]">
                <Monitor className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A56]">
                FLEET MANAGEMENT CONSOLE
              </span>
            </div>

            <h2 className="font-heading mt-2.5 text-[30px] font-bold leading-[1.2] tracking-[-0.015em] text-[#102A56] sm:text-[36px] md:text-[34px] lg:text-[44px] xl:text-[48px]">
              Your entire fleet.
              <span className="block bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#0891B2] bg-clip-text text-transparent">
                One powerful console.
              </span>
            </h2>

            <p className="mt-2.5 max-w-[490px] text-[15.5px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[17px]">
              Manage trips, drivers, vehicles, rentals, compliance, maintenance
              and daily operations — all in one place.
            </p>

            {/* Five uniform borderless feature cards matching WhatsAppOpsSection */}
            <div className="mt-3.5 grid grid-cols-1 gap-2">
              {CONSOLE_FEATURES.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: shouldReduceMotion ? 0 : index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex min-h-[68px] w-full items-center gap-3.5 rounded-xl px-3.5 py-2.5 transition-transform duration-200 hover:-translate-y-0.5 ${feature.cardBgClass}`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${feature.iconWrapClass}`}
                    >
                      <Icon
                        className={`h-5 w-5 ${feature.iconClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[16px] font-bold leading-snug tracking-[-0.01em] text-[#102A56] sm:text-[19px]">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[14.5px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[15px]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Link
                to="/product/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.5)] transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:w-auto"
              >
                <span>Explore All Features</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-5 py-2.5 text-[13.5px] font-semibold text-[#102A56] shadow-[0_2px_10px_-4px_rgba(16,42,86,0.08)] transition-colors hover:border-blue-200 hover:bg-white hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:w-auto"
              >
                <PlayCircle
                  className="h-4 w-4 text-[#2563EB]"
                  aria-hidden="true"
                />
                <span>Watch a Quick Demo</span>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT COLUMN — ~60% ON DESKTOP */}
          <motion.div
            className="relative flex min-w-0 items-center justify-center lg:justify-end"
            initial={
              shouldReduceMotion ? false : { opacity: 0, x: 24, scale: 0.96 }
            }
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="w-full md:w-[108%] md:-mr-4 lg:w-[116%] lg:-mr-10 xl:w-[120%] xl:-mr-14"
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
            >
              <img
                src="/images/features/fleet_features_dashboard.webp"
                alt="DriveOps Fleet Management Console on a laptop and Driver App on a smartphone surrounded by floating Trips, Drivers, Vehicles, Maintenance, and Compliance cards"
                width={1568}
                height={1003}
                className="block h-auto w-full max-w-full object-contain drop-shadow-[0_18px_36px_rgba(16,42,86,0.08)]"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
