import type { ReactNode } from "react"
import { ArrowRight, CheckCircle2, MapPin, Star, Zap } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

type WorkflowStep = {
  number: string
  title: string
  description: string
  benefit: string
  benefitClass: string
  benefitIconClass: string
  illustrationAriaLabel: string
  renderIllustration: (size: "desktop" | "mobile") => ReactNode
}

function StepOneIllustration({ size }: { size: "desktop" | "mobile" }) {
  const box = size === "desktop" ? "h-[72px] w-[80px]" : "h-12 w-12"
  const waBox = size === "desktop" ? "h-11 w-11" : "h-7 w-7"
  const waIcon = size === "desktop" ? "h-6 w-6" : "h-4 w-4"
  const bubbleBox = size === "desktop" ? "h-10 w-11" : "h-6 w-7"

  return (
    <div className={`relative flex items-center justify-center ${box}`} aria-hidden="true">
      {/* Chat bubble */}
      <div
        className={`absolute right-0.5 top-2 flex flex-col justify-center gap-1 rounded-xl border border-blue-200/80 bg-gradient-to-br from-blue-50 to-sky-100/80 px-2 shadow-sm ${bubbleBox}`}
      >
        <span className="h-1 w-full rounded-full bg-blue-400/70" />
        <span className="h-1 w-3/4 rounded-full bg-blue-300/80" />
        {size === "desktop" && <span className="h-1 w-1/2 rounded-full bg-blue-300/60" />}
      </div>
      {/* WhatsApp circle */}
      <div
        className={`relative z-10 -translate-x-2.5 translate-y-1 flex items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#16A34A] text-white shadow-md shadow-emerald-500/25 ring-2 ring-white ${waBox}`}
      >
        <FaWhatsapp className={waIcon} />
      </div>
      {size === "desktop" && (
        <span className="absolute right-0 top-0.5 h-2 w-2 rounded-full bg-blue-400/60" />
      )}
    </div>
  )
}

function StepTwoIllustration({ size }: { size: "desktop" | "mobile" }) {
  const box = size === "desktop" ? "h-[72px] w-[80px]" : "h-12 w-12"
  const calBox = size === "desktop" ? "h-14 w-14" : "h-9 w-9"
  const checkBox = size === "desktop" ? "h-6 w-6" : "h-4 w-4"

  return (
    <div className={`relative flex items-center justify-center ${box}`} aria-hidden="true">
      <div
        className={`relative flex flex-col overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm ${calBox}`}
      >
        <div className="flex items-center justify-around bg-gradient-to-r from-[#2563EB] to-[#3B82F6] py-1">
          <span className="h-1.5 w-1 rounded-full bg-white/85" />
          <span className="h-1.5 w-1 rounded-full bg-white/85" />
        </div>
        <div className="grid flex-1 grid-cols-3 gap-1 p-1.5">
          <span className="rounded-[3px] bg-blue-100" />
          <span className="rounded-[3px] bg-blue-200/80" />
          <span className="rounded-[3px] bg-blue-100" />
          <span className="rounded-[3px] bg-blue-100" />
          <span className="rounded-[3px] bg-blue-500/25" />
          <span className="rounded-[3px] bg-blue-100" />
        </div>
      </div>
      <div
        className={`absolute bottom-1 right-1 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-md ring-2 ring-white ${checkBox}`}
      >
        <CheckCircle2 className={size === "desktop" ? "h-3.5 w-3.5" : "h-2.5 w-2.5"} />
      </div>
    </div>
  )
}

function StepThreeIllustration({ size }: { size: "desktop" | "mobile" }) {
  const box = size === "desktop" ? "h-[72px] w-[80px]" : "h-12 w-12"
  const phoneBox = size === "desktop" ? "h-16 w-11" : "h-11 w-8"

  return (
    <div className={`relative flex items-center justify-center ${box}`} aria-hidden="true">
      <div
        className={`relative flex flex-col items-center justify-between rounded-xl border-2 border-[#2563EB] bg-gradient-to-b from-blue-50 to-indigo-50/70 p-1.5 shadow-sm ${phoneBox}`}
      >
        <span className="h-1 w-4 rounded-full bg-blue-300" />
        <div className="flex flex-col items-center gap-0.5">
          <span
            className={`rounded-full bg-gradient-to-br from-[#2563EB] to-indigo-600 ${
              size === "desktop" ? "h-4 w-4" : "h-2.5 w-2.5"
            }`}
          />
          <span
            className={`rounded-t-full bg-blue-500/80 ${
              size === "desktop" ? "h-2.5 w-5" : "h-1.5 w-3.5"
            }`}
          />
        </div>
        <span className="h-1 w-3 rounded-full bg-blue-200" />
      </div>
      {size === "desktop" && (
        <span className="absolute right-1.5 top-2 h-2 w-2 rounded-full bg-violet-400/70" />
      )}
    </div>
  )
}

function StepFourIllustration({ size }: { size: "desktop" | "mobile" }) {
  const box = size === "desktop" ? "h-[72px] w-[80px]" : "h-12 w-12"
  const mapBox = size === "desktop" ? "h-[52px] w-16" : "h-9 w-11"

  return (
    <div className={`relative flex items-center justify-center ${box}`} aria-hidden="true">
      <div
        className={`relative overflow-hidden rounded-xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-sky-50 to-blue-50 shadow-sm ${mapBox}`}
      >
        {/* Subtle map grid & route */}
        <svg viewBox="0 0 64 52" className="h-full w-full" fill="none">
          <path d="M0 18H64M22 0V52M46 0V52" stroke="#CBD5E1" strokeOpacity="0.45" strokeWidth="1" />
          <path
            d="M12 40C20 38 22 25 32 23C40 21 44 16 48 12"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="12" cy="40" r="3" fill="#16A34A" />
        </svg>
      </div>
      <div
        className={`absolute -top-0.5 right-1.5 flex items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-md ring-2 ring-white ${
          size === "desktop" ? "h-7 w-7" : "h-5 w-5"
        }`}
      >
        <MapPin className={size === "desktop" ? "h-4 w-4" : "h-3 w-3"} />
      </div>
    </div>
  )
}

function StepFiveIllustration({ size }: { size: "desktop" | "mobile" }) {
  const box = size === "desktop" ? "h-[72px] w-[80px]" : "h-12 w-12"
  const cardBox = size === "desktop" ? "h-14 w-[68px] px-2 py-2" : "h-9 w-11 px-1 py-1"
  const starSize = size === "desktop" ? "h-2.5 w-2.5" : "h-2 w-2"

  return (
    <div className={`relative flex items-center justify-center ${box}`} aria-hidden="true">
      <div
        className={`flex flex-col justify-between rounded-xl border border-blue-200/80 bg-gradient-to-br from-white to-blue-50/70 shadow-sm ${cardBox}`}
      >
        <div className="flex items-center justify-center gap-0.5">
          {[0, 1, 2, 3, 4].map((idx) => (
            <Star
              key={idx}
              className={`${starSize} fill-amber-400 text-amber-400`}
            />
          ))}
        </div>
        <div className="space-y-1">
          <span className="block h-1 w-full rounded-full bg-blue-200/80" />
          <span className="block h-1 w-3/4 rounded-full bg-blue-200/60" />
        </div>
      </div>
      {size === "desktop" && (
        <span className="absolute right-0.5 top-1 h-2 w-2 rounded-full bg-amber-400/75" />
      )}
    </div>
  )
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Receive enquiries & create bookings",
    description: "Manage customer enquiries through WhatsApp and create bookings easily.",
    benefit: "Less manual coordination",
    benefitClass: "bg-emerald-50/90 text-emerald-800 border-emerald-200/75",
    benefitIconClass: "text-emerald-600",
    illustrationAriaLabel: "WhatsApp enquiry and booking message illustration",
    renderIllustration: (size) => <StepOneIllustration size={size} />,
  },
  {
    number: "02",
    title: "Plan trips & assign drivers",
    description: "Schedule trips, select vehicles and assign available drivers from one place.",
    benefit: "Organized operations",
    benefitClass: "bg-blue-50/90 text-blue-800 border-blue-200/75",
    benefitIconClass: "text-blue-600",
    illustrationAriaLabel: "Calendar with checkmark illustration",
    renderIllustration: (size) => <StepTwoIllustration size={size} />,
  },
  {
    number: "03",
    title: "Drivers manage trips on the app",
    description: "Drivers get trip assignments, navigate to destinations and update trip status.",
    benefit: "Connected drivers",
    benefitClass: "bg-violet-50/90 text-violet-800 border-violet-200/75",
    benefitIconClass: "text-violet-600",
    illustrationAriaLabel: "Smartphone with driver profile illustration",
    renderIllustration: (size) => <StepThreeIllustration size={size} />,
  },
  {
    number: "04",
    title: "Keep customers updated",
    description: "Share trip updates, driver notifications and live tracking links through WhatsApp.",
    benefit: "Better customer experience",
    benefitClass: "bg-amber-50/90 text-amber-800 border-amber-200/75",
    benefitIconClass: "text-amber-600",
    illustrationAriaLabel: "Map with location pin and route illustration",
    renderIllustration: (size) => <StepFourIllustration size={size} />,
  },
  {
    number: "05",
    title: "Complete trips & collect feedback",
    description: "Complete trips, maintain records and request customer reviews through WhatsApp.",
    benefit: "Build stronger relationships",
    benefitClass: "bg-emerald-50/90 text-emerald-800 border-emerald-200/75",
    benefitIconClass: "text-emerald-600",
    illustrationAriaLabel: "Customer review card with star rating illustration",
    renderIllustration: (size) => <StepFiveIllustration size={size} />,
  },
]

export default function HowDriveOpsWorksFlow() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-driveops-works-heading"
      className="relative overflow-x-clip border-y border-blue-900/60 py-10 sm:py-12 lg:py-12"
      style={{
        background: "linear-gradient(180deg, #09152E 0%, #0D1F42 52%, #0A1733 100%)",
      }}
    >
      {/* Subtle blue edge accents */}
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1640px] px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <header className="mx-auto mb-7 max-w-3xl text-center lg:mb-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200 shadow-sm">
            <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>HOW DRIVEOPS WORKS</span>
          </div>

          <h2
            id="how-driveops-works-heading"
            className="font-heading mt-3 text-[26px] font-bold leading-[1.2] tracking-[-0.015em] text-white sm:text-[34px] lg:text-[40px] xl:text-[42px]"
          >
            From enquiry to completed trip.{" "}
            <span className="text-[#60A5FA]">A simple, connected flow.</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-2xl text-[16px] font-medium leading-[1.5] tracking-normal text-blue-100/90 sm:text-[17px]">
            Manage your bookings, drivers, trips and customer updates in one place.
          </p>
        </header>

        {/* Desktop (5 equal columns with arrow connectors) & Tablet (2-col grid) */}
        <ol className="hidden md:grid md:grid-cols-2 md:gap-7 lg:grid-cols-5 lg:gap-8 xl:gap-10 2xl:gap-12">
          {WORKFLOW_STEPS.map((step, index) => {
            const isFifthOnTablet = index === WORKFLOW_STEPS.length - 1
            return (
              <li
                key={step.number}
                className={`relative flex ${
                  isFifthOnTablet
                    ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.875rem)] lg:col-span-1 lg:max-w-none"
                    : ""
                }`}
              >
                <article className="flex h-full w-full flex-col rounded-[22px] border border-blue-200/20 bg-white p-4 shadow-[0_12px_32px_-8px_rgba(2,6,23,0.45)] transition-shadow duration-200 hover:shadow-[0_16px_36px_-8px_rgba(2,6,23,0.55)] xl:p-5">
                  {/* Top row: Step badge + small illustration */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center justify-center rounded-full bg-[#3B82F6] px-2.5 py-0.5 text-[15px] font-bold leading-snug text-white shadow-sm">
                      {step.number}
                    </span>
                    <div
                      className="mx-auto pt-1"
                      role="img"
                      aria-label={step.illustrationAriaLabel}
                    >
                      {step.renderIllustration("desktop")}
                    </div>
                  </div>

                  {/* Title & description */}
                  <div className="mt-3 flex-1">
                    <h3 className="font-heading text-[19px] font-bold leading-[1.25] tracking-[-0.01em] text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] font-medium leading-[1.5] tracking-normal text-[#475569]">
                      {step.description}
                    </p>
                  </div>

                  {/* Benefit label */}
                  <div className="mt-4 pt-1">
                    <span
                      className={`inline-flex w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-tight xl:text-[11.5px] ${step.benefitClass}`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${step.benefitIconClass}`}
                        aria-hidden="true"
                      />
                      <span>{step.benefit}</span>
                    </span>
                  </div>
                </article>

                {/* Desktop connecting arrow between cards */}
                {index < WORKFLOW_STEPS.length - 1 && (
                  <div
                    className="pointer-events-none absolute -right-4 top-1/2 z-20 hidden -translate-y-1/2 translate-x-1/2 lg:flex xl:-right-5 2xl:-right-6"
                    aria-hidden="true"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-blue-200 bg-white text-[#2563EB] shadow-sm">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                )}
              </li>
            )
          })}
        </ol>

        {/* Mobile (390px–430px): Compact vertical progression */}
        <ol className="relative space-y-5 md:hidden">
          {/* Subtle vertical connecting line */}
          <div
            className="pointer-events-none absolute bottom-6 left-[18px] top-6 w-px bg-blue-400/35"
            aria-hidden="true"
          />

          {WORKFLOW_STEPS.map((step) => (
            <li key={step.number} className="relative flex items-start gap-3">
              {/* Left step progression badge */}
              <span className="relative z-10 mt-3.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0D1F42] bg-[#3B82F6] text-[15px] font-bold text-white shadow-sm">
                {step.number}
              </span>

              {/* Compact card */}
              <article className="min-w-0 flex-1 rounded-[20px] border border-blue-200/20 bg-white p-4 shadow-[0_10px_24px_-8px_rgba(2,6,23,0.4)]">
                <div className="flex items-center gap-3">
                  <div
                    className="shrink-0"
                    role="img"
                    aria-label={step.illustrationAriaLabel}
                  >
                    {step.renderIllustration("mobile")}
                  </div>
                  <h3 className="font-heading text-[19px] font-bold leading-[1.22] tracking-[-0.01em] text-[#0F172A]">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-2 text-[15px] font-medium leading-[1.5] tracking-normal text-[#475569]">
                  {step.description}
                </p>

                <div className="mt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-semibold leading-tight ${step.benefitClass}`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${step.benefitIconClass}`}
                      aria-hidden="true"
                    />
                    <span>{step.benefit}</span>
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
