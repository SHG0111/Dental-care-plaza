import Link from "next/link";
import { ArrowLeft, Sparkles, Sun, Activity, Crown, Layers, Move, Baby, Ambulance, Stethoscope } from "lucide-react";
import type { ReactNode } from "react";
import Card from "./Card";

const iconMap: Record<string, ReactNode> = {
  sparkles: <Sparkles className="h-8 w-8" />,
  sun: <Sun className="h-8 w-8" />,
  activity: <Activity className="h-8 w-8" />,
  crown: <Crown className="h-8 w-8" />,
  layers: <Layers className="h-8 w-8" />,
  move: <Move className="h-8 w-8" />,
  baby: <Baby className="h-8 w-8" />,
  ambulance: <Ambulance className="h-8 w-8" />,
  stethoscope: <Stethoscope className="h-8 w-8" />,
};

interface ServiceCardProps {
  slug: string;
  title: string;
  description: string;
  icon: string;
  price: string;
}

export default function ServiceCard({ slug, title, description, icon, price }: ServiceCardProps) {
  return (
    <Link href={`/${slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl">
      <Card className="h-full relative overflow-hidden group-hover:border-primary/30 transition-all duration-300" padding="lg">
        <div className="flex flex-col h-full">
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
            {iconMap[icon] || <Stethoscope className="h-8 w-8" />}
          </div>
          <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-text-secondary leading-relaxed mb-5 flex-grow">
            {description}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-neutral-dark/50">
            <span className="text-sm font-semibold text-primary">
              From {price}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-text-muted group-hover:text-primary transition-colors">
              Learn more
              <ArrowLeft className="h-4 w-4 group-hover:translate-x-[-2px] transition-transform rtl:rotate-180" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
