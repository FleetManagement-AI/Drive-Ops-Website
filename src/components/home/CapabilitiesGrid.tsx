import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { capabilities } from "@/data/home-content"
import Reveal from "./Reveal"
import { CapabilityBadgeSvg } from "./HomeVectors"

export default function CapabilitiesGrid() {
  return (
    <section className="bg-[#F5F8FF] py-12 sm:py-16" aria-labelledby="capabilities-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 id="capabilities-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Complete Control Beyond Trips.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Manage every aspect of your fleet operations in one place.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:col-span-9 lg:grid-cols-4">
            {capabilities.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="group flex flex-col justify-between rounded-[16px] border border-slate-200/80 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <CapabilityBadgeSvg kind={item.kind} className="h-11 w-11" />
                  <h3 className="mt-3 font-heading text-sm font-bold text-[#14213D]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.text}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  Learn more
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
