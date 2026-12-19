import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import PricingTeaserSection from "@/components/PricingTeaserSection"

const MONTHLY_PLANS = [
  {
    id: "1",
    name: "Free",
    price: "0.00",
    billingCycle: "monthly",
    trialPeriodDays: 30,
    isActive: true,
    limits: { maxVehicles: 10, maxDrivers: 10, maxUsers: null },
  },
  {
    id: "2",
    name: "Basic",
    price: "999.00",
    billingCycle: "monthly",
    trialPeriodDays: 0,
    isActive: true,
    limits: { maxVehicles: 10, maxDrivers: 10, maxUsers: null },
  },
  {
    id: "3",
    name: "Professional",
    price: "2499.00",
    billingCycle: "monthly",
    trialPeriodDays: 0,
    isActive: true,
    limits: { maxVehicles: 30, maxDrivers: 30, maxUsers: null },
  },
  {
    id: "4",
    name: "Enterprise",
    price: "5999.00",
    billingCycle: "monthly",
    trialPeriodDays: 0,
    isActive: true,
    limits: { maxVehicles: 1000, maxDrivers: 1000, maxUsers: null },
  },
]

function renderSection() {
  return render(
    <MemoryRouter>
      <PricingTeaserSection />
    </MemoryRouter>
  )
}

describe("PricingTeaserSection", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ code: 200, data: MONTHLY_PLANS }),
      })
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("renders monthly pricing cards with typographic vehicle limits and equal features", async () => {
    renderSection()

    await waitFor(() => {
      expect(screen.getByText("PRICING")).toBeInTheDocument()
    })

    expect(screen.getByText(/grows with your fleet/i)).toBeInTheDocument()

    // No Monthly/Yearly toggle
    expect(
      screen.queryByRole("button", { name: /Yearly/i })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: /Monthly/i })
    ).not.toBeInTheDocument()
    expect(screen.queryByText(/Save 20%/i)).not.toBeInTheDocument()

    // Four plans & prices
    expect(screen.getByText("Free")).toBeInTheDocument()
    expect(screen.getByText("Basic")).toBeInTheDocument()
    expect(screen.getByText("Professional")).toBeInTheDocument()
    expect(screen.getByText("Enterprise")).toBeInTheDocument()

    expect(screen.getByText("₹0")).toBeInTheDocument()
    expect(screen.getByText("₹999")).toBeInTheDocument()
    expect(screen.getByText("₹2,499")).toBeInTheDocument()
    expect(screen.getByText("₹5,999")).toBeInTheDocument()
    expect(screen.getAllByText("/ month")).toHaveLength(4)

    // Prominent vehicle limits
    expect(screen.getAllByText("10")).toHaveLength(2)
    expect(screen.getByText("30")).toBeInTheDocument()
    expect(screen.getByText("Unlimited")).toBeInTheDocument()
    expect(screen.getAllByText("VEHICLES INCLUDED")).toHaveLength(4)

    // Equal feature indicator & trial clarity
    expect(screen.getAllByText("All features included")).toHaveLength(4)
    expect(screen.getByText("Includes 30-day free trial")).toBeInTheDocument()
    expect(screen.getByText("MOST POPULAR")).toBeInTheDocument()

    // CTAs
    expect(screen.getByRole("link", { name: /Start Free/i })).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /Choose Basic/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /Choose Professional/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /Contact Sales/i })
    ).toHaveAttribute("href", "/contact/")

    // Shared features strip
    expect(
      screen.getByText("Everything included. In every plan.")
    ).toBeInTheDocument()
    expect(screen.getByText("Fleet Management")).toBeInTheDocument()
    expect(screen.getByText("Trips & Dispatch")).toBeInTheDocument()
    expect(screen.getByText("Driver App")).toBeInTheDocument()
    expect(screen.getByText("WhatsApp Operations")).toBeInTheDocument()
    expect(screen.getByText("Rental Management")).toBeInTheDocument()
    expect(screen.getByText("Finance & Expenses")).toBeInTheDocument()
    expect(screen.getByText("Maintenance & Compliance")).toBeInTheDocument()
  })
})
