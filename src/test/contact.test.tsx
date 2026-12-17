import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { HelmetProvider } from "react-helmet-async"
import { MemoryRouter } from "react-router-dom"
import { beforeEach, describe, expect, it, vi } from "vitest"

import Contact from "@/pages/Contact"

describe("Contact page website enquiry form", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("renders valid support email link and submits public website enquiry", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "success",
        data: { enquiryCode: "ENQ-0205", message: "Thank you!" },
      }),
    })
    vi.stubGlobal("fetch", fetchMock)

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/contact?utm_source=google&tenant=demo-fleet"]}>
          <Contact />
        </MemoryRouter>
      </HelmetProvider>,
    )

    const mailLink = screen.getByRole("link", { name: "driveopsfleet@gmail.com" })
    expect(mailLink).toHaveAttribute("href", "mailto:driveopsfleet@gmail.com")

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Arjun Menon" },
    })
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp Number/i), {
      target: { value: "+919847011223" },
    })
    fireEvent.change(screen.getByLabelText(/Pickup Location/i), {
      target: { value: "Kochi" },
    })
    fireEvent.change(screen.getByLabelText(/Drop \/ Destination/i), {
      target: { value: "Munnar" },
    })
    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }))

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toMatch(/\/public\/enquiries\/website$/)
    const parsed = JSON.parse(init.body as string)
    expect(parsed.name).toBe("Arjun Menon")
    expect(parsed.phone).toBe("+919847011223")
    expect(parsed.pickupLocation).toBe("Kochi")
    expect(parsed.dropLocation).toBe("Munnar")
    expect(parsed.websiteHoneypot).toBeUndefined()

    expect(await screen.findByText("ENQ-0205")).toBeInTheDocument()
  })

  it("shows validation error when required fields are empty", async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal("fetch", fetchMock)

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/contact"]}>
          <Contact />
        </MemoryRouter>
      </HelmetProvider>,
    )

    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }))

    expect(await screen.findByText(/Please enter your name/i)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
