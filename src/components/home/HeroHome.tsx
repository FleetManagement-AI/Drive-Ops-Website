import { Link } from "react-router-dom"
import { ArrowRight, Calendar, Check, Zap } from "lucide-react"
import { siteConfig } from "@/config/site"
import HeroAtmosphere from "./HeroAtmosphere"
import HeroProductScene from "./HeroProductScene"
import Reveal from "./Reveal"

const TRUST_ITEMS = ["No Hardware Needed", "Quick Setup", "WhatsApp Ready"] as const

export default function HeroHome() {
  return (
    <section
      className="relative flex min-h-[100dvh] w-full items-center overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-24 lg:pb-12"
      aria-label="DriveOps fleet operations platform"
    >
      <HeroAtmosphere />

      {/* Main container: ~40% left content, ~60% right cohesive product showcase */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1560px] items-center gap-8 px-4 sm:px-6 md:gap-10 lg:grid-cols-[40fr_60fr] lg:gap-6 lg:px-10 xl:gap-8">
        {/* Left Content */}
        <Reveal className="max-w-[540px] lg:max-w-none">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-blue-200/90 bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.11em] text-[#102A56] shadow-sm backdrop-blur-sm">
            <Zap className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            FLEET OPERATIONS PLATFORM
          </div>

          <h1 className="font-heading text-[32px] font-bold leading-[1.07] tracking-[-0.035em] text-[#0F1F3D] sm:text-[42px] lg:text-[48px] xl:text-[54px]">
            Run Your Fleet
            <br />
            Business. Smarter.
            <br />
            <span className="relative inline-block text-[#2563EB]">
              Move Better.
              <svg
                viewBox="0 0 240 14"
                fill="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-2.5 w-full text-[#2563EB]/85 sm:h-3"
                aria-hidden="true"
              >
                <path
                  d="M3 10.5C64 3.5 156 2.5 237 8.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-5 max-w-[490px] text-[15px] leading-[1.6] text-slate-700 sm:text-[17px]">
            Plan trips, manage drivers, track vehicles, handle compliance, monitor fleet expenses and stay connected
            with customers — all from one platform.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={siteConfig.signupUrl}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] bg-[#2563EB] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition-all hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/contact/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] border border-slate-200/90 bg-white/95 px-6 text-[15px] font-semibold text-[#0F1F3D] shadow-sm transition-colors hover:border-blue-300 hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
            >
              <Calendar className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              Book a Demo
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-700 sm:text-[13.5px]">
            {TRUST_ITEMS.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Right Cohesive Product Showcase */}
        <Reveal delay={0.06} className="relative min-w-0">
          <HeroProductScene />
        </Reveal>
      </div>
    </section>
  )
}
