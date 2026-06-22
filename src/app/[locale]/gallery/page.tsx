"use client";
import { useState } from "react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import { galleryItems, galleryCategories } from "@/data/gallery";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const filtered = activeCategory === "all" ? galleryItems : galleryItems.filter((i) => i.category.toLowerCase() === activeCategory);
  const selected = selectedItem ? galleryItems.find((i) => i.id === selectedItem) : null;

  return (
    <>
      <Breadcrumbs items={[{ label: "Smile Gallery" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Smile Gallery" title="Real Transformations, Real Results" description="Browse our before and after photos to see the quality of our work." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {galleryCategories.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCategory === cat.id ? "bg-primary text-white shadow-md" : "bg-neutral text-text-secondary hover:bg-primary/10 hover:text-primary"}`}
                aria-pressed={activeCategory === cat.id}>{cat.label}</button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <button key={item.id} onClick={() => setSelectedItem(item.id)}
                className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                aria-label={`View ${item.title}`}>
                <Card padding="none" className="overflow-hidden">
                  <div className="grid grid-cols-2">
                    <div className="aspect-[3/4] bg-neutral relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-xs font-bold text-error uppercase tracking-wider">Before</span>
                          <div className="mt-2 w-16 h-20 mx-auto rounded-lg bg-neutral-dark" />
                        </div>
                      </div>
                    </div>
                    <div className="aspect-[3/4] bg-neutral relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-xs font-bold text-success uppercase tracking-wider">After</span>
                          <div className="mt-2 w-16 h-20 mx-auto rounded-lg bg-primary/20" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-text-primary text-sm line-clamp-1">{item.title}</h3>
                    <p className="text-xs text-text-muted mt-1">By {item.dentistName}</p>
                  </div>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setSelectedItem(null)} role="dialog" aria-modal="true" aria-label="Image comparison">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-2">
              <div className="aspect-[3/4] bg-neutral flex items-center justify-center p-6">
                <div className="text-center"><span className="text-sm font-bold text-error">BEFORE</span><div className="mt-3 w-28 h-36 mx-auto rounded-xl bg-neutral-dark" /></div>
              </div>
              <div className="aspect-[3/4] bg-neutral flex items-center justify-center p-6">
                <div className="text-center"><span className="text-sm font-bold text-success">AFTER</span><div className="mt-3 w-28 h-36 mx-auto rounded-xl bg-primary/20" /></div>
              </div>
            </div>
            <div className="p-6 border-t border-neutral-dark">
              <h3 className="font-bold text-text-primary">{selected.title}</h3>
              <p className="text-sm text-text-secondary mt-1">{selected.description}</p>
              <p className="text-xs text-text-muted mt-2">By {selected.dentistName}</p>
            </div>
            <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30" aria-label="Close">✕</button>
          </div>
        </div>
      )}
    </>
  );
}
