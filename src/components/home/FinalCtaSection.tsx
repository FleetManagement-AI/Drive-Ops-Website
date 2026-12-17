import { Link } from "react-router-dom"
import { ArrowRight, Calendar } from "lucide-react"
import { siteConfig } from "@/config/site"
import {
  DriverAvatarPortrait,
  SkylineBackdrop,
  VectorSedan,
  VectorTourBus,
} from "./HomeVectors"

export default function FinalCtaSection() {
  return (
    <section id="cta" className="bg-[#F5F8FF] pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1D4ED8] px-6 py-10 text-white shadow-lg sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:px-12 lg:py-12">
          <SkylineBackdrop tone="dark" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full" />

          <div className="relative z-10 hidden items-end gap-2 lg:flex">
            <DriverAvatarPortrait className="h-24 w-24 shrink-0" />
            <div className="flex items-end -space-x-4">
              <VectorSedan className="h-14 w-28" />
              <VectorTourBus className="h-16 w-36" />
            </div>
          </div>

          <div className="relative z-10 max-w-xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Ready to Run Your Fleet Smarter?
            </h2>
            <p className="mt-3 text-sm text-blue-100 sm:text-base">
              Bring your trips, drivers, vehicles and customer communication together with DriveOps.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={siteConfig.signupUrl}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] bg-white px-6 text-sm font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-50"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact/"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[14px] border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
