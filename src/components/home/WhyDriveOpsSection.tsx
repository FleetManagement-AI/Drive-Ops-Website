import { whyPoints } from "@/data/home-content"
import Reveal from "./Reveal"

export default function WhyDriveOpsSection() {
  return (
    <section className="bg-[#F5F8FF] py-16 sm:py-20 lg:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 max-w-2xl">
          <p className="text-showcase-eyebrow mb-3 text-blue-600">Why DriveOps</p>
          <h2 id="why-heading" className="text-section-heading">
            Built to Make Fleet Operations Simpler.
          </h2>
        </Reveal>
        <div className="relative overflow-hidden rounded-[20px] border border-blue-100 bg-white">
          {whyPoints.map((point, index) => (
            <div
              key={point.title}
              className="grid gap-3 border-b border-slate-100 px-5 py-5 last:border-b-0 sm:grid-cols-[220px_1fr] sm:px-8"
            >
              <p className="font-heading text-sm font-bold text-blue-600">
                {String(index + 1).padStart(2, "0")} {point.title}
              </p>
              <p className="text-sm text-slate-600 sm:text-base">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
