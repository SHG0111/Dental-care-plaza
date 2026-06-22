import type { Metadata } from "next";
import { Calendar, Phone } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Schedule your dental appointment at Plaza Dental Care. Easy online booking for new and existing patients in Alexandria.",
};

const services = ["General Checkup & Cleaning", "Dental Implants", "Cosmetic Dentistry Consultation", "Teeth Whitening", "Root Canal Treatment", "Dental Crowns", "Veneers", "Orthodontics Consultation", "Pediatric Dentistry", "Emergency Visit", "Other"];

export default function AppointmentPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Book Appointment" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Book Appointment" title="Schedule Your Visit" description="Ready to transform your smile? Fill out the form below and our team will confirm your appointment shortly." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <Card padding="lg" hover={false}>
                <form className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="apt-name" className="block text-sm font-medium text-text-primary mb-1.5">Full Name <span className="text-error">*</span></label>
                      <input id="apt-name" type="text" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="apt-phone" className="block text-sm font-medium text-text-primary mb-1.5">Phone <span className="text-error">*</span></label>
                      <input id="apt-phone" type="tel" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" placeholder="+20 123 456 7890" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="apt-email" className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
                      <input id="apt-email" type="email" className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" placeholder="your@email.com" />
                    </div>
                    <div>
                      <label htmlFor="apt-service" className="block text-sm font-medium text-text-primary mb-1.5">Service <span className="text-error">*</span></label>
                      <select id="apt-service" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors">
                        <option value="">Select a service</option>
                        {services.map((s) => (<option key={s} value={s}>{s}</option>))}
                      </select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="apt-date" className="block text-sm font-medium text-text-primary mb-1.5">Preferred Date <span className="text-error">*</span></label>
                      <input id="apt-date" type="date" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="apt-time" className="block text-sm font-medium text-text-primary mb-1.5">Preferred Time <span className="text-error">*</span></label>
                      <select id="apt-time" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors">
                        <option value="">Select time</option>
                        {["09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"].map((t) => (
                          <option key={t} value={t}>{t.slice(0,2)}:{t.slice(2)} {+t.slice(0,2) >= 12 ? "PM" : "AM"}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="apt-notes" className="block text-sm font-medium text-text-primary mb-1.5">Additional Notes</label>
                    <textarea id="apt-notes" rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none" placeholder="Any special requirements or questions?" />
                  </div>
                  <Button type="submit" size="lg" fullWidth leftIcon={<Calendar className="h-5 w-5" aria-hidden="true" />}>Request Appointment</Button>
                  <p className="text-xs text-text-muted text-center">We&apos;ll confirm your appointment within 24 hours. For urgent cases, please call us directly.</p>
                </form>
              </Card>
            </div>
            <div className="lg:col-span-2 space-y-6">
              <Card hover={false}><h3 className="font-bold text-text-primary mb-4">Why Choose Plaza Dental?</h3>
                <ul className="space-y-3">{[["Same-day appointments"],["Experienced specialist team"],["Modern, comfortable facility"],["Flexible payment options"],["Free insurance verification"]].map(([item]) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary"><span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />{item}</li>
                ))}</ul>
              </Card>
              <Card hover={false} className="gradient-primary text-white">
                <h3 className="font-bold text-lg mb-2">Need Urgent Care?</h3>
                <p className="text-white/80 text-sm mb-4">We offer emergency appointments for urgent dental needs.</p>
                <a href={`tel:${CLINIC.phoneEmergency}`} className="inline-flex items-center gap-2 bg-white/20 rounded-xl px-5 py-3 text-sm font-semibold hover:bg-white/30 transition-colors">
                  <Phone className="h-4 w-4" aria-hidden="true" />{CLINIC.phoneEmergency}</a>
              </Card>
              <Card hover={false}><h3 className="font-bold text-text-primary mb-4">Working Hours</h3>
                <div className="space-y-2">{CLINIC.hours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm"><span className="text-text-primary font-medium">{h.day}</span><span className="text-text-secondary">{h.hours}</span></div>
                ))}</div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
