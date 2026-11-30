import FAQList from "@/components/FAQList"
import React, { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { HelpCircle, Mail } from "lucide-react"

export type HomepageFaq = {
  q: string
  a: string
}

export const HOMEPAGE_FAQS: HomepageFaq[] = [
  {
    q: "What is DriveOps?",
    a: "DriveOps is a fleet operations platform that helps operators plan trips, assign drivers and vehicles, run a Driver App, track live fleet location from driver GPS, manage fuel, maintenance, and compliance documents, communicate on WhatsApp, collect reviews, and run self-drive rentals.",
  },
  {
    q: "Who is DriveOps for?",
    a: "Fleet owners, fleet managers, dispatchers, operations teams, drivers, and rental desks—especially passenger transport and mixed fleets that also offer self-drive rentals.",
  },
  {
    q: "Can DriveOps manage recurring trips?",
    a: "Yes. You can create recurring schedules with daily, weekly, or monthly recurrence. DriveOps materializes upcoming trip instances automatically so dispatch can assign them.",
  },
  {
    q: "Can I assign drivers and vehicles?",
    a: "Yes. Dispatch supports candidate review, conflict-aware allocation, reassignment workflows, and driver accept/reject—via the Driver App and WhatsApp assignment actions.",
  },
  {
    q: "Does DriveOps have a Driver App?",
    a: "Yes. Drivers can log in (password or WhatsApp OTP), go on/off duty, see assigned trips, accept or reject, navigate, start and complete trips, submit trip sheets, log fuel, report vehicle issues, and receive push notifications. The app supports English, Malayalam, and Hindi.",
  },
  {
    q: "Can drivers receive WhatsApp assignments?",
    a: "Yes. After allocation, drivers can receive WhatsApp assignment messages with Accept / Reject actions, in addition to Driver App notifications.",
  },
  {
    q: "Can I track active vehicles?",
    a: "Yes. The ops live fleet map shows vehicle locations from Driver App GPS while drivers are on duty. Location updates combine periodic snapshots with live WebSocket events—not a hardware telematics box.",
  },
  {
    q: "Can customers track their trips?",
    a: "Yes. Customers can open a secure public tracking link for a trip. They do not need a DriveOps account.",
  },
  {
    q: "Does DriveOps support rentals?",
    a: "Yes. Self-drive rental vehicles support availability, calendar, hold/confirm, handover, return, settlement, and manual payment recording (cash, UPI, card, bank transfer, or other). Online payment gateways and automated invoicing are not included today.",
  },
  {
    q: "Can I manage fuel, maintenance, and compliance?",
    a: "Yes. Fuel logs capture quantity, price, odometer, receipts, and associations. Maintenance jobs support start/complete/cancel with due scans. Compliance provides a document vault, expiry tracking, and alerts. OCR field extraction is optional and depends on configuration.",
  },
  {
    q: "Does DriveOps support customer reviews?",
    a: "Yes. After trips, you can send WhatsApp review requests and collect inbound feedback into the ops inbox. DriveOps is not a Google Business review automation product.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. You can start from the free trial signup link. Trial length follows the selected plan (commonly 30 days). Plans also include a Free tier for small fleets so you can test the core trip and dispatch workflow.",
  },
  {
    q: "What happens when a plan or trial expires?",
    a: "Plans include vehicle, driver, and ops-user limits. When a trial or subscription expires, teams typically keep read access to existing data while create and edit actions are restricted until the plan is renewed—confirm details during signup or with sales.",
  },
]

export default function FAQSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <section id="faq" className="section-showcase bg-white border-b border-slate-200/70 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-14"
        >
          <div className="text-showcase-eyebrow inline-flex items-center gap-2 text-blue-700 bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 rounded-full mb-5">
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-showcase-h1 text-slate-900 mb-5">
            Straight answers about <span className="gradient-text">what DriveOps does today.</span>
          </h2>
          <p className="text-showcase-desc mx-auto text-slate-600">
            Learn about trips, dispatch, the Driver App, live tracking, compliance management, fuel logs and customer feedback.
          </p>
        </motion.div>

        <FAQList faqs={HOMEPAGE_FAQS} />

        <div className="mt-12 text-center p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-heading font-bold text-sm text-slate-900">
              Have a specific question about your fleet?
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Tell us how you run trips today and we will map it to DriveOps.
            </p>
          </div>
          <a
            href="/contact/"
            className="px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-700 shadow-2xs hover:text-blue-600 transition-all shrink-0 flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact us</span>
          </a>
        </div>
      </div>
    </section>
  )
}
