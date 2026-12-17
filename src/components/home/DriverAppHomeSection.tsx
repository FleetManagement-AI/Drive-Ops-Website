import { Link } from "react-router-dom"
import { ArrowRight, Check, CheckCircle2, Smartphone } from "lucide-react"
import Reveal from "./Reveal"
import { DriverAvatarPortrait, TreeAccent } from "./HomeVectors"

const points = [
  "Go on duty and accept or decline trip assignments",
  "Navigate routes and fill trip sheets with odometer readings",
  "Log fuel entries and report vehicle issues",
  "Apply for leave directly from the Android Driver App",
]

export default function DriverAppHomeSection() {
  return (
    <section className="bg-white py-6 sm:py-8" aria-labelledby="driver-app-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[24px] border border-blue-100/80 bg-[#F5F8FF] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <Reveal className="relative order-2 flex items-center justify-center gap-3 py-2 lg:order-1 lg:col-span-6">
            <TreeAccent className="hidden h-12 w-10 self-end sm:block" />

            {/* Phone 1: Duty Status */}
            <div className="w-[152px] -rotate-2 overflow-hidden rounded-[24px] border-[6px] border-slate-900 bg-white shadow-[0_18px_40px_rgba(16,42,86,0.18)] sm:w-[172px]">
              <div className="bg-blue-600 px-3 py-2.5 text-center text-white">
                <p className="font-heading text-xs font-bold">DriveOps</p>
                <p className="text-[9px] text-blue-100">Driver App</p>
              </div>
              <div className="flex flex-col items-center px-3 py-4 text-center">
                <DriverAvatarPortrait className="h-16 w-16" />
                <p className="mt-2 text-xs font-bold text-[#14213D]">Duty Status</p>
                <span className="mt-2 rounded-full bg-emerald-500 px-4 py-1 text-[10px] font-bold text-white">
                  On Duty
                </span>
              </div>
            </div>

            {/* Phone 2: My Trip */}
            <div className="w-[164px] translate-y-2 overflow-hidden rounded-[24px] border-[6px] border-slate-900 bg-white shadow-[0_22px_48px_rgba(16,42,86,0.22)] sm:w-[186px]">
              <div className="border-b border-slate-100 bg-slate-50 px-3.5 py-2.5">
                <p className="font-heading text-xs font-bold text-[#14213D]">My Trip</p>
                <p className="text-[10px] text-slate-500">TRP-4822 · City Center → Airport</p>
              </div>
              <div className="space-y-2 p-3">
                {["Trip Sheet", "Fuel Log", "Vehicle Issues", "Odometer Reading"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-lg bg-[#F5F8FF] px-2.5 py-1.5 text-[11px] font-medium text-[#14213D]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
                <div className="rounded-lg bg-blue-600 py-1.5 text-center text-[11px] font-semibold text-white">
                  Complete Trip
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="order-1 lg:order-2 lg:col-span-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 id="driver-app-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Your Drivers. Connected and Productive.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Everything your drivers need in one simple mobile app—connected directly to your operations console.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                to="/product/driver-app/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Explore Driver App
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
