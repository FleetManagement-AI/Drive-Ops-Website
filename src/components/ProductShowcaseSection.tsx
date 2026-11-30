import { Link } from "react-router-dom"
import { ArrowRight, Check } from "lucide-react"

const PHONE_IMAGE = "/images/features/Modern Driver Fleet App Interface.webp"
const DASHBOARD_IMAGE = "/images/hero/DriveOps Live Fleet Management Dashboard.webp"

const BULLETS = [
  "Accept & reject assignments",
  "Leave requests for ops approval",
  "Start / complete trips + navigation",
  "Trip sheets after completion",
  "Fuel logs & vehicle issues",
  "Live GPS for ops map & customer tracking",
] as const

export default function ProductShowcaseSection() {
  return (
    <section
      id="product-showcase"
      className="relative border-b border-slate-200/70 bg-[#F8FAFC] py-14 sm:py-16 lg:py-20"
      aria-label="DriveOps Driver App"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-600">
            Driver App
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[2rem] lg:leading-tight">
            Equip every driver with a clear trip workflow.
          </h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Desktop ops + phone composition */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/60">
              <img
                src={DASHBOARD_IMAGE}
                alt="DriveOps ops dashboard alongside the Driver App"
                className="h-auto w-full object-cover object-top"
                loading="lazy"
                decoding="async"
                width={1200}
                height={750}
              />
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-2 w-[42%] max-w-[200px] sm:-bottom-6 sm:right-4 sm:max-w-[220px] lg:-bottom-8 lg:right-6">
              <img
                src={PHONE_IMAGE}
                alt="DriveOps Driver App on a phone showing duty and trips"
                className="h-auto w-full drop-shadow-xl"
                loading="lazy"
                decoding="async"
                width={480}
                height={960}
              />
            </div>
          </div>

          <div className="pt-6 lg:pt-0">
            <p className="mb-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Duty, leave, accept/reject, navigation, trip sheets, fuel logs, and vehicle
              issues—in English, Malayalam, and Hindi.
            </p>

            <ul className="mb-6 space-y-2.5">
              {BULLETS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 sm:text-[15px]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="mb-6 text-xs text-slate-500">
              Push notifications · WhatsApp OTP · en / ml / hi
            </p>

            <Link
              to="/product/driver-app/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-500"
            >
              Explore Driver App
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
