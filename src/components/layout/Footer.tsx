import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Globe, Camera, Play } from "lucide-react";
import { CLINIC } from "@/lib/constants";

const footerLinks = {
  services: [
    { label: "Dental Implants", href: "/services/dental-implants" },
    { label: "Cosmetic Dentistry", href: "/services/cosmetic-dentistry" },
    { label: "Teeth Whitening", href: "/services/teeth-whitening" },
    { label: "Root Canal Treatment", href: "/services/root-canal-treatment" },
    { label: "Dental Crowns", href: "/services/dental-crowns" },
    { label: "Veneers", href: "/services/veneers" },
    { label: "Orthodontics", href: "/services/orthodontics" },
    { label: "Pediatric Dentistry", href: "/services/pediatric-dentistry" },
    { label: "Emergency Dentistry", href: "/services/emergency-dentistry" },
    { label: "General Dentistry", href: "/services/general-dentistry" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Dentists", href: "/dentists" },
    { label: "Smile Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Careers", href: "/careers" },
  ],
};

export default function Footer({ locale }: { locale?: string }) {
  const isRtl = locale === "ar";
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-primary text-white" role="contentinfo">
      {/* Main footer */}
      <div className="container-wide py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5" aria-label="Plaza Dental Care - Home">
              <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <div>
                <span className="font-bold text-lg leading-tight block">Plaza Dental</span>
                <span className="text-xs text-white/60 leading-tight block">Care Center</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {CLINIC.description}
            </p>
            <div className="flex gap-3">
              <a
                href={CLINIC.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Globe className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={CLINIC.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Camera className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={CLINIC.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Subscribe to our YouTube channel"
              >
                <Play className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-base mb-5">Our Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="flex items-start gap-3 text-white/60 text-sm hover:text-white transition-colors"
                >
                  <Phone className={`h-4 w-4 mt-0.5 shrink-0 ${isRtl ? "order-last" : ""}`} aria-hidden="true" />
                  <span>{CLINIC.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-start gap-3 text-white/60 text-sm hover:text-white transition-colors"
                >
                  <Mail className={`h-4 w-4 mt-0.5 shrink-0 ${isRtl ? "order-last" : ""}`} aria-hidden="true" />
                  <span>{CLINIC.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin className={`h-4 w-4 mt-0.5 shrink-0 ${isRtl ? "order-last" : ""}`} aria-hidden="true" />
                  <span>
                    {CLINIC.address.line1}, {CLINIC.address.line2}
                    <br />
                    {CLINIC.address.landmark}, {CLINIC.address.city}
                  </span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <Clock className={`h-4 w-4 mt-0.5 shrink-0 ${isRtl ? "order-last" : ""}`} aria-hidden="true" />
                  <div>
                    {CLINIC.hours.map((h) => (
                      <span key={h.day} className="block">
                        {h.day}: {h.hours}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>&copy; {currentYear} Plaza Dental Care Center. All rights reserved.</p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
