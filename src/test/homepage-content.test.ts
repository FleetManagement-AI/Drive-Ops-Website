import { describe, expect, it } from "vitest"
import { homepageFaqs } from "@/data/homepage-faqs"
import { testimonials } from "@/data/testimonials"

describe("homepage content honesty", () => {
  it("does not publish unverified testimonials", () => {
    expect(testimonials).toEqual([])
  })

  it("states that a separate GPS device is not required", () => {
    const gps = homepageFaqs.find((faq) => faq.q === "Is a separate GPS device required?")
    expect(gps?.a).toMatch(/A separate GPS device is not required/)
  })
})
