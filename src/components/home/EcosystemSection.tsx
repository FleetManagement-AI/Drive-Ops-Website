import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"
import {
  EcosystemConsoleVector,
  EcosystemCustomerVector,
  EcosystemDriverVector,
} from "./HomeVectors"

const nodes = [
  {
    title: "Web Operations Console",
    text: "Plan, dispatch, and manage your entire fleet.",
    art: EcosystemConsoleVector,
  },
  {
    title: "Driver App",
    text: "For drivers to take trips, log operations, and stay on duty.",
    art: EcosystemDriverVector,
  },
  {
    title: "Customer Tracking Link",
    text: "Share a secure trip link with customers to track in real time.",
    art: EcosystemCustomerVector,
  },
]

export default function EcosystemSection() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20" aria-labelledby="ecosystem-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[24px] border border-blue-100/80 bg-[#F5F8FF] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <Reveal className="lg:col-span-4">
            <h2 id="ecosystem-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Everything Connected. One Fleet Platform.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A connected platform that brings your operations team, drivers, and customers together in one workflow.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {nodes.map((node, idx) => {
              const Art = node.art
              return (
                <Reveal key={node.title} delay={idx * 0.06} className="relative flex flex-col">
                  <div className="flex h-full flex-col items-center rounded-[18px] border border-blue-100 bg-white p-4 text-center shadow-sm">
                    <Art />
                    <h3 className="mt-3 font-heading text-sm font-bold text-[#14213D] sm:text-base">{node.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{node.text}</p>
                  </div>
                  {idx < nodes.length - 1 && (
                    <span
                      className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm sm:flex"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
