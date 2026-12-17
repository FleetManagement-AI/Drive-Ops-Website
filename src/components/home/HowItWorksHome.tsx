import { ArrowRight } from "lucide-react"
import { howSteps } from "@/data/home-content"
import Reveal from "./Reveal"
import { StepVector } from "./HomeVectors"

export default function HowItWorksHome() {
  return (
    <section className="bg-[#F5F8FF] py-12 sm:py-16" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h2 id="how-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Get Your Fleet Operations Running in Three Steps.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Get started in minutes and run your daily fleet operations in one place.
            </p>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3 lg:col-span-9">
            {howSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.06} className="relative flex">
                <div className="flex w-full flex-col rounded-[18px] border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 font-heading text-sm font-bold text-white">
                      {step.step}
                    </span>
                    <StepVector step={step.step} />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#14213D]">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{step.text}</p>
                </div>
                {idx < howSteps.length - 1 && (
                  <span
                    className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-sm md:flex"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
