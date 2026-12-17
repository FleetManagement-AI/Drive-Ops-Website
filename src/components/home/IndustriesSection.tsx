import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { industries, type IndustryVehicleKind } from "@/data/home-content"
import Reveal from "./Reveal"
import {
  VectorGoodsTruck,
  VectorSedan,
  VectorTourBus,
  VectorVan,
  VectorYellowTaxi,
} from "./HomeVectors"

function VehicleArt({ kind }: { kind: IndustryVehicleKind }) {
  switch (kind) {
    case "taxi":
      return <VectorYellowTaxi className="h-16 w-full" />
    case "bus":
      return <VectorTourBus className="h-16 w-full" />
    case "van":
      return <VectorVan className="h-16 w-full" />
    case "sedan":
      return <VectorSedan className="h-16 w-full" />
    case "truck":
      return <VectorGoodsTruck className="h-16 w-full" />
  }
}

export default function IndustriesSection() {
  return (
    <section id="solutions" className="bg-white py-12 sm:py-16" aria-labelledby="industries-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 id="industries-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              One Platform. Different Fleet Businesses.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              A flexible platform built for different transport operations.
            </p>
          </Reveal>

          <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:col-span-9 lg:grid-cols-5">
            {industries.map((item) => (
              <Link
                key={item.title}
                to={item.href}
                className="group flex w-[72%] shrink-0 snap-start flex-col justify-between rounded-[16px] border border-slate-200/80 bg-[#F8FAFF] p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md sm:w-auto"
              >
                <div>
                  <div className="flex h-20 items-center justify-center rounded-xl bg-white p-2">
                    <VehicleArt kind={item.vehicle} />
                  </div>
                  <h3 className="mt-3 font-heading text-sm font-bold text-[#14213D]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.text}</p>
                </div>
                <span className="mt-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
