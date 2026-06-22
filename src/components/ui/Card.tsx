import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  as?: "div" | "article" | "section";
  "aria-label"?: string;
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-6 md:p-8",
  lg: "p-8 md:p-10",
};

export default function Card({
  children,
  className,
  hover = true,
  padding = "md",
  as: Component = "div",
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        "bg-white rounded-2xl border border-neutral-dark/50",
        hover && "card-hover",
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
