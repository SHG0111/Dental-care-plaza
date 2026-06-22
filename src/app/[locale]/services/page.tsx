import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/ui/CTASection";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Comprehensive dental services in Alexandria including implants, cosmetic dentistry, whitening, orthodontics, pediatric care, and emergency dentistry.",
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Our Services" title="Comprehensive Dental Care" description="From routine check-ups to advanced smile transformations, we offer a complete range of dental services." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((s) => (
              <ServiceCard key={s.slug} slug={s.slug} title={s.title} description={s.shortDescription} icon={s.icon} price={`${s.price.from.toLocaleString()} ${s.price.currency}`} />
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Not Sure Which Service You Need?" description="Schedule a consultation and we'll help you find the perfect treatment plan." />
    </>
  );
}
