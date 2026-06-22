import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { Check } from "lucide-react";
import { services } from "@/data/services";

export default function PricingOverview() {
  const popularServices = services.filter((s) =>
    ["general-dentistry", "teeth-whitening", "dental-implants"].includes(s.slug)
  );

  return (
    <section className="section-padding" aria-labelledby="pricing-heading">
      <div className="container-wide">
        <SectionHeader
          label="Transparent Pricing"
          title="Quality Dental Care at Fair Prices"
          description="Clear, upfront pricing with no hidden fees. We believe in making quality dental care accessible."
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
          {popularServices.map((service) => (
            <Card key={service.slug} className="text-center">
              <h3 className="text-xl font-bold text-text-primary mb-2">{service.title}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-primary">
                  {service.price.from.toLocaleString()} {service.price.currency}
                </span>
                <span className="block text-sm text-text-muted mt-1">Starting from</span>
              </div>
              <ul className="text-left space-y-2 mb-6 border-t border-neutral-dark/50 pt-4">
                {service.benefits.slice(0, 3).map((benefit) => (
                  <li key={benefit.text} className="flex items-start gap-2 text-sm text-text-secondary">
                    <Check className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    {benefit.text}
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`}>
                <Button variant="outline" fullWidth>
                  Learn More
                </Button>
              </Link>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="text-text-secondary text-sm mb-4">
            * Prices may vary based on individual treatment complexity
          </p>
          <Link href="/pricing">
            <Button variant="ghost" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
              View Full Pricing
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
