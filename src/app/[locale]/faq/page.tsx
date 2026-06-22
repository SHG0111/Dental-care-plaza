"use client";
import { useState } from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import CTASection from "@/components/ui/CTASection";
import { faqs, faqCategories } from "@/data/faq";

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const catMap: Record<string, string> = { general: "General", "insurance-payment": "Insurance & Payment", treatments: "Treatments", pediatric: "Pediatric", emergency: "Emergency", cosmetic: "Cosmetic", safety: "Safety" };
  const filtered = activeCategory === "all" ? faqs : faqs.filter((f) => f.category === catMap[activeCategory]);
  const items = filtered.map((f) => ({ id: f.question.slice(0, 30).replace(/\s/g, "-"), title: f.question, content: <p className="text-sm leading-relaxed">{f.answer}</p> }));

  return (
    <>
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="FAQ" title="Frequently Asked Questions" description="Find answers to common questions about our services, treatments, insurance, and more." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap gap-2 justify-center mb-10">
              {faqCategories.map((cat) => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat.id ? "bg-primary text-white shadow-md" : "bg-neutral text-text-secondary hover:bg-primary/10 hover:text-primary"}`}
                  aria-pressed={activeCategory === cat.id}>{cat.label}</button>
              ))}
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{
              __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }),
            }} />
            <Accordion items={items} allowMultiple />
          </div>
        </div>
      </section>
      <CTASection title="Still Have Questions?" description="Our team is ready to answer any questions." primaryCta={{ text: "Contact Us", href: "/contact" }} secondaryCta={{ text: "Call Us", href: "tel:+201234567890" }} />
    </>
  );
}
