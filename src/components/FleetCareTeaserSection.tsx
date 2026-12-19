import { Link } from "react-router-dom"
import {
  ArrowRight,
  Bell,
  Check,
  FileText,
  Fuel,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

const FLEET_CARE_IMAGE =
  "/images/features/vehicle-maintenance-dashboard.webp"

type Capability = {
  title: string
  description: string
  icon: LucideIcon
  iconBgClass: string
  iconColorClass: string
}

const CAPABILITIES: Capability[] = [
  {
    title: "Fuel logs",
    description: "Capture refuelling from drivers and ops.",
    icon: Fuel,
    iconBgClass: "bg-[#FEF3C7]/85",
    iconColorClass: "text-[#F59E0B]",
  },
  {
    title: "Maintenance",
    description: "Track jobs, logs, and due service.",
    icon: Wrench,
    iconBgClass: "bg-[#F5F3FF]",
    iconColorClass: "text-[#8B5CF6]",
  },
  {
    title: "Document vault",
    description: "Keep vehicle and driver documents together.",
    icon: FileText,
    iconBgClass: "bg-[#EFF6FF]",
    iconColorClass: "text-[#2563EB]",
  },
  {
    title: "Expiry alerts",
    description: "WhatsApp alerts when documents are due.",
    icon: Bell,
    iconBgClass: "bg-[#FFEDD5]/85",
    iconColorClass: "text-[#EA580C]",
  },
  {
    title: "Compliance",
    description: "Keep documents organized and follow up on expiry alerts.",
    icon: ShieldCheck,
    iconBgClass: "bg-[#ECFDF5]",
    iconColorClass: "text-[#10B981]",
  },
]

export default function FleetCareTeaserSection() {
  return (
    <section
      id="fleet-care"
      className="relative overflow-x-clip border-b border-slate-200/70 bg-white py-14 sm:py-16 lg:py-20"
      aria-label="Fleet care for fuel, maintenance, and compliance"
    >
      {/* Subtle radial accent behind the dashboard */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[radial-gradient(ellipse_58%_54%_at_28%_50%,rgba(37,99,235,0.06)_0%,rgba(56,189,248,0.04)_48%,transparent_74%)] lg:w-[56%]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,54fr)_minmax(0,46fr)] lg:gap-10 xl:gap-12">
          {/* LEFT COLUMN — Fleet Care dashboard illustration */}
          <div className="order-2 min-w-0 lg:order-1">
            <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_24px_60px_-18px_rgba(15,23,42,0.12)] sm:rounded-[24px] lg:max-w-none">
              <img
                src={FLEET_CARE_IMAGE}
                alt="DriveOps fleet care workspace for maintenance, fuel, and compliance documents"
                className="block h-auto w-full object-contain"
                loading="lazy"
                decoding="async"
                width={960}
                height={640}
              />
            </div>
          </div>

          {/* RIGHT COLUMN — Content & Capabilities */}
          <div className="order-1 min-w-0 lg:order-2">
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3.5 py-1.5 text-[#2563EB]">
              <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em]">
                FLEET CARE
              </span>
            </div>

            {/* Main heading */}
            <h2 className="font-heading mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.015em] text-[#0F172A] sm:text-[36px] lg:text-[44px] xl:text-[48px]">
              Keep the fleet ready
              <span className="mt-1 block text-[#2563EB]">
                for the next trip.
              </span>
            </h2>

            {/* Supporting description */}
            <p className="mt-4 max-w-[560px] text-[16px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[17px]">
              Fuel records, maintenance jobs, document vaulting, and expiry
              alerts—so your team can plan follow-up and keep vehicles ready.
            </p>

            {/* Capabilities */}
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
              {CAPABILITIES.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <div
                      className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl lg:h-14 lg:w-14 ${item.iconBgClass}`}
                    >
                      <Icon
                        className={`h-6 w-6 lg:h-7 lg:w-7 ${item.iconColorClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[18px] font-bold leading-snug tracking-[-0.01em] text-[#0F172A] sm:text-[19px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium leading-[1.5] tracking-normal text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>

            {/* Preserved CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/product/maintenance/"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700"
              >
                Explore Fleet Care
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/product/compliance/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-blue-700"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Compliance management
              </Link>
              <Link
                to="/product/fuel/"
                className="text-sm font-semibold text-[#2563EB] hover:text-blue-700"
              >
                Explore fuel logs →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
