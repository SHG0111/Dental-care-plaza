"use client";

import { Calendar, Phone, Clock, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { CLINIC } from "@/lib/constants";

export default function AppointmentCTA() {
  return (
    <section className="section-padding gradient-primary" aria-label="Book an appointment">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Smile?
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-lg">
              Take the first step toward the smile you deserve. Our team is ready to provide you with exceptional care in a comfortable, welcoming environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                variant="accent"
                leftIcon={<Calendar className="h-5 w-5" aria-hidden="true" />}
              >
                Book Appointment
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
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8">
            <h3 className="text-white font-bold text-lg mb-4">Visit Our Clinic</h3>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-white font-medium text-sm">{CLINIC.address.line1}</p>
                  <p className="text-white/60 text-sm">{CLINIC.address.city}</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  {CLINIC.hours.map((h) => (
                    <p key={h.day} className="text-white text-sm">
                      <span className="font-medium">{h.day}:</span>{" "}
                      <span className="text-white/70">{h.hours}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
