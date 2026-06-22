import type { Metadata } from "next";
import { Award, Users, Building2, HeartHandshake } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import CTASection from "@/components/ui/CTASection";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Plaza Dental Care's mission, values, and commitment to providing exceptional dental care in Alexandria, Egypt.",
};

const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "15,000+", label: "Happy Patients" },
  { icon: Building2, value: "45,000+", label: "Procedures Done" },
  { icon: HeartHandshake, value: "4.9/5", label: "Patient Rating" },
];

const values = [
  { title: "Excellence in Care", description: "We adhere to the highest standards of dental practice, using premium materials and advanced techniques." },
  { title: "Patient-Centered Approach", description: "Every treatment plan is personalized to your unique needs, preferences, and goals." },
  { title: "Continuous Innovation", description: "We invest in the latest dental technology and ongoing education to provide cutting-edge care." },
  { title: "Compassionate Service", description: "Your comfort and well-being are our priorities. We treat every patient with respect and empathy." },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "AboutPage", name: "About Plaza Dental Care" }) }} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="About Us" title="Your Trusted Dental Care Partner in Alexandria" description="At Plaza Dental Care, we combine expertise, technology, and genuine compassion to deliver exceptional dental experiences." centered />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <Card key={stat.label} className="text-center" padding="lg">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
                <span className="block text-3xl font-bold text-text-primary">{stat.value}</span>
                <span className="block text-sm text-text-muted mt-1">{stat.label}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-6">Our Story</h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>Founded in {CLINIC.foundedYear}, Plaza Dental Care was established with a clear vision: to provide world-class dental care in a warm, welcoming environment. Over the past {CLINIC.yearsExperience} years, we have grown from a small practice into one of Alexandria&apos;s premier dental clinics.</p>
                <p>Our journey has been defined by a commitment to excellence, continuous investment in advanced technology, and an unwavering focus on patient satisfaction. We have had the privilege of serving over {CLINIC.totalPatients.toLocaleString()} patients, helping them achieve healthier, more beautiful smiles.</p>
                <p>Today, our team of experienced specialists offers comprehensive dental services under one roof, from preventive care to advanced cosmetic transformations.</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral"><div className="w-full h-full gradient-primary opacity-20" /></div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-5">
                <p className="font-bold text-primary">Since 2015</p>
                <p className="text-sm text-text-secondary">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding bg-neutral">
        <div className="container-wide">
          <SectionHeader label="Our Values" title="What Drives Us Every Day" description="Our core values guide every interaction and treatment decision we make." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="text-center">
                <h3 className="font-bold text-text-primary mb-3">{v.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{v.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-wide">
          <SectionHeader label="Certifications" title="Our Credentials & Affiliations" description="We maintain the highest standards through professional affiliations." />
          <div className="max-w-2xl mx-auto space-y-4">
            {CLINIC.certifications.map((cert) => (
              <Card key={cert} className="flex items-center gap-4" padding="md">
                <Award className="h-6 w-6 text-primary shrink-0" aria-hidden="true" />
                <span className="font-medium text-text-primary">{cert}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Experience the Plaza Dental Difference" description="Schedule your visit today and discover why thousands trust us with their smiles." />
    </>
  );
}
