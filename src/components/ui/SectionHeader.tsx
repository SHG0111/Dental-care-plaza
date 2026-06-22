import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  centered = true,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl mb-12 md:mb-16",
        centered && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <span
          className={cn(
            "inline-block text-sm font-semibold tracking-wider uppercase mb-3 px-4 py-1.5 rounded-full",
            light
              ? "bg-white/20 text-white"
              : "bg-primary/10 text-primary"
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          "font-bold",
          light ? "text-white" : "text-text-primary",
          label ? "mt-2" : ""
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed max-w-2xl",
            centered && "mx-auto",
            light ? "text-white/80" : "text-text-secondary"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
