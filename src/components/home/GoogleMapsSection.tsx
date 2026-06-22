import { MapPin, Phone, Clock } from "lucide-react";
import Card from "@/components/ui/Card";
import { CLINIC } from "@/lib/constants";

export default function GoogleMapsSection() {
  return (
    <section className="section-padding bg-neutral" aria-label="Location and map">
      <div className="container-wide">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Visit Our Clinic</h2>
            <div className="space-y-5">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-text-primary">Address</p>
                  <p className="text-sm text-text-secondary">
                    {CLINIC.address.line1}, {CLINIC.address.line2}
                    <br />
                    {CLINIC.address.landmark}
                    <br />
                    {CLINIC.address.city}, {CLINIC.address.governorate}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-text-primary">Phone</p>
                  <a href={`tel:${CLINIC.phone}`} className="text-sm text-primary hover:underline">
                    {CLINIC.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-text-primary">Working Hours</p>
                  <div className="text-sm text-text-secondary mt-1">
                    {CLINIC.hours.map((h) => (
                      <p key={h.day}>
                        {h.day}: {h.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden h-[400px] bg-neutral-dark border border-neutral-dark/50">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13645.6789!2d${CLINIC.coordinates.lng}!3d${CLINIC.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDA4JzQyLjAiTiAyOcKwNDknMDQuOCJF!5e0!3m2!1sen!2seg!4v1`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Plaza Dental Care Clinic Location"
                aria-label="Google Maps showing Plaza Dental Care location in Alexandria"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
