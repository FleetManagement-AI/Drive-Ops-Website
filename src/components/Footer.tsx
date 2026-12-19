import React from "react"
import { BookOpen, Building2, Car, ExternalLink, Layers, Mail } from "lucide-react"
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa"
import { Link } from "react-router-dom"
import { siteConfig } from "@/config/site"

type FooterLink = {
  label: string
  href: string
}

type FooterColumn = {
  title: string
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  links: FooterLink[]
}

const navigationColumns: FooterColumn[] = [
  {
    title: "Platform",
    icon: Layers,
    links: [
      { label: "Platform Overview", href: "/product/" },
      { label: "Trips & Dispatch", href: "/product/trips-dispatch/" },
      { label: "Driver App", href: "/product/driver-app/" },
      { label: "Live Fleet Tracking", href: "/product/live-fleet/" },
      { label: "Fuel Logs", href: "/product/fuel/" },
      { label: "Maintenance Management", href: "/product/maintenance/" },
      { label: "Compliance Management", href: "/product/compliance/" },
      { label: "Review Management", href: "/product/reviews/" },
      { label: "Rental Management", href: "/product/rentals/" },
    ],
  },
  {
    title: "Solutions",
    icon: Car,
    links: [
      { label: "Taxi & Cab Fleets", href: "/solutions/taxi-cab-fleets/" },
      { label: "Travel & Tour Operators", href: "/solutions/travel-tour-operators/" },
      { label: "Corporate Transport", href: "/solutions/corporate-transport/" },
      { label: "Self-Drive Rentals", href: "/solutions/self-drive-rentals/" },
      { label: "Fleet Software India", href: "/fleet-management-software-india/" },
    ],
  },
  {
    title: "Resources",
    icon: BookOpen,
    links: [
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Pricing Plans", href: "/pricing/" },
      { label: "Frequently Asked Questions", href: "/faq/" },
      { label: "Contact Support", href: "/contact/" },
    ],
  },
  {
    title: "Company",
    icon: Building2,
    links: [
      { label: "Contact", href: "/contact/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
      { label: "Terms & Conditions", href: "/terms-and-conditions/" },
    ],
  },
]

function toWhatsAppUrl(telephone: string) {
  const digits = telephone.replace(/\D/g, "")
  return `https://wa.me/${digits}`
}

const socialButtonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm transition-all duration-200 hover:scale-105 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"

const navLinkClass =
  "inline-block text-[14px] leading-snug text-[#94A8C7] transition-colors duration-200 hover:text-[#60A5FA] focus:outline-none focus-visible:text-white"

export default function Footer() {
  const { contact, social } = siteConfig
  const salesWhatsApp = toWhatsAppUrl(contact.telephone)

  return (
    <footer
      className="relative overflow-hidden bg-[#061329] text-[#94A8C7] font-sans border-t border-[#142747]"
      role="contentinfo"
    >
      {/* Subtle blue radial background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-[520px] -translate-x-1/2 rounded-full bg-[#2563EB]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-[420px] translate-x-1/3 rounded-full bg-[#2563EB]/8 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-14 pb-8">
        {/* Main Two-Part Layout */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-12 pb-12">
          {/* LEFT COLUMN — BRAND (~30% on desktop) */}
          <div className="w-full lg:w-[30%] lg:pr-8 lg:border-r lg:border-[#142747] space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <img
                src="/logo/driveops-logo-white-edited.webp"
                alt="DriveOps Logo"
                className="h-9 w-auto object-contain"
                width="90"
                height="36"
              />
              <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
                Drive<span className="text-[#2563EB]">Ops</span>
              </span>
            </Link>

            <p className="font-heading text-[15px] font-semibold leading-snug text-white/95 max-w-sm">
              Manage and operate your fleet from one platform.
            </p>

            <p className="text-[14px] leading-relaxed text-[#8EA2C2] max-w-sm">
              Trips, dispatch, driver management, live tracking, WhatsApp operations, fleet care and self-drive rentals — everything connected in one place.
            </p>

            {/* Social Media Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DriveOps on Instagram"
                className={`${socialButtonClass} bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]`}
              >
                <FaInstagram size={16} aria-hidden="true" />
              </a>
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DriveOps on Facebook"
                className={`${socialButtonClass} bg-[#1877F2]`}
              >
                <FaFacebookF size={15} aria-hidden="true" />
              </a>
              <a
                href={salesWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp DriveOps ${contact.telephone}`}
                className={`${socialButtonClass} bg-[#25D366]`}
              >
                <FaWhatsapp size={17} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                className={`${socialButtonClass} bg-[#2563EB]`}
              >
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>

            {/* Operator Portal Button */}
            <div className="pt-2">
              <a
                href={siteConfig.signupUrl}
                className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/70 bg-[#0A1D3D] px-5 py-2.5 text-[13px] font-semibold text-[#60A5FA] transition-all duration-200 hover:border-[#60A5FA] hover:bg-[#2563EB]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Operator Portal</span>
              </a>
            </div>
          </div>

          {/* RIGHT SIDE — NAVIGATION (~70% on desktop) */}
          <nav
            aria-label="Footer navigation"
            className="w-full lg:w-[70%] grid grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-x-8 gap-y-10"
          >
            {navigationColumns.map((column) => {
              const HeadingIcon = column.icon
              const isPlatform = column.title === "Platform"
              return (
                <div key={column.title} className={isPlatform ? "col-span-2 lg:col-span-1" : undefined}>
                  <h3 className="font-heading flex items-center gap-2 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.08em] text-white mb-5">
                    <HeadingIcon
                      className="h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden={true}
                    />
                    <span>{column.title}</span>
                  </h3>
                  <ul
                    className={
                      isPlatform
                        ? "grid grid-cols-2 gap-x-6 gap-y-4"
                        : "space-y-4"
                    }
                  >
                    {column.links.map((item) => (
                      <li key={item.label}>
                        {item.href.startsWith("/#") ? (
                          <a href={item.href} className={navLinkClass}>
                            {item.label}
                          </a>
                        ) : (
                          <Link to={item.href} className={navLinkClass}>
                            {item.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </nav>
        </div>

        {/* Thin Horizontal Divider */}
        <div className="border-t border-[#142747] pt-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-[12.5px] text-[#7D92B2]">
            {/* Left Copyright & Tag */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-center lg:text-left">
              <span>© 2026 DriveOps. All rights reserved.</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#243B63]">
                |
              </span>
              <span>Built for Indian fleet operators.</span>
            </div>

            {/* Center: ChatServe Attribution */}
            <div className="flex items-center justify-center gap-2 text-[#9FB2CE]">
              <img
                src="/ChatServeLogoIocnOnly-removebg-preview.png"
                alt="ChatServe"
                className="h-5 w-auto object-contain"
                width="20"
                height="20"
              />
              <span>WhatsApp powered by ChatServe Solutions</span>
            </div>

            {/* Right: Compact Utility Links */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-5 gap-y-2">
              <Link to="/privacy-policy/" className="transition-colors hover:text-white">
                Privacy
              </Link>
              <Link to="/terms-and-conditions/" className="transition-colors hover:text-white">
                Terms
              </Link>
              <Link to="/contact/" className="transition-colors hover:text-white">
                Support
              </Link>
              <Link to="/pricing/" className="transition-colors hover:text-white">
                Pricing
              </Link>
              <a
                href={siteConfig.signupUrl}
                className="font-semibold text-[#60A5FA] transition-colors hover:text-white"
              >
                Start Free
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
