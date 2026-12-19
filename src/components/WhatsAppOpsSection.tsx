import { Link } from "react-router-dom"
import {
  BarChart3,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  Layers,
  Megaphone,
  MessageCircle,
  Mountain,
  Send,
  Tag,
  Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { IconType } from "react-icons"
import { FaWhatsapp } from "react-icons/fa"

type WhatsAppFeature = {
  title: string
  description: string
  icon: LucideIcon | IconType
  cardBgClass: string
  iconWrapClass: string
  iconClass: string
}

const WHATSAPP_FEATURES: WhatsAppFeature[] = [
  {
    title: "Connect your own WhatsApp",
    description:
      "Use your existing WhatsApp Business account with DriveOps. No new number needed.",
    icon: FaWhatsapp,
    cardBgClass: "bg-[#ECFDF5]/95",
    iconWrapClass: "bg-[#DCFCE7]",
    iconClass: "text-[#16A34A]",
  },
  {
    title: "One inbox. Every conversation.",
    description:
      "Manage customer enquiries and messages from one centralized inbox.",
    icon: MessageCircle,
    cardBgClass: "bg-[#EFF6FF]/95",
    iconWrapClass: "bg-[#DBEAFE]",
    iconClass: "text-[#2563EB]",
  },
  {
    title: "Turn enquiries into bookings.",
    description:
      "Capture enquiries, follow up with customers and convert them into confirmed bookings.",
    icon: CalendarCheck,
    cardBgClass: "bg-[#EEF2FF]/95",
    iconWrapClass: "bg-[#E0E7FF]",
    iconClass: "text-indigo-600",
  },
  {
    title: "Keep customers informed.",
    description:
      "Send trip confirmations, driver assignment notifications and trip status updates via WhatsApp.",
    icon: CarFront,
    cardBgClass: "bg-[#E0F2FE]/80",
    iconWrapClass: "bg-[#BAE6FD]/70",
    iconClass: "text-[#1D4ED8]",
  },
  {
    title: "Campaigns and reviews.",
    description:
      "Run promotional campaigns, share offers and collect customer reviews after trips.",
    icon: Megaphone,
    cardBgClass: "bg-[#FFFBEB]/95",
    iconWrapClass: "bg-[#FEF3C7]",
    iconClass: "text-amber-600",
  },
]

const CAMPAIGN_LABELS = [
  {
    label: "Promotional offers",
    icon: Tag,
    iconWrapClass: "bg-[#DCFCE7] text-[#16A34A]",
  },
  {
    label: "Travel packages",
    icon: Mountain,
    iconWrapClass: "bg-[#EEF2FF] text-indigo-600",
  },
  {
    label: "Customer updates",
    icon: Megaphone,
    iconWrapClass: "bg-[#EFF6FF] text-[#2563EB]",
  },
] as const

export default function WhatsAppOpsSection() {
  return (
    <section
      id="whatsapp"
      className="relative overflow-x-clip border-b border-blue-200/60 py-8 sm:py-10 lg:py-9"
      style={{
        background:
          "linear-gradient(155deg, #F0F7FF 0%, #E6F4FF 48%, #DCEEFF 100%)",
      }}
      aria-label="WhatsApp Operations and Campaigns"
    >
      {/* Subtle radial blue glow behind the right-column illustration only */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%] bg-[radial-gradient(ellipse_62%_56%_at_56%_44%,rgba(37,99,235,0.14)_0%,rgba(56,189,248,0.1)_42%,transparent_74%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* MAIN WHATSAPP SHOWCASE (40% Left / 60% Right on desktop) */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-4 xl:gap-6">
          {/* LEFT COLUMN — WHATSAPP FEATURES */}
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/90 bg-white/90 px-3 py-1 shadow-[0_2px_8px_-4px_rgba(16,42,86,0.08)]">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                <FaWhatsapp className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#102A56]">
                WHATSAPP OPERATIONS
              </span>
            </div>

            <h2 className="font-heading mt-2.5 text-[30px] font-bold leading-[1.2] tracking-[-0.015em] text-[#102A56] sm:text-[36px] lg:text-[42px] xl:text-[44px]">
              Your WhatsApp. Your customers.{" "}
              <span className="block bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#0891B2] bg-clip-text text-transparent">
                Your entire fleet business.
              </span>
            </h2>

            <p className="mt-2.5 max-w-[490px] text-[15.5px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[17px]">
              Connect your own WhatsApp Business account and manage
              conversations, enquiries, bookings, trip updates, reviews and
              promotions — directly from DriveOps.
            </p>

            {/* Five uniform borderless feature cards with distinct light backgrounds */}
            <div className="mt-3.5 grid grid-cols-1 gap-2">
              {WHATSAPP_FEATURES.map((feature) => {
                const Icon = feature.icon
                return (
                  <div
                    key={feature.title}
                    className={`flex min-h-[68px] w-full items-center gap-3.5 rounded-xl px-3.5 py-2.5 ${feature.cardBgClass}`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${feature.iconWrapClass}`}
                    >
                      <Icon
                        className={`h-5 w-5 ${feature.iconClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[16px] font-bold leading-snug tracking-[-0.01em] text-[#102A56] sm:text-[19px]">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[14.5px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[15px]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* RIGHT COLUMN — DOMINANT PRODUCT ILLUSTRATION */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="w-full lg:w-[108%] lg:-mr-6 xl:w-[112%] xl:-mr-10">
              <img
                src="/images/features/whatsapp_features.webp"
                alt="DriveOps WhatsApp Inbox dashboard showing customer conversations, trip update notification, booking confirmation card, and customer review request card"
                width={1536}
                height={1024}
                className="block h-auto w-full max-w-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* WHATSAPP CAMPAIGNS — 3-COLUMN MARKETING PREVIEW PANEL */}
        <div
          className="relative mt-6 overflow-hidden rounded-[20px] border border-blue-200/80 bg-white/85 px-4 pt-5 pb-4 shadow-[0_12px_36px_-14px_rgba(16,42,86,0.1)] backdrop-blur-sm sm:px-6 sm:pt-6 sm:pb-5 lg:mt-6 lg:px-8 lg:py-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,247,255,0.92) 55%, rgba(230,244,255,0.95) 100%)",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:grid-cols-[minmax(0,30fr)_minmax(0,42fr)_minmax(0,28fr)] lg:gap-6">
            {/* LEFT (30%) — Campaign Introduction */}
            <div className="min-w-0 md:col-span-2 lg:col-span-1 lg:py-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/90 bg-white px-3 py-1 shadow-[0_2px_8px_-4px_rgba(16,42,86,0.06)]">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                  <FaWhatsapp className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#102A56]">
                  WHATSAPP CAMPAIGNS
                </span>
              </div>

              <h3 className="font-manrope mt-2.5 text-[24px] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#102A56] sm:text-[26px] xl:text-[28px]">
                Reach your customers.{" "}
                <span className="block bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] bg-clip-text text-transparent">
                  Bring them back.
                </span>
              </h3>

              <p className="mt-2 text-[13px] font-normal leading-[1.5] text-[#475569]">
                Share travel offers, seasonal promotions, special packages and
                business updates directly through your connected WhatsApp
                Business account.
              </p>

              <div className="mt-3.5 grid grid-cols-3 gap-2">
                {CAMPAIGN_LABELS.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-xl border border-blue-100/90 bg-white/95 px-2.5 py-2 shadow-[0_2px_10px_-6px_rgba(16,42,86,0.08)]"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${item.iconWrapClass}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-semibold leading-tight text-[#102A56]">
                        {item.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* CENTER (42%) — WhatsApp Promotional Message Phone Preview */}
            <div className="relative flex items-end justify-center self-end pt-1 lg:pt-4">
              <div className="relative w-full max-w-[270px] sm:max-w-[290px] lg:max-w-[305px]">
                <img
                  src="/images/features/whatsapp_campaign_phone_message.webp"
                  alt="WhatsApp promotional campaign preview from DriveOps Travel showing Explore Kerala with us travel banner, holiday packages message, and View Packages button"
                  width={1086}
                  height={1448}
                  className="block h-auto w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* RIGHT (28%) — Campaign Overview Summary Card */}
            <div className="min-w-0 lg:py-5">
              <div className="rounded-[18px] border border-blue-100 bg-white p-4 shadow-[0_10px_28px_-10px_rgba(16,42,86,0.1)]">
                <div className="flex items-center justify-between gap-2 pb-2.5">
                  <div className="flex items-center gap-2">
                    <BarChart3
                      className="h-4 w-4 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span className="font-manrope text-[15px] font-extrabold text-[#102A56]">
                      Campaign Overview
                    </span>
                  </div>
                  <span className="text-[10.5px] font-medium text-[#475569]">
                    Illustrative
                  </span>
                </div>

                <div className="divide-y divide-slate-100 border-t border-slate-100 text-[12.5px]">
                  <div className="flex items-center justify-between gap-2 py-2">
                    <span className="inline-flex items-center gap-1.5 text-[#475569]">
                      <Megaphone
                        className="h-3.5 w-3.5 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      Campaign
                    </span>
                    <span className="font-semibold text-[#102A56]">
                      Kerala Holiday Offers
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-2">
                    <span className="inline-flex items-center gap-1.5 text-[#475569]">
                      <Users
                        className="h-3.5 w-3.5 text-slate-500"
                        aria-hidden="true"
                      />
                      Audience
                    </span>
                    <span className="font-semibold text-[#102A56]">
                      Selected customers
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-2">
                    <span className="inline-flex items-center gap-1.5 text-[#475569]">
                      <FaWhatsapp
                        className="h-3.5 w-3.5 text-[#16A34A]"
                        aria-hidden="true"
                      />
                      Channel
                    </span>
                    <span className="font-semibold text-[#102A56]">
                      WhatsApp
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-2">
                    <span className="inline-flex items-center gap-1.5 text-[#475569]">
                      <Layers
                        className="h-3.5 w-3.5 text-slate-500"
                        aria-hidden="true"
                      />
                      Status
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Ready to send
                    </span>
                  </div>
                </div>

                <Link
                  to="/contact/"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.5)] transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Create Campaign</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
