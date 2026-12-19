import { priorityHomepageFaqs } from "@/data/homepage-faqs"
import ReviewManagementTeaser from "@/components/ReviewManagementTeaser"
import Navbar from "@/components/Navbar"
import HeroSection from "@/components/HeroSection"
import PlatformOverviewSection from "@/components/PlatformOverviewSection"
import WhatsAppOpsSection from "@/components/WhatsAppOpsSection"
import FleetConsoleSection from "@/components/FleetConsoleSection"
import HowDriveOpsWorksFlow from "@/components/HowDriveOpsWorksFlow"
import ProductShowcaseSection from "@/components/ProductShowcaseSection"
import FleetCareTeaserSection from "@/components/FleetCareTeaserSection"
import FinanceExpensesSection from "@/components/FinanceExpensesSection"
import RentalsSection from "@/components/RentalsSection"
import PricingTeaserSection from "@/components/PricingTeaserSection"
import Footer from "@/components/Footer"
import SEO from "@/components/SEO"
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
  <div className="min-h-screen bg-background text-foreground antialiased selection:bg-blue-100 selection:text-blue-900">
    <SEO
      title="DriveOps | Fleet Management Software for Taxi & Rental Fleets in India"
      description="Dispatch trips, run the Driver App, track vehicles live and manage compliance, fuel and maintenance in one platform for Indian fleets. 30-day free trial."
      keywords="fleet management software, trip management software, driver app, live fleet tracking, fleet compliance software, taxi management software India"
      canonicalUrl="/"
      ogImage="/images/hero/driveops-live-fleet-management-dashboard.webp"
      structuredData={{ "@context": "https://schema.org", "@graph": [...homepageStructuredData["@graph"], { "@type": "FAQPage", mainEntity: priorityHomepageFaqs.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }] }}
    />
    <Navbar />
    <main>
      <HeroSection />
      <PlatformOverviewSection />
      <WhatsAppOpsSection />
      <FleetConsoleSection />
      <HowDriveOpsWorksFlow />
      <ProductShowcaseSection />
      <FleetCareTeaserSection />
      <FinanceExpensesSection />
      <RentalsSection />
      <ReviewManagementTeaser />
      <PricingTeaserSection />
    </main>
    <Footer />
  </div>
)

export default Index
