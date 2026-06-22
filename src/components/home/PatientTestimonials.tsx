import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TestimonialCard from "@/components/ui/TestimonialCard";
import Button from "@/components/ui/Button";
import { testimonials } from "@/data/testimonials";

export default function PatientTestimonials() {
  const featured = testimonials.filter((t) => t.featured).slice(0, 3);

  return (
    <section className="section-padding" aria-labelledby="testimonials-heading">
      <div className="container-wide">
        <SectionHeader
          label="Testimonials"
          title="What Our Patients Say"
          description="Hear from our patients about their experience at Plaza Dental Care."
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {featured.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              location={testimonial.location}
              content={testimonial.content}
              rating={testimonial.rating}
              treatment={testimonial.treatment}
              featured={testimonial.featured}
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/testimonials">
            <Button variant="outline" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
              Read More Reviews
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
