import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import DoctorCard from "@/components/ui/DoctorCard";
import CTASection from "@/components/ui/CTASection";
import { dentists } from "@/data/dentists";

export const metadata: Metadata = {
  title: "Our Dentists",
  description: "Meet our team of experienced dental specialists at Plaza Dental Care. Expert dentists in Alexandria.",
};

export default function DentistsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Our Dentists" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Our Team" title="Meet Your Dental Care Experts" description="Our team of dedicated specialists brings together years of experience, advanced training, and a genuine passion for patient care." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {dentists.map((d) => (
              <DoctorCard key={d.id} name={d.name} title={d.title} description={d.description} image={d.image} specialties={d.specialties} />
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Book With Your Preferred Dentist" description="Choose the specialist that best fits your needs." />
    </>
  );
}
