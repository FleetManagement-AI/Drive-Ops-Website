import { Link } from "react-router-dom"
import { ArrowRight, CalendarCheck, Check } from "lucide-react"
import Reveal, { BrowserFrame } from "./Reveal"

const points = [
  "Create one-way, round-trip, and package trips",
  "Schedule trips and assign drivers and vehicles",
  "Drivers accept or reject from the app or WhatsApp",
  "Track scheduled, in-progress, and completed trips",
]

const rows = [
  { id: "TRP-4821", route: "Airport → City Center", driver: "Assigned · Sedan", status: "In Progress", tone: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: "TRP-4822", route: "Hotel → Railway Station", driver: "Accepted · SUV", status: "Assigned", tone: "bg-blue-50 text-blue-700 border-blue-200" },
  { id: "TRP-4823", route: "City Tour (Full Day)", driver: "Pending · Coach", status: "Upcoming", tone: "bg-emerald-50 text-emerald-700 border-emerald-200" },
]

export default function TripsDispatchSection() {
  return (
    <section className="bg-white py-6 sm:py-8" aria-labelledby="trips-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[24px] border border-blue-100/80 bg-[#F5F8FF] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <BrowserFrame label="Trips & Dispatch">
              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <p className="font-heading text-sm font-bold text-[#14213D]">Trips &amp; Dispatch</p>
                  <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                    <span className="rounded-full bg-blue-600 px-2.5 py-1 text-white">All Trips 24</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">Upcoming 8</span>
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">In Progress 6</span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">Completed 42</span>
                  </div>
                </div>
                <div className="mt-3 space-y-2.5">
                  {rows.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#14213D]">
                          {row.id} <span className="font-normal text-slate-500">· {row.route}</span>
                        </p>
                        <p className="text-[11px] text-slate-500">{row.driver}</p>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${row.tone}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </BrowserFrame>
          </Reveal>

          <Reveal delay={0.06} className="order-1 lg:order-2 lg:col-span-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 id="trips-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Plan, Assign and Manage Every Trip.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Plan, assign, and manage trips effortlessly with a clear dispatch board from creation through completion.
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
                to="/product/trips-dispatch/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                aria-label="Explore trips and dispatch"
              >
                Explore trips &amp; dispatch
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
