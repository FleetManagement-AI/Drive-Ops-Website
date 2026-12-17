import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import SEO from "@/components/SEO"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { siteConfig } from "@/config/site"

const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number")
    .max(30, "Phone number is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  companyName: z.string().trim().max(200).optional(),
  serviceType: z.enum([
    "CAB_TRIP",
    "SELF_DRIVE_RENTAL",
    "MULTI_DAY_TOUR",
    "AIRPORT_TRANSFER",
    "CORPORATE",
    "OTHER",
  ]),
  pickupLocation: z.string().trim().max(500).optional(),
  dropLocation: z.string().trim().max(500).optional(),
  fleetSize: z.string().trim().max(60).optional(),
  notes: z.string().trim().max(4000).optional(),
  websiteHoneypot: z.string().optional(),
})

type ContactEnquiryValues = z.infer<typeof contactEnquirySchema>

const SERVICE_OPTIONS: { value: ContactEnquiryValues["serviceType"]; label: string }[] = [
  { value: "CAB_TRIP", label: "Cab / Taxi Dispatch" },
  { value: "CORPORATE", label: "Corporate / Employee Transport" },
  { value: "SELF_DRIVE_RENTAL", label: "Self-Drive Car Rentals" },
  { value: "MULTI_DAY_TOUR", label: "Tour Package / Outstation" },
  { value: "AIRPORT_TRANSFER", label: "Airport Transfer" },
  { value: "OTHER", label: "Platform Demo / Other" },
]

const Contact = () => {
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm<ContactEnquiryValues>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      companyName: "",
      serviceType: "CAB_TRIP",
      pickupLocation: "",
      dropLocation: "",
      fleetSize: "",
      notes: "",
      websiteHoneypot: "",
    },
  })

  const onSubmit = async (values: ContactEnquiryValues) => {
    setSubmitError(null)
    try {
      const search =
        typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null
      const tenantSlug =
        search?.get("tenant")?.trim() || siteConfig.enquiryTenantSlug || undefined
      const baseUrl = siteConfig.apiBaseUrl.replace(/\/$/, "")

      const response = await fetch(`${baseUrl}/public/enquiries/website`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email?.trim() || undefined,
          companyName: values.companyName?.trim() || undefined,
          serviceType: values.serviceType,
          pickupLocation: values.pickupLocation?.trim() || undefined,
          dropLocation: values.dropLocation?.trim() || undefined,
          fleetSize: values.fleetSize?.trim() || undefined,
          notes: values.notes?.trim() || undefined,
          tenantSlug,
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "/contact",
          utmSource: search?.get("utm_source") || undefined,
          utmMedium: search?.get("utm_medium") || undefined,
          utmCampaign: search?.get("utm_campaign") || undefined,
          websiteHoneypot: values.websiteHoneypot || undefined,
        }),
      })

      const json = await response.json().catch(() => null)
      if (!response.ok) {
        const msg =
          (json && (json.message || json.detail)) ||
          "We could not submit your request right now. Please call or WhatsApp our team."
        throw new Error(typeof msg === "string" ? msg : "Submission failed")
      }

      const code = json?.data?.enquiryCode || "RECEIVED"
      setSubmittedCode(code)
      form.reset()
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to send your enquiry right now. Please try again.",
      )
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col antialiased">
      <SEO
        title="Contact DriveOps | Sales & Support for Fleet Operations"
        description="Get in touch with DriveOps. Our fleet management experts are ready to help you streamline your taxi operations and business growth."
        keywords="contact DriveOps, DriveOps support, DriveOps sales, fleet management software contact"
        canonicalUrl="/contact"
      />

      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Contact Our Fleet Experts
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Ready to upgrade your taxi dispatch and fleet management operations? We're here to help you get started.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-14">
            <div className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm text-center hover:border-blue-300 transition-colors">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Sales</h2>
              <p className="text-slate-600 mb-4">Talk to an expert about upgrading your operations.</p>
              <div className="flex flex-col items-center gap-1">
                <a href="tel:+919846199883" className="text-blue-600 font-bold hover:underline">+91 98461 99883</a>
                <a href="tel:+919847851049" className="text-blue-600 font-bold hover:underline">+91 98478 51049</a>
              </div>
            </div>

            <div className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm text-center hover:border-emerald-300 transition-colors">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Support</h2>
              <p className="text-slate-600 mb-4">Need help with the platform? We're available 24/7.</p>
              <a href="mailto:driveopsfleet@gmail.com" className="text-emerald-600 font-bold hover:underline">driveopsfleet@gmail.com</a>
            </div>

            <div className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm text-center hover:border-purple-300 transition-colors">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Office</h2>
              <p className="text-slate-600 mb-4">Visit us at our headquarters in India.</p>
              <span className="text-slate-800 font-medium">Kochi, Kerala, India</span>
            </div>
          </div>

          <section
            aria-labelledby="website-enquiry-heading"
            className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 sm:p-10"
          >
            <div className="max-w-2xl mb-8">
              <h2 id="website-enquiry-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                Send an Enquiry
              </h2>
              <p className="text-slate-600">
                Share your fleet requirements or trip enquiry and our sales team will reply on WhatsApp or call you back shortly.
              </p>
            </div>

            {submittedCode ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-950">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold">Enquiry received</h3>
                    <p className="mt-1 text-sm text-emerald-900">
                      Thank you for reaching out. Your reference code is{" "}
                      <span className="font-mono font-semibold">{submittedCode}</span>. Our team will contact you shortly.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      className="mt-4 bg-white"
                      onClick={() => setSubmittedCode(null)}
                    >
                      Submit another enquiry
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
                {/* Honeypot anti-bot field */}
                <div className="sr-only" aria-hidden="true">
                  <Label htmlFor="websiteHoneypot">Website</Label>
                  <Input
                    id="websiteHoneypot"
                    tabIndex={-1}
                    autoComplete="off"
                    {...form.register("websiteHoneypot")}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Full Name *</Label>
                    <Input
                      id="contact-name"
                      placeholder="Ramesh Menon"
                      {...form.register("name")}
                    />
                    {form.formState.errors.name && (
                      <p className="text-xs text-red-600">{form.formState.errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-phone">Phone / WhatsApp Number *</Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      {...form.register("phone")}
                    />
                    {form.formState.errors.phone && (
                      <p className="text-xs text-red-600">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      {...form.register("email")}
                    />
                    {form.formState.errors.email && (
                      <p className="text-xs text-red-600">{form.formState.errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-company">Company / Fleet Name</Label>
                    <Input
                      id="contact-company"
                      placeholder="Kerala Tours & Cabs"
                      {...form.register("companyName")}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-service">Enquiry Type</Label>
                    <select
                      id="contact-service"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      {...form.register("serviceType")}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="contact-pickup">Pickup Location (Optional)</Label>
                    <Input
                      id="contact-pickup"
                      placeholder="Cochin Airport"
                      {...form.register("pickupLocation")}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-drop">Drop / Destination (Optional)</Label>
                    <Input
                      id="contact-drop"
                      placeholder="Munnar"
                      {...form.register("dropLocation")}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-fleet-size">Fleet Size / Vehicles</Label>
                    <Input
                      id="contact-fleet-size"
                      placeholder="e.g. 15 vehicles"
                      {...form.register("fleetSize")}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-notes">Requirement / Message</Label>
                  <Textarea
                    id="contact-notes"
                    rows={4}
                    placeholder="Tell us about your dispatch workflow, rental fleet, or trip requirement..."
                    {...form.register("notes")}
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {submitError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <p className="text-xs text-slate-500">
                    By submitting, you agree to be contacted via WhatsApp, phone, or email regarding your enquiry.
                  </p>
                  <Button
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="min-w-[180px] gap-2"
                  >
                    {form.formState.isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Enquiry
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Contact
