import type { Metadata } from "next";
import { Check, Shield } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import CTASection from "@/components/ui/CTASection";
import { services } from "@/data/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing & Insurance",
  description: "Transparent pricing for all dental services at Plaza Dental Care. We accept most major insurance plans.",
};

export default function PricingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Pricing & Insurance" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Pricing" title="Transparent Pricing, Quality Care" description="We believe in clear, upfront pricing." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card key={s.slug}>
                <h3 className="text-lg font-bold text-text-primary mb-2">{s.title}</h3>
                <div className="mb-4"><span className="text-3xl font-bold text-primary">{s.price.from.toLocaleString()} {s.price.currency}</span><span className="text-sm text-text-muted ml-1">Starting from</span></div>
                <ul className="space-y-2 mb-6">{s.benefits.slice(0, 3).map((b) => (
                  <li key={b.text} className="flex items-start gap-2 text-sm text-text-secondary"><Check className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />{b.text}</li>
                ))}</ul>
                <Link href={`/services/${s.slug}`}><Button variant="outline" fullWidth>Learn More</Button></Link>
              </Card>
            ))}
          </div>
          <p className="text-center text-sm text-text-muted mt-6">* Final price may vary based on individual treatment complexity.</p>
        </div>
      </section>
      <section className="section-padding bg-neutral">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10"><Shield className="h-12 w-12 text-primary mx-auto mb-4" aria-hidden="true" /><h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">Insurance & Payment Options</h2><p className="text-text-secondary">We accept most major insurance plans and offer flexible payment options.</p></div>
            <Card padding="lg">
              <div className="space-y-6">
                <div><h3 className="font-bold text-text-primary mb-3">Accepted Insurance Plans</h3>
                  <ul className="space-y-2">{[["Egyptian Health Insurance"],["AXA Insurance Egypt"],["Allianz Egypt"],["GIG Insurance"],["MetLife Egypt"],["AIG Egypt"]].map(([plan]) => (
                    <li key={plan} className="flex items-center gap-3 text-sm text-text-secondary"><Check className="h-4 w-4 text-success shrink-0" aria-hidden="true" />{plan}</li>
                  ))}</ul>
                </div>
                <div className="border-t border-neutral-dark/50 pt-6"><h3 className="font-bold text-text-primary mb-3">Payment Options</h3>
                  <ul className="space-y-2">{[["Cash"],["Credit & Debit Cards"],["Flexible Payment Plans"],["Financing Options Available"]].map(([opt]) => (
                    <li key={opt} className="flex items-center gap-3 text-sm text-text-secondary"><Check className="h-4 w-4 text-success shrink-0" aria-hidden="true" />{opt}</li>
                  ))}</ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
      <CTASection title="Ready to Schedule Your Visit?" description="Contact us today for a personalized treatment plan and cost estimate." />
    </>
  );
}
