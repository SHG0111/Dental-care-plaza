"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const itemId = `accordion-${item.id}`;
  const contentId = `accordion-content-${item.id}`;

  return (
    <div className="border border-neutral-dark/50 rounded-xl overflow-hidden transition-colors duration-200 hover:border-primary/30">
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={contentId}
          id={itemId}
          className={cn(
            "flex w-full items-center justify-between gap-4 px-6 py-5 ltr:text-left rtl:text-right font-semibold text-text-primary transition-colors duration-200",
            isOpen && "text-primary"
          )}
        >
          <span>{item.title}</span>
          <ChevronDown
            className={cn(
              "h-5 w-5 shrink-0 text-text-muted transition-transform duration-200",
              isOpen && "rotate-180 text-primary"
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={contentId}
        role="region"
        aria-labelledby={itemId}
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-5 text-text-secondary leading-relaxed">
            {item.content}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Accordion({
  items,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) {
          next.clear();
        }
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={cn("space-y-3", className)} role="region" aria-label="FAQ accordion">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openItems.has(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}
