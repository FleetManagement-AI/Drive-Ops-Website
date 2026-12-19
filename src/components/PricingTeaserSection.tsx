import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  Building2,
  Car,
  Check,
  KeyRound,
  Layers,
  MessageSquare,
  Route,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Wrench,
  Zap,
} from "lucide-react"
import { siteConfig } from "@/config/site"
import { FaWhatsapp } from "react-icons/fa"

interface ApiPlanLimit {
  maxVehicles: number
  maxDrivers: number
  maxUsers?: number | null
}

interface ApiPlan {
  id: string
  name: string
  price: string
  billingCycle: string
  trialPeriodDays?: number
  isActive?: boolean
  limits: ApiPlanLimit
}

const SIGNUP_URL = siteConfig.signupUrl

const FALLBACK_PLANS: ApiPlan[] = [
  {
    id: "f1a65a31-f78b-40ea-af10-63b649f33b50",
    name: "Free",
    price: "0.00",
    billingCycle: "monthly",
    trialPeriodDays: 30,
    isActive: true,
    limits: { maxVehicles: 10, maxDrivers: 10, maxUsers: null },
  },
  {
    id: "08d247fb-2a6e-43f8-b86a-a4af3a2f1a26",
    name: "Basic",
    price: "999.00",
    billingCycle: "monthly",
    trialPeriodDays: 0,
    isActive: true,
    limits: { maxVehicles: 10, maxDrivers: 10, maxUsers: null },
  },
  {
    id: "652873c4-aed5-47d8-b352-f395649b73e1",
    name: "Professional",
    price: "2499.00",
    billingCycle: "monthly",
    trialPeriodDays: 0,
    isActive: true,
    limits: { maxVehicles: 30, maxDrivers: 30, maxUsers: null },
  },
  {
    id: "b2f95d1b-58b9-4b4f-a1b7-f387f16ce94d",
    name: "Enterprise",
    price: "5999.00",
    billingCycle: "monthly",
    trialPeriodDays: 0,
    isActive: true,
    limits: { maxVehicles: 1000, maxDrivers: 1000, maxUsers: null },
  },
]

const SHARED_CAPABILITIES = [
  { label: "Fleet Management", icon: Car },
  { label: "Trips & Dispatch", icon: Route },
  { label: "Driver App", icon: Smartphone },
  { label: "WhatsApp Operations", icon: FaWhatsapp },
  { label: "Rental Management", icon: KeyRound },
  { label: "Finance & Expenses", icon: Wallet },
  { label: "Maintenance & Compliance", icon: Wrench },
] as const

function formatPrice(priceStr: string): string {
  const n = parseFloat(priceStr)
  if (Number.isNaN(n) || n === 0) return "₹0"
  return `₹${n.toLocaleString("en-IN")}`
}

function getVehicleCountDisplay(maxVehicles: number): {
  value: string
  label: string
} {
  if (maxVehicles >= 1000) {
    return { value: "Unlimited", label: "VEHICLES INCLUDED" }
  }
  return {
    value: String(maxVehicles),
    label: maxVehicles === 1 ? "VEHICLE INCLUDED" : "VEHICLES INCLUDED",
  }
}

function getCtaLabel(name: string): string {
  switch (name.toLowerCase()) {
    case "free":
      return "Start Free"
    case "basic":
      return "Choose Basic"
    case "professional":
      return "Choose Professional"
    case "enterprise":
      return "Contact Sales"
    default:
      return `Choose ${name}`
  }
}

function getPlanIcon(name: string) {
  switch (name.toLowerCase()) {
    case "free":
      return Sparkles
    case "basic":
      return ShieldCheck
    case "professional":
      return Zap
    case "enterprise":
      return Building2
    default:
      return Layers
  }
}

export default function PricingTeaserSection() {
  const [plans, setPlans] = useState<ApiPlan[]>(FALLBACK_PLANS)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const res = await fetch("https://api.driveopsfleet.com/plans")
        if (!res.ok) return
        const json = await res.json()
        if (!cancelled && Array.isArray(json?.data) && json.data.length > 0) {
          const activePlans = json.data.filter(
            (p: ApiPlan) => p.isActive !== false
          )
          if (activePlans.length > 0) {
            setPlans(activePlans)
          }
        }
      } catch {
        /* keep fallback plans */
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  const monthlyPlans = useMemo(() => {
    const monthly = plans.filter((p) =>
      p.billingCycle.toLowerCase().startsWith("month")
    )
    return (monthly.length > 0 ? monthly : plans).slice(0, 4)
  }, [plans])

  const freePlanWithTrial = useMemo(
    () =>
      monthlyPlans.find(
        (p) =>
          p.name.toLowerCase() === "free" &&
          typeof p.trialPeriodDays === "number" &&
          p.trialPeriodDays > 0
      ),
    [monthlyPlans]
  )

  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-[#F3F8FF] to-white py-14 sm:py-16 lg:py-20"
    >
      {/* Soft decorative background shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[760px] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.05] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
            PRICING
          </p>

          <h2 className="font-manrope mt-3 text-3xl font-extrabold tracking-tight text-[#102A56] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            Pricing that{" "}
            <span className="text-[#2563EB]">grows with your fleet</span>.
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            One complete platform for every plan. Choose the vehicle capacity
            that matches your business.
          </p>
        </div>

        {/* 4 Pricing Cards: 2 cols mobile & tablet, 4 cols desktop */}
        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-11 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {monthlyPlans.map((plan) => {
            const key = plan.name.toLowerCase()
            const isFree = key === "free"
            const isProfessional = key === "professional"
            const isEnterprise = key === "enterprise"

            const vehicle = getVehicleCountDisplay(plan.limits.maxVehicles)
            const ctaLabel = getCtaLabel(plan.name)
            const Icon = getPlanIcon(plan.name)
            const hasTrial =
              typeof plan.trialPeriodDays === "number" &&
              plan.trialPeriodDays > 0

            const cardClasses = isProfessional
              ? "border border-[#2563EB] bg-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.22)]"
              : "border border-slate-200/85 bg-white shadow-[0_2px_10px_-4px_rgba(16,42,86,0.06)] hover:border-blue-200"

            const ctaClasses = isProfessional
              ? "bg-[#2563EB] text-white shadow-sm hover:bg-blue-700"
              : isFree
                ? "bg-[#102A56] text-white hover:bg-[#102A56]/90"
                : "border border-slate-300 bg-white text-[#102A56] hover:border-[#2563EB] hover:text-[#2563EB]"

            return (
              <article
                key={plan.id}
                className={`relative flex h-full flex-col rounded-2xl p-3.5 transition-colors duration-200 sm:p-6 ${cardClasses}`}
              >
                {isProfessional && (
                  <span className="absolute -top-2.5 right-3 rounded-full bg-[#2563EB] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm sm:right-5 sm:px-3 sm:text-[10px]">
                    MOST POPULAR
                  </span>
                )}

                {/* Plan Icon & Name */}
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${isProfessional
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#EFF6FF] text-[#2563EB]"
                      }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-manrope text-base font-bold text-[#102A56] sm:text-lg">
                    {plan.name}
                  </h3>
                </div>

                {/* Price */}
                <div className="mt-4 flex flex-wrap items-baseline gap-1 sm:mt-5 sm:gap-1.5">
                  <span className="font-manrope text-2xl font-extrabold tracking-tight text-[#102A56] sm:text-[2.15rem]">
                    {formatPrice(plan.price)}
                  </span>
                  <span className="text-xs font-medium text-slate-500 sm:text-sm">
                    / month
                  </span>
                </div>

                {/* Prominent Typographic Vehicle Limit (no nested box) */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-manrope text-2xl font-extrabold leading-none tracking-tight text-[#2563EB] sm:text-[1.75rem]">
                    {vehicle.value}
                  </p>
                  <span className="mt-1.5 inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#102A56]">
                    {vehicle.label}
                  </span>
                </div>

                {/* Compact Equal-Feature Indicator */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Check
                      className="h-4 w-4 shrink-0 text-[#2563EB]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>All features included</span>
                  </div>

                  {hasTrial && (
                    <p className="pl-6 text-xs font-medium text-[#2563EB]">
                      Includes {plan.trialPeriodDays}-day free trial
                    </p>
                  )}
                </div>

                {/* CTA Button anchored at bottom */}
                <div className="mt-auto pt-6">
                  {isEnterprise ? (
                    <Link
                      to="/contact/"
                      className={`inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${ctaClasses}`}
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={SIGNUP_URL}
                      className={`inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${ctaClasses}`}
                    >
                      <span>{ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Shared Features Strip */}
        <div className="mt-8 rounded-2xl bg-[#EFF6FF]/75 px-5 py-5 sm:mt-10 sm:px-8 sm:py-6">
          <div className="text-center">
            <h3 className="font-manrope text-base font-bold text-[#102A56] sm:text-lg">
              Everything included. In every plan.
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              The complete DriveOps platform is available across all plans.
              Only your vehicle capacity changes.
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 sm:mt-5">
            {SHARED_CAPABILITIES.map(({ label, icon: CapIcon }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 text-xs font-medium text-[#102A56] sm:text-[13px]"
              >
                <CapIcon
                  className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Trial & Billing Clarity Footer */}
        <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
          {freePlanWithTrial
            ? `The Free plan includes a ${freePlanWithTrial.trialPeriodDays}-day free trial. Paid plans begin directly on subscription.`
            : "Paid plans begin directly on subscription."}{" "}
          Prices in INR (GST applicable). Third-party service charges (such as
          WhatsApp messaging fees) may apply separately.
        </p>
      </div>
    </section>
  )
}
