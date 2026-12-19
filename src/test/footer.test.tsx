import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import Footer from "@/components/Footer"
import { siteConfig } from "@/config/site"

function renderFooter() {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  )
}

describe("Footer", () => {
  it("renders brand logo, tagline, description, and Operator Portal link without a top CTA banner", () => {
    renderFooter()

    expect(screen.getByAltText("DriveOps Logo")).toHaveAttribute(
      "src",
      "/logo/driveops-logo-white-edited.webp",
    )
    expect(screen.getByText("Manage and operate your fleet from one platform.")).toBeInTheDocument()
    expect(
      screen.getByText(
        "Trips, dispatch, driver management, live tracking, WhatsApp operations, fleet care and self-drive rentals — everything connected in one place.",
      ),
    ).toBeInTheDocument()

    const portalLink = screen.getByRole("link", { name: /Operator Portal/i })
    expect(portalLink).toHaveAttribute("href", siteConfig.signupUrl)

    expect(screen.queryByText(/Ready to get started\?/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Ready to take control of your fleet\?/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Start Free Trial/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/Book a Demo/i)).not.toBeInTheDocument()
  })

  it("renders verified social and contact links", () => {
    renderFooter()

    expect(screen.getByRole("link", { name: "DriveOps on Instagram" })).toHaveAttribute(
      "href",
      siteConfig.social.instagram,
    )
    expect(screen.getByRole("link", { name: "DriveOps on Facebook" })).toHaveAttribute(
      "href",
      siteConfig.social.facebook,
    )
    expect(screen.getByRole("link", { name: `WhatsApp DriveOps ${siteConfig.contact.telephone}` })).toHaveAttribute(
      "href",
      "https://wa.me/919846199883",
    )
    expect(screen.getByRole("link", { name: `Email ${siteConfig.contact.email}` })).toHaveAttribute(
      "href",
      `mailto:${siteConfig.contact.email}`,
    )
  })

  it("renders all four navigation columns with valid routes", () => {
    renderFooter()

    expect(screen.getByRole("heading", { name: "Platform" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Solutions" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Resources" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Company" })).toBeInTheDocument()

    expect(screen.getByRole("link", { name: "Platform Overview" })).toHaveAttribute("href", "/product/")
    expect(screen.getByRole("link", { name: "Taxi & Cab Fleets" })).toHaveAttribute(
      "href",
      "/solutions/taxi-cab-fleets/",
    )
    expect(screen.getByRole("link", { name: "Pricing Plans" })).toHaveAttribute("href", "/pricing/")
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy-policy/")
  })

  it("renders the bottom bar with copyright, ChatServe attribution, and utility links", () => {
    renderFooter()

    expect(screen.getByText("© 2026 DriveOps. All rights reserved.")).toBeInTheDocument()
    expect(screen.getByText("Built for Indian fleet operators.")).toBeInTheDocument()
    expect(screen.getByAltText("ChatServe")).toHaveAttribute(
      "src",
      "/ChatServeLogoIocnOnly-removebg-preview.png",
    )
    expect(screen.getByText("WhatsApp powered by ChatServe Solutions")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Start Free" })).toHaveAttribute("href", siteConfig.signupUrl)
  })
})
