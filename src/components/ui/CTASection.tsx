import Button from "./Button";
import { Phone, Calendar } from "lucide-react";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  variant?: "primary" | "accent";
}

export default function CTASection({
  title,
  description,
  primaryCta = { text: "Book an Appointment", href: "/appointment" },
  secondaryCta = { text: "Call Us Now", href: "tel:+201234567890" },
  variant = "primary",
}: CTASectionProps) {
  const isPrimary = variant === "primary";

  return (
    <section
      className={`section-padding ${
        isPrimary ? "gradient-primary" : "bg-accent"
      }`}
      aria-label="Call to action"
    >
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {title}
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant={isPrimary ? "accent" : "primary"}
              size="lg"
              leftIcon={<Calendar className="h-5 w-5" aria-hidden="true" />}
            >
              {primaryCta.text}
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white hover:text-primary-dark"
              leftIcon={<Phone className="h-5 w-5" aria-hidden="true" />}
            >
              {secondaryCta.text}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
