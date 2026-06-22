import { Check } from "lucide-react";
import Button from "./Button";
import Card from "./Card";

interface PricingPlan {
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
}

interface PricingTableProps {
  plans: PricingPlan[];
}

export default function PricingTable({ plans }: PricingTableProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6 md:gap-8">
      {plans.map((plan) => (
        <Card
          key={plan.name}
          className={`relative flex flex-col ${
            plan.highlighted
              ? "border-primary ring-2 ring-primary/20 scale-105 md:scale-110"
              : ""
          }`}
          padding="lg"
        >
          {plan.highlighted && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full">
              Most Popular
            </span>
          )}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-text-primary">{plan.name}</h3>
            <p className="text-text-secondary text-sm mt-2">{plan.description}</p>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
            {plan.priceNote && (
              <span className="text-text-muted text-sm ltr:ml-1 rtl:mr-1">{plan.priceNote}</span>
            )}
          </div>
          <ul className="space-y-3 flex-grow mb-8" role="list">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-text-secondary">
                <Check className="h-5 w-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <Button
            variant={plan.highlighted ? "primary" : "outline"}
            fullWidth
            size="lg"
          >
            {plan.ctaText || "Book Appointment"}
          </Button>
        </Card>
      ))}
    </div>
  );
}
