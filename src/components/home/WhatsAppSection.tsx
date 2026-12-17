import { Link } from "react-router-dom"
import { ArrowRight, Check, CheckCheck, MessageCircle } from "lucide-react"
import Reveal from "./Reveal"

const points = [
  "Trip assignments and customer confirmations",
  "Live tracking links sent directly to customers",
  "Document and compliance expiry reminders",
  "Post-trip review and feedback requests",
]

export default function WhatsAppSection() {
  return (
    <section className="bg-white py-6 sm:py-8" aria-labelledby="whatsapp-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          <Reveal className="lg:col-span-6">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#16A34A]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 id="whatsapp-heading" className="font-heading text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
              Your Fleet Operations, Connected Through WhatsApp.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Keep your operations moving with automated WhatsApp notifications for drivers and customers.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                to="/product/notifications/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Explore WhatsApp operations
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-200 bg-[#F5F8FF] text-blue-600">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="relative flex justify-center lg:col-span-6">
            <div className="relative w-full max-w-[300px] overflow-hidden rounded-[26px] border-[6px] border-slate-900 bg-[#ECE5DD] shadow-[0_20px_50px_rgba(16,42,86,0.18)]">
              <div className="flex items-center gap-2.5 bg-[#075E54] px-4 py-3 text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold">
                  DO
                </div>
                <div>
                  <p className="text-xs font-bold">DriveOps</p>
                  <p className="text-[10px] text-emerald-100">Business Account</p>
                </div>
              </div>

              <div className="space-y-3 p-3.5">
                <div className="rounded-xl rounded-tl-none bg-white p-3 text-xs leading-relaxed text-[#14213D] shadow-sm">
                  <p className="font-semibold">Your trip is confirmed</p>
                  <p className="mt-1 text-slate-600">
                    Trip: <span className="font-semibold text-[#14213D]">TRP-4822</span>
                    <br />
                    Route: City Center → Airport
                    <br />
                    Driver: Assigned
                  </p>
                  <p className="mt-2 text-slate-600">
                    Track your trip live:
                    <br />
                    <span className="font-medium text-blue-600">https://driveops.link/TRP-4822</span>
                  </p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                    <span>10:24 AM</span>
                    <CheckCheck className="h-3 w-3 text-sky-500" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            <span
              className="absolute right-6 top-6 hidden h-11 w-11 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg sm:flex"
              aria-hidden="true"
            >
              <MessageCircle className="h-5 w-5" />
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
