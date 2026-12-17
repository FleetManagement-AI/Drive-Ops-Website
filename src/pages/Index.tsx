import { homepageFaqs } from "@/data/homepage-faqs"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import SEO from "@/components/SEO"
import HeroHome from "@/components/home/HeroHome"
import EcosystemSection from "@/components/home/EcosystemSection"
import TripsDispatchSection from "@/components/home/TripsDispatchSection"
import LiveTrackingSection from "@/components/home/LiveTrackingSection"
import DriverAppHomeSection from "@/components/home/DriverAppHomeSection"
import WhatsAppSection from "@/components/home/WhatsAppSection"
import CapabilitiesGrid from "@/components/home/CapabilitiesGrid"
import IndustriesSection from "@/components/home/IndustriesSection"
import HowItWorksHome from "@/components/home/HowItWorksHome"
import WhyDriveOpsSection from "@/components/home/WhyDriveOpsSection"
import TestimonialsSection from "@/components/home/TestimonialsSection"
import PricingTeaserSection from "@/components/PricingTeaserSection"
import FaqHomeSection from "@/components/home/FaqHomeSection"
import FinalCtaSection from "@/components/home/FinalCtaSection"
import MobileStickyCta from "@/components/home/MobileStickyCta"
import { siteConfig } from "@/config/site"

const siteUrl = siteConfig.siteUrl.replace(/\/$/, "")

const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "DriveOps",
      description:
        "DriveOps is a fleet operations platform to plan trips, assign drivers and vehicles, run the Driver App, track live fleet location, manage fuel, maintenance, compliance, WhatsApp communication, and self-drive rentals.",
      inLanguage: "en-IN",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "DriveOps",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo/driveops-logo-blue-edited.png`,
        width: 200,
        height: 60,
      },
      description:
        "DriveOps helps fleet operators manage and operate trips, drivers, vehicles, dispatch, live fleet tracking, rentals, and fleet care from one platform.",
      foundingLocation: {
        "@type": "Place",
        addressCountry: "IN",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-98461-99883",
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Malayalam", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-98478-51049",
          contactType: "customer support",
          areaServed: "IN",
          availableLanguage: ["English", "Malayalam", "Hindi"],
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "DriveOps",
      url: `${siteUrl}/`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Fleet Operations Software",
      operatingSystem: "Web, Android",
      inLanguage: "en-IN",
      description:
        "Fleet operations platform for trips, dispatch, Driver App execution, live fleet visibility, WhatsApp communication, fuel, maintenance, compliance, recurring trips, and self-drive rentals.",
      featureList: [
        "Connected trip workflow",
        "Fleet care — fuel, maintenance, and compliance documents",
        "WhatsApp and Driver App communication",
        "Driver App for trip execution",
        "Recurring trip schedules",
        "Self-drive rental operations",
        "Live fleet tracking",
        "Multi-segment fleet operations",
      ],
    },
  ],
}

const Index = () => (
  <div className="min-h-screen bg-white text-foreground antialiased selection:bg-blue-100 selection:text-blue-900">
    <SEO
      title="DriveOps | Fleet Operations Software for Trips, Drivers and Vehicles"
      description="Plan trips, assign drivers, track vehicles from the Driver App, manage compliance, fuel, maintenance, WhatsApp, and self-drive rentals on one fleet operations platform."
      keywords="fleet management software, trip management software, driver app, live fleet tracking, fleet compliance software, taxi management software"
      canonicalUrl="/"
      ogImage="/images/hero/DriveOps Live Fleet Management Dashboard.webp"
      structuredData={{
        "@context": "https://schema.org",
        "@graph": [
          ...homepageStructuredData["@graph"],
          {
            "@type": "FAQPage",
            mainEntity: homepageFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          },
        ],
      }}
    />
    <Navbar />
    <main className="pb-16 md:pb-0">
      <HeroHome />
      <EcosystemSection />
      <TripsDispatchSection />
      <LiveTrackingSection />
      <DriverAppHomeSection />
      <WhatsAppSection />
      <CapabilitiesGrid />
      <IndustriesSection />
      <HowItWorksHome />
      <WhyDriveOpsSection />
      <TestimonialsSection />
      <PricingTeaserSection />
      <FaqHomeSection />
      <FinalCtaSection />
    </main>
    <Footer />
    <MobileStickyCta />
  </div>
)

export default Index
