export type Testimonial = {
  name: string
  business: string
  quote: string
  image?: string
  rating?: number
}

/** Verified customer quotes only. Leave empty until permissioned quotes exist. */
export const testimonials: Testimonial[] = []

export const testimonialsEmptyState =
  "Fleet operators are moving trips, drivers, and customer updates onto DriveOps. Published customer stories will appear here."
