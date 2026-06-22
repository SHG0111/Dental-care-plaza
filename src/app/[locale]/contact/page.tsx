import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { CLINIC } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Plaza Dental Care. Book an appointment or find our clinic in Alexandria.",
};

const contactInfo = [
  { icon: MapPin, title: "Address", details: [`${CLINIC.address.line1}, ${CLINIC.address.line2}`, CLINIC.address.landmark, `${CLINIC.address.city}, ${CLINIC.address.governorate}`] },
  { icon: Phone, title: "Phone", details: [CLINIC.phone, CLINIC.phoneEmergency], isLink: true, href: `tel:${CLINIC.phone}` },
  { icon: Mail, title: "Email", details: [CLINIC.email], isLink: true, href: `mailto:${CLINIC.email}` },
  { icon: Clock, title: "Hours", details: CLINIC.hours.map((h) => `${h.day}: ${h.hours}`) },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Contact Us" title="We're Here to Help" description="Have a question or ready to book? Reach out through any of the channels below." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <Card key={info.title} padding="md" hover={false}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <info.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary mb-1">{info.title}</h3>
                      {info.details.map((detail, i) => (
                        info.isLink ? (
                          <a key={i} href={info.href} className="block text-sm text-text-secondary hover:text-primary">{detail}</a>
                        ) : (
                          <p key={i} className="text-sm text-text-secondary">{detail}</p>
                        )
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <Card padding="lg" hover={false}>
              <h2 className="text-xl font-bold text-text-primary mb-6">Send Us a Message</h2>
              <form className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1.5">Full Name <span className="text-error">*</span></label>
                    <input id="name" type="text" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">Email <span className="text-error">*</span></label>
                    <input id="email" type="email" required className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone-c" className="block text-sm font-medium text-text-primary mb-1.5">Phone Number</label>
                  <input id="phone-c" type="tel" className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors" placeholder="+20 123 456 7890" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-text-primary mb-1.5">Subject</label>
                  <select id="subject" className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors">
                    <option value="">Select a subject</option>
                    <option value="appointment">Book an Appointment</option>
                    <option value="question">General Question</option>
                    <option value="pricing">Pricing Inquiry</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1.5">Message <span className="text-error">*</span></label>
                  <textarea id="message" required rows={5} className="w-full px-4 py-3 rounded-xl border border-neutral-dark bg-white text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none" placeholder="How can we help you?" />
                </div>
                <Button type="submit" size="lg" fullWidth leftIcon={<Send className="h-5 w-5" aria-hidden="true" />}>Send Message</Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="rounded-2xl overflow-hidden h-[400px] border border-neutral-dark/50">
            <iframe src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13645.6789!2d${CLINIC.coordinates.lng}!3d${CLINIC.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDA4JzQyLjAiTiAyOcKwNDknMDQuOCJF!5e0!3m2!1sen!2seg!4v1`} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Plaza Dental Care Location" />
          </div>
        </div>
      </section>
    </>
  );
}
