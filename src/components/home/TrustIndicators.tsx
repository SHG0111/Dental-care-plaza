import { Award, Users, Star, ThumbsUp, Shield, HeartHandshake } from "lucide-react";
import Card from "@/components/ui/Card";

const trustItems = [
  {
    icon: Award,
    title: "10+ Years Excellence",
    description: "A decade of transforming smiles with premium dental care in Alexandria.",
  },
  {
    icon: Users,
    title: "15,000+ Happy Patients",
    description: "Trusted by thousands of patients for their dental health needs.",
  },
  {
    icon: Star,
    title: "4.9/5 Patient Rating",
    description: "Exceptional patient satisfaction across all treatments and services.",
  },
  {
    icon: ThumbsUp,
    title: "100% Sterilization",
    description: "Exceeding international sterilization standards for your safety.",
  },
  {
    icon: Shield,
    title: "Advanced Technology",
    description: "State-of-the-art equipment and digital dentistry for precise results.",
  },
  {
    icon: HeartHandshake,
    title: "Insurance Friendly",
    content: "We work with all major insurance providers.",
  },
];

export default function TrustIndicators() {
  return (
    <section className="section-padding bg-neutral" aria-label="Trust indicators">
      <div className="container-wide">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6">
          {trustItems.map((item) => (
            <Card key={item.title} className="text-center" padding="md">
              <item.icon className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
              <h3 className="font-bold text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
