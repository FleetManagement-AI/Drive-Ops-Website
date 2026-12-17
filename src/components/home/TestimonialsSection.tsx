import { testimonials, testimonialsEmptyState } from "@/data/testimonials"
import Reveal from "./Reveal"

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-12 sm:py-16" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="rounded-[24px] border border-slate-200/80 bg-[#F8FAFF] p-6 sm:p-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-showcase-eyebrow mb-2 text-blue-600">Customers</p>
            <h2 id="testimonials-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Trusted by Fleet Businesses.
            </h2>
            {testimonials.length === 0 ? (
              <p className="mt-3 text-sm text-slate-600 sm:text-base">{testimonialsEmptyState}</p>
            ) : (
              <div className="-mx-4 mt-8 flex snap-x gap-4 overflow-x-auto px-4">
                {testimonials.map((item) => (
                  <article
                    key={`${item.name}-${item.business}`}
                    className="w-[85%] shrink-0 snap-start rounded-[16px] border border-slate-200 bg-white p-5 text-left sm:w-80"
                  >
                    <p className="text-sm text-slate-600">“{item.quote}”</p>
                    <p className="mt-4 font-heading text-sm font-bold text-[#14213D]">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.business}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
