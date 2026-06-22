import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { services } from "@/data/services";

export default function ServicesOverview() {
  const featuredServices = services.slice(0, 6);

  return (
    <section className="section-padding" aria-labelledby="services-heading">
      <div className="container-wide">
        <SectionHeader
          label="Our Services"
          title="Comprehensive Dental Care Under One Roof"
          description="From preventive check-ups to advanced cosmetic transformations, we offer a full range of dental services tailored to your unique needs."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              description={service.shortDescription}
              icon={service.icon}
              price={`${service.price.from.toLocaleString()} ${service.price.currency}`}
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/services">
            <Button variant="outline" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
              View All Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
