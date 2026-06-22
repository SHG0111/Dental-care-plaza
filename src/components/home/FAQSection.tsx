import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import { faqs } from "@/data/faq";

export default function FAQSection() {
  const popularFAQs = faqs.slice(0, 5).map((faq) => ({
    id: faq.question.slice(0, 20).replace(/\s/g, "-"),
    title: faq.question,
    content: <p className="text-sm">{faq.answer}</p>,
  }));

  return (
    <section className="section-padding" aria-labelledby="faq-heading">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            label="FAQ"
            title="Frequently Asked Questions"
            description="Find answers to common questions about our dental services and treatments."
          />
          <Accordion items={popularFAQs} />
          <div className="text-center mt-8">
            <Link href="/faq">
              <Button variant="ghost" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
                View All FAQs
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
