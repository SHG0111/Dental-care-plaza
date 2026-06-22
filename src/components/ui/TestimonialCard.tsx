import { Star, Quote } from "lucide-react";
import Card from "./Card";

interface TestimonialCardProps {
  name: string;
  location: string;
  content: string;
  rating: number;
  treatment: string;
  featured?: boolean;
}

export default function TestimonialCard({
  name,
  location,
  content,
  rating,
  treatment,
  featured = false,
}: TestimonialCardProps) {
  return (
    <Card className={featured ? "border-primary/20 bg-primary/[0.02]" : ""}>
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? "text-accent fill-accent" : "text-neutral-dark"}`}
            aria-hidden="true"
          />
        ))}
        <span className="sr-only">{rating} out of 5 stars</span>
      </div>
      <div className="relative">
        <Quote className="h-8 w-8 text-primary/10 absolute -top-1 ltr:-left-1 rtl:-right-1" aria-hidden="true" />
        <blockquote className="text-text-secondary leading-relaxed relative z-10 ltr:pl-3 rtl:pr-3">
          "{content}"
        </blockquote>
      </div>
      <div className="mt-6 pt-4 border-t border-neutral-dark/50">
        <p className="font-semibold text-text-primary">{name}</p>
        <p className="text-sm text-text-muted">{location}</p>
        <span className="inline-block mt-2 text-xs font-medium text-primary bg-primary/5 px-3 py-1 rounded-full">
          {treatment}
        </span>
      </div>
    </Card>
  );
}
