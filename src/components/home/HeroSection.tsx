"use client";

import { useEffect, useState } from "react";
import { Calendar, Phone, Shield, Award, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { CLINIC } from "@/lib/constants";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden bg-text-primary"
      aria-label="Hero section"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-90" />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="container-wide relative z-10 py-20 md:py-32">
        <div className="max-w-3xl">
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm mb-6">
              <Shield className="h-4 w-4" aria-hidden="true" />
              Alexandria&apos;s Premier Dental Clinic
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 text-balance">
              Expert Dental Care
              <br />
              <span className="text-accent">For Your Healthiest Smile</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 max-w-xl mb-10 leading-relaxed">
              Advanced dentistry with a gentle touch. 
              From routine check-ups to complete smile transformations, 
              we deliver exceptional care in a comfortable, welcoming environment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                size="lg"
                variant="accent"
                leftIcon={<Calendar className="h-5 w-5" aria-hidden="true" />}
              >
                Book Your Visit
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white hover:text-primary-dark"
                leftIcon={<Phone className="h-5 w-5" aria-hidden="true" />}
              >
                {CLINIC.phone}
              </Button>
            </div>
          </div>

          {/* Trust badges */}
          <div
            className={`grid grid-cols-3 gap-6 md:gap-10 transition-all duration-700 delay-500 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {[
              { icon: Award, label: "10+ Years Experience", value: "10+" },
              { icon: Star, label: "4.9/5 Patient Rating", value: "4.9" },
              { icon: Shield, label: "15,000+ Happy Patients", value: "15K+" },
            ].map((badge) => (
              <div key={badge.label} className="text-center">
                <badge.icon className="h-6 w-6 text-accent mx-auto mb-2" aria-hidden="true" />
                <span className="block text-2xl font-bold text-white">{badge.value}</span>
                <span className="block text-xs text-white/60 mt-1">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency badge */}
      <div className="hidden lg:block absolute ltr:right-8 rtl:left-8 top-1/2 -translate-y-1/2 z-10">
        <a
          href={`tel:${CLINIC.phoneEmergency}`}
          className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-5 py-6 hover:bg-white/20 transition-colors"
          aria-label={`Emergency: Call ${CLINIC.phoneEmergency}`}
        >
          <Phone className="h-8 w-8 text-accent" aria-hidden="true" />
          <span className="text-xs font-semibold text-white/80">Emergency?</span>
          <span className="text-sm font-bold text-white">24/7 Care</span>
        </a>
      </div>
    </section>
  );
}
