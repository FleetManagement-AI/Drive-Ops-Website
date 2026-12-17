import FAQList from "@/components/FAQList"
import { homepageFaqs } from "@/data/homepage-faqs"
import Reveal from "./Reveal"

export default function FaqHomeSection() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-center">
          <p className="text-showcase-eyebrow mb-3 text-blue-600">FAQ</p>
          <h2 id="faq-heading" className="text-section-heading">
            Questions fleet owners ask first.
          </h2>
        </Reveal>
        <FAQList faqs={homepageFaqs} />
      </div>
    </section>
  )
}
