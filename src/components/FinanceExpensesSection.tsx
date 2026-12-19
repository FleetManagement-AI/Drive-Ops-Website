import {
  Car,
  ChartColumn,
  Coins,
  Fuel,
  Users,
  Wrench,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

const FINANCE_DASHBOARD_IMAGE = "/images/features/finance-expenses-dashboard.webp"

type FinanceFeature = {
  title: string
  description: string
  icon: LucideIcon
  iconBgClass: string
  iconColorClass: string
}

const FINANCE_FEATURES: FinanceFeature[] = [
  {
    title: "Fuel Management",
    description: "Record fuel refills and track expenses.",
    icon: Fuel,
    iconBgClass: "bg-[#FEF3C7]/85",
    iconColorClass: "text-[#F59E0B]",
  },
  {
    title: "Maintenance Costs",
    description: "Log vehicle service and repair expenses.",
    icon: Wrench,
    iconBgClass: "bg-[#EFF6FF]",
    iconColorClass: "text-[#2563EB]",
  },
  {
    title: "Rental Settlements",
    description: "Manage rental charges and settlement records.",
    icon: Car,
    iconBgClass: "bg-[#ECFDF5]",
    iconColorClass: "text-[#10B981]",
  },
  {
    title: "Driver Payroll",
    description: "Handle driver payroll and allowance records.",
    icon: Users,
    iconBgClass: "bg-[#F5F3FF]",
    iconColorClass: "text-[#8B5CF6]",
  },
  {
    title: "Operational Visibility",
    description: "Get a clear view of available operational records.",
    icon: ChartColumn,
    iconBgClass: "bg-[#EFF6FF]",
    iconColorClass: "text-[#2563EB]",
  },
]

export default function FinanceExpensesSection() {
  return (
    <section
      id="finance-expenses"
      className="relative overflow-x-clip border-b border-blue-200/60 py-14 sm:py-16"
      style={{
        background:
          "linear-gradient(155deg, #F0F7FF 0%, #EFF6FF 45%, #FFFFFF 100%)",
      }}
      aria-label="Finance and Expenses"
    >
      {/* Subtle radial glow behind the dashboard */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full bg-[radial-gradient(ellipse_62%_58%_at_64%_50%,rgba(37,99,235,0.10)_0%,rgba(56,189,248,0.06)_46%,transparent_74%)] lg:w-[66%]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] md:gap-6 lg:grid-cols-[minmax(0,36fr)_minmax(0,64fr)] lg:gap-8 xl:gap-10">
          {/* LEFT CONTENT — ~36% ON DESKTOP */}
          <div className="min-w-0">
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3.5 py-1.5 text-[#2563EB]">
              <Coins className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em]">
                FINANCE &amp; EXPENSES
              </span>
            </div>

            {/* Main heading */}
            <h2 className="font-heading mt-4 text-[32px] font-bold leading-[1.2] tracking-[-0.015em] text-[#0F172A] sm:text-[38px] md:text-[36px] lg:text-[46px] xl:text-[48px]">
              Know where your
              <span className="mt-0.5 block text-[#2563EB]">
                fleet money{" "}
                <span className="relative inline-block">
                  goes.
                  <svg
                    viewBox="0 0 132 10"
                    className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7.5C34 2.5 96 2 130 6.5"
                      stroke="#2563EB"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-[490px] text-[16px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[17px]">
              Keep track of operational expenses, fuel records, rental charges
              and driver payroll from one platform.
            </p>

            {/* Five compact feature rows */}
            <ul className="mt-6 space-y-4">
              {FINANCE_FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <li key={feature.title} className="flex items-center gap-4">
                    <div
                      className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl lg:h-16 lg:w-16 ${feature.iconBgClass}`}
                    >
                      <Icon
                        className={`h-6 w-6 lg:h-7 lg:w-7 ${feature.iconColorClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[18px] font-bold leading-snug tracking-[-0.01em] text-[#0F172A] sm:text-[19px]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-[15px] font-medium leading-[1.5] tracking-normal text-[#475569]">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* RIGHT SIDE — ~64% ON DESKTOP */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[20px] border border-blue-200/80 bg-white shadow-[0_24px_60px_-18px_rgba(15,23,42,0.14)] sm:rounded-[24px]">
              <img
                src={FINANCE_DASHBOARD_IMAGE}
                alt="DriveOps Finance and Expenses dashboard showing illustrative sample figures for fuel expenses, maintenance, rental income, payroll, expense trend, breakdown, recent transactions, and quick actions"
                className="block h-auto w-full object-contain"
                loading="lazy"
                decoding="async"
                width={1536}
                height={857}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
