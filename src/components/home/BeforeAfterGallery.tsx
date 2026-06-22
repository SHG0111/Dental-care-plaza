"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { galleryItems } from "@/data/gallery";

export default function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const items = galleryItems.slice(0, 4);

  return (
    <section className="section-padding bg-neutral" aria-labelledby="gallery-heading">
      <div className="container-wide">
        <SectionHeader
          label="Smile Gallery"
          title="Real Transformations, Real Results"
          description="See the remarkable before and after results achieved by our dental specialists."
        />
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl overflow-hidden bg-white border border-neutral-dark/50 group"
            >
              <div className="grid grid-cols-2 gap-0">
                <div className="relative aspect-[3/4] bg-neutral">
                  <div className="absolute inset-0 flex items-center justify-center bg-neutral/50">
                    <div className="text-center p-4">
                      <span className="block text-xs font-semibold text-error mb-1">BEFORE</span>
                      <div className="w-20 h-24 mx-auto bg-neutral-dark rounded-lg" />
                    </div>
                  </div>
                </div>
                <div className="relative aspect-[3/4] bg-neutral">
                  <div className="absolute inset-0 flex items-center justify-center bg-neutral/50">
                    <div className="text-center p-4">
                      <span className="block text-xs font-semibold text-success mb-1">AFTER</span>
                      <div className="w-20 h-24 mx-auto bg-primary/20 rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-white text-sm font-medium">{item.title}</p>
                <p className="text-white/70 text-xs mt-1">By {item.dentistName}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/gallery">
            <Button variant="outline" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
              View Full Gallery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
