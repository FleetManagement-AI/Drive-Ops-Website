import { Link } from "react-router-dom"
import {
  ArrowRight,
  CheckCircle2,
  Monitor,
  Smartphone,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { siteConfig } from "@/config/site"

const PRODUCT_PILLARS = [
  {
    icon: Monitor,
    title: "Fleet Console",
    subtitle: "Run & manage operations",
    cardClass: "border-blue-200/90 bg-blue-50/90",
    iconClass: "bg-blue-100 text-[#2563EB]",
  },
  {
    icon: Smartphone,
    title: "Driver App",
    subtitle: "On-road operations",
    cardClass: "border-indigo-200/90 bg-indigo-50/90",
    iconClass: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp First",
    subtitle: "Instant trip & status updates",
    cardClass: "border-emerald-200/90 bg-emerald-50/90",
    iconClass: "bg-emerald-100 text-[#16A34A]",
  },
] as const

const TRUST_INDICATORS = [
  "No credit card",
  "Quick setup",
  "Built for Indian operators",
] as const

export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-[82vh] w-full items-center overflow-x-clip pt-24 pb-10 sm:pt-28 sm:pb-12 lg:min-h-[calc(100vh-1rem)] lg:pt-24 lg:pb-12 xl:pt-28 xl:pb-14"
      style={{
        background:
          "linear-gradient(115deg, #A7C2FF 0%, #B9DFFF 38%, #A5E9F7 72%, #72E3F5 100%)",
      }}
      aria-label="DriveOps product overview"
    >
      {/* Subtle radial light highlights for airy depth */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_16%_20%,rgba(244,250,255,0.65)_0%,transparent_54%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_54%,rgba(244,250,255,0.55)_0%,transparent_52%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-5 sm:px-8 lg:pl-10 lg:pr-3 xl:pl-12 xl:pr-4">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,43fr)_minmax(0,57fr)] md:gap-4 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-4">
          {/* Left column — ~40% on desktop */}
          <div className="relative z-10 min-w-0">
            <h1 className="font-manrope-hero text-[36px] leading-[1.04] tracking-[-0.035em] text-[#102A56] sm:text-[44px] md:text-[42px] lg:text-[56px] xl:text-[62px] 2xl:text-[64px]">
              Your fleet. Your drivers. Your operations.{" "}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#0891B2] bg-clip-text text-transparent">
                All connected.
              </span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.6] text-[#102A56]/85 sm:text-[18px]">
              Manage vehicles, assign trips, coordinate drivers and track operations — all from one platform built for Indian fleet operators.
            </p>

            {/* Three compact product pillars */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {PRODUCT_PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 shadow-sm backdrop-blur-sm sm:flex-col sm:items-start sm:gap-1.5 sm:p-3 ${pillar.cardClass}`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${pillar.iconClass}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold leading-tight text-[#102A56]">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#102A56]/70">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={siteConfig.signupUrl}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-6 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-blue-700/25 transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:w-auto"
              >
                Start Free Trial
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/90 bg-white/90 px-6 py-3.5 text-[15px] font-semibold text-[#102A56] shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:w-auto"
              >
                Book a Demo
              </Link>
            </div>

            {/* Trust indicators */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {TRUST_INDICATORS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#102A56]/80 sm:text-[13px]"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — ~57% on desktop */}
          <div className="relative flex min-w-0 items-center justify-center">
            {/* Soft white/light-blue radial highlight so illustration blends naturally */}
            <div
              className="pointer-events-none absolute inset-4 -z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,250,255,0.85)_0%,rgba(244,250,255,0.35)_50%,transparent_75%)] blur-2xl"
              aria-hidden="true"
            />

            <img
              src="/images/hero/driveops-hero-ecosystem.webp"
              alt="DriveOps connected fleet operations ecosystem showing the web Fleet Console on a laptop, the Driver App on a smartphone, and floating workflow cards for trip planning, driver dispatch, live tracking, fleet care, driver connection, and rentals"
              width={1024}
              height={683}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              draggable={false}
              className="relative z-10 h-auto w-full max-w-full object-contain object-center select-none"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
