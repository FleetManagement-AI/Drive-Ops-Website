import { Link } from "react-router-dom"
import { ArrowRight, Check, MapPin } from "lucide-react"
import Reveal, { BrowserFrame } from "./Reveal"
import { TreeAccent } from "./HomeVectors"

const points = [
  "Live vehicle and on-duty driver location",
  "Trip progress and route visibility",
  "Share live tracking links with customers",
  "Fleet status across active trips",
]

const vehicles = [
  { plate: "DL-01-AB-4312", state: "On Trip · 58 km/h", dot: "bg-emerald-500" },
  { plate: "MH-04-CD-7789", state: "Idle · Ready", dot: "bg-amber-500" },
  { plate: "KA-05-EF-9021", state: "On Trip · 46 km/h", dot: "bg-emerald-500" },
]

export default function LiveTrackingSection() {
  return (
    <section className="bg-white py-6 sm:py-8" aria-labelledby="tracking-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-8 rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <Reveal className="lg:col-span-5">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 id="tracking-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Your Entire Fleet. In Clear View.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Know where your fleet is at a glance using Driver App phone GPS—with no separate GPS hardware required.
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
                to="/product/live-fleet/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Explore live tracking
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-[#F5F8FF] text-blue-600">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="relative lg:col-span-7">
            <BrowserFrame label="Live Tracking">
              <div className="grid gap-3 p-4 sm:grid-cols-12">
                <div className="relative overflow-hidden rounded-xl border border-blue-100 bg-[#EFF6FF] p-3 sm:col-span-7">
                  <svg viewBox="0 0 280 170" className="h-44 w-full" aria-hidden="true">
                    <path d="M0 36h280M0 90h280M0 138h280M64 0v170M150 0v170M226 0v170" stroke="#DBEAFE" strokeWidth="5" />
                    <path
                      d="M36 128 C78 122, 102 68, 152 72 S212 46, 242 38"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle cx="36" cy="128" r="7" fill="#2563EB" />
                    <circle cx="152" cy="72" r="6" fill="#16A34A" />
                    <circle cx="242" cy="38" r="7" fill="#F97316" />
                  </svg>
                </div>
                <div className="space-y-2 sm:col-span-5">
                  <p className="text-xs font-bold text-[#14213D]">Active Vehicles</p>
                  {vehicles.map((v) => (
                    <div key={v.plate} className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${v.dot}`} />
                        <p className="text-xs font-bold text-[#14213D]">{v.plate}</p>
                      </div>
                      <p className="mt-0.5 pl-4 text-[11px] text-slate-500">{v.state}</p>
                    </div>
                  ))}
                </div>
              </div>
            </BrowserFrame>
            <TreeAccent className="pointer-events-none absolute -bottom-3 -right-2 hidden h-12 w-10 lg:block" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
