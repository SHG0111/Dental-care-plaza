import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import TestimonialCard from "@/components/ui/TestimonialCard";
import CTASection from "@/components/ui/CTASection";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Read what our patients say about their experience at Plaza Dental Care. Real reviews from real patients in Alexandria.",
};

export default function TestimonialsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Testimonials" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Testimonials" title="What Our Patients Say" description="Don&apos;t just take our word for it. Hear from the thousands of patients we&apos;ve had the privilege to serve." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="h-6 w-6 text-accent fill-accent" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <p className="text-2xl font-bold text-text-primary">4.9 / 5 Average Rating</p>
            <p className="text-text-muted mt-1">Based on verified patient reviews</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} name={t.name} location={t.location} content={t.content} rating={t.rating} treatment={t.treatment} featured={t.featured} />
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Ready to Become Our Next Happy Patient?" description="Join thousands of satisfied patients and discover the Plaza Dental difference." />
    </>
  );
}
