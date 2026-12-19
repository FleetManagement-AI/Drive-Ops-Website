import { useState } from "react"
import { Link } from "react-router-dom"
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Bell,
  CalendarDays,
  CarFront,
  CreditCard,
  Globe,
  Headphones,
  HelpCircle,
  Inbox,
  KeyRound,
  Layers,
  MapPin,
  Megaphone,
  Minus,
  Plus,
  Rocket,
  Route,
  ShieldCheck,
  Smartphone,
  Star,
  Upload,
  Wallet,
  WifiOff,
  Wrench,
} from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import {
  FAQ_CATEGORIES,
  type CategorizedFaqItem,
  type FaqCategoryId,
} from "@/data/homepage-faqs"

const FAQ_ILLUSTRATION_IMAGE = "/images/features/faq-illustration.webp"
const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=919778136286&text=${encodeURIComponent(
  "Hello DriveOps Team, I have a few questions about DriveOps for my fleet."
)}`

function QuestionIcon({ iconKey }: { iconKey: CategorizedFaqItem["iconKey"] }) {
  const cls = "h-[18px] w-[18px] shrink-0"
  switch (iconKey) {
    case "whatsapp":
      return <FaWhatsapp className={`${cls} text-[#16A34A]`} aria-hidden="true" />
    case "layers":
      return <Layers className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "car":
      return <CarFront className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "map-pin":
      return <MapPin className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "smartphone":
      return <Smartphone className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "route":
      return <Route className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "rocket":
      return <Rocket className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "upload":
      return <Upload className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "badge-check":
      return <BadgeCheck className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "credit-card":
      return <CreditCard className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "headphones":
      return <Headphones className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "calendar":
      return <CalendarDays className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "wrench":
      return <Wrench className={`${cls} text-[#8B5CF6]`} aria-hidden="true" />
    case "shield":
      return <ShieldCheck className={`${cls} text-[#10B981]`} aria-hidden="true" />
    case "globe":
      return <Globe className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "wifi-off":
      return <WifiOff className={`${cls} text-[#F59E0B]`} aria-hidden="true" />
    case "inbox":
      return <Inbox className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "megaphone":
      return <Megaphone className={`${cls} text-[#2563EB]`} aria-hidden="true" />
    case "star":
      return <Star className={`${cls} text-[#F59E0B]`} aria-hidden="true" />
    case "key":
      return <KeyRound className={`${cls} text-[#8B5CF6]`} aria-hidden="true" />
    case "wallet":
      return <Wallet className={`${cls} text-[#F59E0B]`} aria-hidden="true" />
    case "bell":
      return <Bell className={`${cls} text-[#EA580C]`} aria-hidden="true" />
    case "alert":
      return <AlertTriangle className={`${cls} text-[#EA580C]`} aria-hidden="true" />
  }
}

export default function ReviewManagementTeaser() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("general")
  const [openId, setOpenId] = useState<string | null>("q1")

  const currentCategory =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategory) ?? FAQ_CATEGORIES[0]

  const handleCategoryChange = (categoryId: FaqCategoryId) => {
    setActiveCategory(categoryId)
    const nextCat = FAQ_CATEGORIES.find((cat) => cat.id === categoryId)
    setOpenId(nextCat?.items[0]?.id ?? null)
  }

  return (
    <section
      id="faq"
      className="relative overflow-x-clip border-b border-blue-100/80 py-[52px] sm:py-[60px] lg:py-[70px]"
      style={{
        background:
          "linear-gradient(180deg, #F5F9FF 0%, #F8FBFF 55%, #FFFFFF 100%)",
      }}
      aria-labelledby="homepage-faq-heading"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <header className="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3.5 py-1.5 text-[#2563EB]">
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.1em]">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>

          <h2
            id="homepage-faq-heading"
            className="font-heading mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.015em] text-[#102A56] sm:text-[34px] lg:text-[42px] xl:text-[46px]"
          >
            Everything you need to know about{" "}
            <span className="relative inline-block text-[#2563EB]">
              DriveOps.
              <svg
                viewBox="0 0 180 10"
                className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7.5C48 2.5 128 2 178 6.5"
                  stroke="#2563EB"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-3 text-[16px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[17px]">
            Quick answers to help you understand how DriveOps fits your fleet
            operations.
          </p>
        </header>

        {/* Two-column Desktop Layout (~30% Left Illustration / ~70% Right FAQ Accordion) */}
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,30fr)_minmax(0,70fr)] lg:gap-10 xl:gap-12">
          {/* LEFT SIDE — FAQ Illustration (hidden on mobile to keep height compact) */}
          <div className="hidden lg:block min-w-0">
            <img
              src={FAQ_ILLUSTRATION_IMAGE}
              alt="DriveOps FAQ illustration featuring fleet operations checklist, question bubble, and laptop with DriveOps logo"
              className="mx-auto block h-auto w-full max-w-[420px] object-contain"
              loading="lazy"
              decoding="async"
              width={1401}
              height={1123}
            />
          </div>

          {/* RIGHT SIDE — Category Filter Tabs + 2-Column Accordion + Bottom CTA */}
          <div className="min-w-0">
            {/* Category Tabs (horizontally scrollable on mobile) */}
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="mb-5 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible lg:pb-0"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isActive
                        ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/20"
                        : "border-blue-100 bg-white text-[#475569] hover:border-blue-200 hover:bg-[#EFF6FF] hover:text-[#102A56]"
                    }`}
                  >
                    {category.label}
                  </button>
                )
              })}
            </div>

            {/* Accordion Grid (2 columns on desktop, 1 column on mobile) */}
            <div
              role="tabpanel"
              aria-label={`${currentCategory.label} questions`}
              className="grid grid-cols-1 gap-3 md:grid-cols-2"
            >
              {currentCategory.items.map((item) => {
                const isOpen = openId === item.id
                const panelId = `faq-panel-${item.id}`
                const buttonId = `faq-button-${item.id}`

                return (
                  <div
                    key={item.id}
                    className={`rounded-[16px] border transition-all duration-200 ${
                      isOpen
                        ? "md:col-span-2 border-blue-200 bg-[#EFF6FF]/75 shadow-[0_10px_26px_-16px_rgba(37,99,235,0.22)]"
                        : "border-blue-100/90 bg-white shadow-[0_4px_14px_-10px_rgba(15,23,42,0.08)] hover:border-blue-200"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] rounded-[16px]"
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <QuestionIcon iconKey={item.iconKey} />
                          <span className="font-manrope text-[14.5px] font-bold leading-snug text-[#102A56] sm:text-[15px]">
                            {item.q}
                          </span>
                        </span>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                            isOpen
                              ? "text-[#2563EB]"
                              : "text-[#2563EB]"
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 pl-[46px] text-[14px] leading-[1.6] text-[#475569] sm:text-[14.5px]">
                          <p>{item.a}</p>
                          {item.bullets && item.bullets.length > 0 && (
                            <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-x-4">
                              {item.bullets.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2 text-[13.5px] text-[#475569]"
                                >
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                                    aria-hidden="true"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom Support CTA Banner */}
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-[18px] border border-blue-100 bg-[#EFF6FF] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100/80 text-[#2563EB]">
                  <Headphones className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-manrope text-[16px] font-bold text-[#102A56] sm:text-[17px]">
                    Still have questions?
                  </h3>
                  <p className="text-[13.5px] text-[#475569] sm:text-[14px]">
                    Our team is here to help you find the right solution for your
                    fleet.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#102A56] shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/50"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-blue-700"
                >
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
