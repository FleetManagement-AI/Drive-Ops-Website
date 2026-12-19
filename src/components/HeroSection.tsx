import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CalendarCheck,
  Car,
  CheckCircle2,
  IndianRupee,
  Layers,
  Smartphone,
  Wrench,
  Zap,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { siteConfig } from "@/config/site"

const FEATURE_TILES = [
  {
    icon: Car,
    label: "Fleet Management",
    tileClass: "bg-blue-50/90 border-blue-200/80",
    iconClass: "bg-blue-100/90 text-[#2563EB]",
  },
  {
    icon: CalendarCheck,
    label: "Trips & Dispatch",
    tileClass: "bg-sky-50/90 border-sky-200/80",
    iconClass: "bg-sky-100/90 text-[#2563EB]",
  },
  {
    icon: Smartphone,
    label: "Driver App",
    tileClass: "bg-indigo-50/90 border-indigo-200/80",
    iconClass: "bg-indigo-100/90 text-indigo-600",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp Operations",
    tileClass: "bg-emerald-50/90 border-emerald-200/80",
    iconClass: "bg-emerald-100/90 text-[#16A34A]",
  },
  {
    icon: BarChart3,
    label: "Reports & Analytics",
    tileClass: "bg-violet-50/90 border-violet-200/80",
    iconClass: "bg-violet-100/90 text-indigo-600",
  },
] as const

const TRUST_INDICATORS = [
  "Quick setup",
  "No credit card required",
  "Built for Indian operators",
] as const

const CAPABILITY_ITEMS = [
  { icon: Zap, label: "Fleet Operations" },
  { icon: IndianRupee, label: "Finance & Expenses" },
  { icon: Wrench, label: "Maintenance & Compliance" },
  { icon: Car, label: "Rental Management" },
  { icon: Layers, label: "Unified Platform" },
] as const

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      className="relative flex w-full flex-col justify-between overflow-x-clip pt-24 pb-6 sm:pt-28 sm:pb-8 lg:min-h-[820px] lg:pt-24 lg:pb-7 xl:pt-28"
      style={{
        background:
          "linear-gradient(135deg, #F0F7FF 0%, #DFEEFF 42%, #CBEBFF 74%, #BAE6FD 100%)",
      }}
      aria-label="DriveOps product overview"
    >
      {/* Layered atmospheric sky, mountains, greenery and curved road */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft radial highlights for text contrast and airy depth */}
        <div className="absolute -left-24 -top-24 h-[460px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.82)_0%,transparent_70%)]" />
        <div className="absolute right-[8%] top-[12%] h-[420px] w-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.68)_0%,transparent_72%)]" />

        {/* Subtle white clouds */}
        <svg
          className="absolute left-[42%] top-14 hidden h-20 w-56 text-white/75 md:block"
          viewBox="0 0 220 80"
          fill="currentColor"
        >
          <path d="M36 66h146c15 0 26-10 26-23 0-12-9-22-21-23-5-12-17-20-31-20-16 0-30 10-35 24-4-2-9-3-14-3-14 0-26 10-28 24-2 0-4-1-6-1-12 0-22 9-22 21 0 1 0 1 1 1z" />
        </svg>
        <svg
          className="absolute right-[4%] top-20 hidden h-24 w-64 text-white/65 lg:block"
          viewBox="0 0 240 90"
          fill="currentColor"
        >
          <path d="M40 74h160c16 0 28-11 28-25 0-13-10-24-23-25-6-14-20-23-36-23-18 0-33 11-39 27-5-2-10-3-16-3-16 0-29 11-31 27-2 0-5-1-7-1-13 0-24 10-24 23h-12z" />
        </svg>

        {/* Distant mountain & landscape silhouettes */}
        <svg
          className="absolute bottom-0 left-0 h-[52%] w-full object-cover"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Distant pale-blue mountain ridge */}
          <path
            d="M0 320 L180 260 L340 295 L530 225 L710 280 L900 205 L1080 265 L1260 215 L1440 250 L1440 420 L0 420 Z"
            fill="rgba(186, 220, 253, 0.42)"
          />
          {/* Midground soft hill */}
          <path
            d="M0 355 Q360 315 720 345 T1440 310 L1440 420 L0 420 Z"
            fill="rgba(219, 238, 255, 0.65)"
          />
          {/* Subtle curved road sweeping behind the right-side illustration */}
          <path
            d="M420 410 Q780 330 1120 355 T1460 315"
            stroke="rgba(148, 184, 224, 0.45)"
            strokeWidth="34"
            strokeLinecap="round"
          />
          <path
            d="M420 410 Q780 330 1120 355 T1460 315"
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="3"
            strokeDasharray="14 14"
            strokeLinecap="round"
          />
          {/* Soft greenery & palm silhouettes on far right */}
          <g opacity="0.28" fill="#64B59A">
            <ellipse cx="1370" cy="340" rx="75" ry="26" />
            <ellipse cx="1415" cy="328" rx="45" ry="20" />
            <path d="M1392 330 C1390 290 1396 260 1404 240" stroke="#4E9C82" strokeWidth="5" strokeLinecap="round" />
            <path d="M1404 240 C1382 232 1365 240 1356 252 C1374 248 1390 248 1404 240 Z" />
            <path d="M1404 240 C1424 228 1442 234 1450 246 C1434 244 1418 245 1404 240 Z" />
            <path d="M1404 240 C1394 218 1404 202 1416 196 C1412 212 1408 226 1404 240 Z" />
          </g>
        </svg>
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,39fr)_minmax(0,61fr)] lg:gap-0 xl:gap-2">
          {/* Left Column (~39% on desktop; `contents` on mobile to interleave illustration) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="contents lg:relative lg:z-10 lg:block lg:min-w-0"
          >
            <div className="order-1 lg:order-none">


            {/* Main Heading */}
            <h1 className="font-hero-heading mt-4 text-[36px] leading-[1.12] tracking-[-0.015em] text-[#102A56] sm:text-[42px] md:text-[44px] lg:text-[44px] xl:text-[50px] 2xl:text-[54px]">
              <span className="xl:whitespace-nowrap">Your Fleet. Your Drivers.</span>
              <br className="hidden sm:inline" /> Your Operations.
              <br className="hidden sm:inline" />{" "}
              <span className="relative inline-block text-[#2563EB]">
                All Connected.
                <svg
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full text-[#2563EB]/85"
                  viewBox="0 0 260 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8.5C68 2.5 186 2 258 7.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-4 max-w-[560px] text-[15.5px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:mt-5 sm:text-[17px]">
              Manage vehicles, assign trips, coordinate drivers and track operations — all from one powerful platform built for Indian fleet operators.
            </p>
            </div>

            {/* 5 Compact Feature Shortcut Tiles (below CTAs on mobile, above CTAs on desktop) */}
            <div className="order-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:order-none lg:mt-6 lg:grid-cols-5 lg:gap-2.5">
              {FEATURE_TILES.map((tile) => {
                const Icon = tile.icon
                return (
                  <div
                    key={tile.label}
                    className="flex flex-col items-center justify-center gap-1.5 px-1.5 py-1.5 text-center transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${tile.iconClass}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2.4} aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] font-bold leading-tight text-[#102A56]">
                      {tile.label}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Primary & Secondary CTAs + Trust Indicators */}
            <div className="order-3 lg:order-none lg:mt-6">
              <div className="flex flex-row items-center gap-2.5 sm:gap-3">
              <a
                href={siteConfig.signupUrl}
                className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#2563EB] px-4 py-3 text-[14px] font-semibold text-white shadow-md shadow-blue-600/25 transition-all hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:flex-initial sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <Link
                to="/contact"
                className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/95 px-4 py-3 text-[14px] font-semibold text-[#102A56] shadow-sm backdrop-blur-sm transition-colors hover:border-blue-300 hover:bg-white hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:flex-initial sm:gap-2 sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                <Calendar className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>Book a Demo</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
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
          </motion.div>

          {/* Right Column (~61% on desktop; 2nd on mobile right below description) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
            className="order-2 relative flex min-w-0 items-center justify-center lg:order-none lg:justify-end"
          >
            {/* Soft radial glow behind illustration */}
            <div
              className="pointer-events-none absolute inset-4 -z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.8)_0%,rgba(239,246,255,0.35)_52%,transparent_76%)] blur-2xl"
              aria-hidden="true"
            />

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative z-10 w-full max-w-[960px] lg:w-[112%] lg:-mr-8 lg:max-w-none xl:w-[116%] xl:-mr-12"
            >
              <img
                src="/images/hero/driveops-fleet-management-dashboard.webp"
                srcSet="/images/hero/driveops-fleet-management-dashboard-768w.webp 768w, /images/hero/driveops-fleet-management-dashboard.webp 1536w"
                sizes="(max-width: 1024px) 100vw, 960px"
                alt="DriveOps connected fleet management ecosystem showing the web dashboard on a laptop, the DriveOps Driver mobile app, floating Trip Dispatch, Live Fleet Tracking, and WhatsApp Updates cards, and commercial fleet vehicles"
                width={1536}
                height={1024}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                draggable={false}
                className="h-auto w-full max-w-full object-contain object-center select-none drop-shadow-[0_18px_36px_rgba(16,42,86,0.12)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Capability Strip */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-[1440px] px-4 sm:mt-8 sm:px-6 lg:mt-6 lg:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-4 gap-y-2.5 rounded-2xl border border-white/90 bg-white/80 px-4 py-3 shadow-[0_8px_28px_rgba(16,42,86,0.06)] backdrop-blur-md sm:px-6 lg:flex-nowrap lg:justify-between lg:gap-x-0 lg:py-3">
          {CAPABILITY_ITEMS.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-center lg:flex-1 lg:justify-center"
              >
                {idx > 0 && (
                  <span
                    className="mr-4 hidden h-5 w-px bg-slate-200/90 lg:block"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center gap-2 px-1.5">
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#2563EB] sm:h-[18px] sm:w-[18px]"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap text-xs font-bold text-[#102A56] sm:text-[13.5px]">
                    {item.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
