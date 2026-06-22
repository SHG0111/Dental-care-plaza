import type { Service } from "@/data/services";
import { Check, Clock, Shield, Star } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import CTASection from "@/components/ui/CTASection";
import Link from "next/link";

interface ServiceDetailProps {
  service: Service;
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <>
      <Breadcrumbs items={[
        { label: "Services", href: "/services" },
        { label: service.title },
      ]} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalProcedure",
            name: service.title,
            description: service.description,
            relevantSpecialty: "Dentistry",
            bodyLocation: "Teeth",
            howPerformed: service.procedure.map((p) => p.title).join(", "),
          }),
        }}
      />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                label={service.title}
                title={service.title}
                description={service.shortDescription}
                centered={false}
                className="mb-0"
              />
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/appointment">
                  <Button size="lg">Book an Appointment</Button>
                </Link>
                <Button size="lg" variant="outline">
                  Call for Inquiry
                </Button>
              </div>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center gap-1 bg-primary/10 rounded-full px-4 py-2">
                    <Star className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span className="text-sm font-semibold text-primary">
                      From {service.price.from.toLocaleString()} {service.price.currency}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-text-primary mb-6">About This Treatment</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-text-secondary leading-relaxed">{service.description}</p>
              </div>

              {/* Benefits */}
              <h2 className="text-2xl font-bold text-text-primary mt-12 mb-6">Key Benefits</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.benefits.map((benefit) => (
                  <div key={benefit.text} className="flex items-start gap-3 p-4 rounded-xl bg-neutral">
                    <Check className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-text-secondary">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card hover={false}>
                <h3 className="font-bold text-text-primary mb-4">Treatment Summary</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-sm text-text-primary">Duration</p>
                      <p className="text-xs text-text-muted">Varies by case complexity</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-sm text-text-primary">Insurance</p>
                      <p className="text-xs text-text-muted">Covered by most plans</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card hover={false} padding="md">
                <h3 className="font-bold text-text-primary mb-2">Starting From</h3>
                <p className="text-3xl font-bold text-primary">
                  {service.price.from.toLocaleString()} {service.price.currency}
                </p>
                <p className="text-xs text-text-muted mt-1">Final price may vary</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Procedure Steps */}
      <section className="section-padding bg-neutral">
        <div className="container-wide">
          <SectionHeader
            label="Process"
            title="What to Expect"
            description="Your treatment journey, step by step."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.procedure.map((step, index) => (
              <Card key={step.title}>
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 text-primary font-bold text-lg mb-4">
                  {index + 1}
                </div>
                <h3 className="font-bold text-text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready for Your ${service.title}?`}
        description="Take the first step toward a healthier, more beautiful smile. Schedule your consultation today."
      />
    </>
  );
}
