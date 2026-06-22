import { Microscope, Smile, Heart, Zap, Users, BadgeCheck } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Expert Specialists",
    description: "Our team includes specialists in implants, orthodontics, cosmetics, and pediatric dentistry for comprehensive care.",
  },
  {
    icon: Microscope,
    title: "Advanced Technology",
    description: "Digital imaging, 3D CBCT scans, and modern equipment for precise diagnosis and treatment.",
  },
  {
    icon: Smile,
    title: "Pain-Free Dentistry",
    description: "Advanced anesthesia and gentle techniques ensure your treatment is as comfortable as possible.",
  },
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "We treat every patient like family, taking time to listen and address your concerns.",
  },
  {
    icon: Zap,
    title: "Same-Day Service",
    description: "Emergency appointments available. Most treatments completed efficiently with minimal visits.",
  },
  {
    icon: Users,
    title: "Family-Friendly",
    description: "A welcoming environment for patients of all ages, from toddlers to grandparents.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding" aria-labelledby="why-choose-heading">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionHeader
              label="Why Choose Us"
              title="Setting the Standard for Dental Excellence in Alexandria"
              description="We combine expertise, technology, and genuine care to deliver dental experiences that exceed expectations."
              centered={false}
              className="mb-0"
            />
            <div className="space-y-6 mt-8">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <reason.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary">{reason.title}</h3>
                    <p className="text-text-secondary text-sm mt-1 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-neutral" role="img" aria-label="Modern dental clinic interior">
              <div className="w-full h-full gradient-primary opacity-20" />
            </div>
            <div className="absolute -bottom-6 ltr:-left-6 rtl:-right-6 bg-white rounded-2xl shadow-xl p-6 max-w-[200px]">
              <span className="block text-3xl font-bold text-primary">10+</span>
              <span className="text-sm text-text-secondary">Years of Excellence</span>
            </div>
            <div className="absolute -top-6 ltr:-right-6 rtl:-left-6 bg-accent rounded-2xl shadow-xl p-6 max-w-[200px]">
              <span className="block text-3xl font-bold text-white">15K+</span>
              <span className="text-sm text-white/80">Happy Patients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
