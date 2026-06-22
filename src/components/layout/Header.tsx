"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { Menu, X, Phone, Calendar, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLINIC } from "@/lib/constants";
import Button from "@/components/ui/Button";

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
    children: [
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
  },
  {
    label: "Our Dentists",
    href: "/dentists",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Header() {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
      role="banner"
    >
      {/* Top bar */}
      <div
        className={cn(
          "hidden lg:flex items-center justify-between px-6 py-1.5 text-xs transition-all",
          isScrolled ? "h-0 overflow-hidden py-0" : "bg-primary/5 text-text-secondary"
        )}
      >
        <div className="flex items-center gap-6">
          <a href={`tel:${CLINIC.phone}`} className="hover:text-primary transition-colors">
            {CLINIC.phone}
          </a>
          <span>{CLINIC.address.line1}, {CLINIC.address.city}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Sat - Thu: 9:00 AM - 9:00 PM</span>
          <a
            href={`mailto:${CLINIC.email}`}
            className="hover:text-primary transition-colors"
          >
            {CLINIC.email}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={cn(
          "container-wide flex items-center justify-between transition-all",
          isScrolled ? "py-3" : "py-4"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          aria-label="Plaza Dental Care - Home"
        >
          <div className="h-9 w-9 rounded-lg gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-lg text-text-primary leading-tight block">
              Plaza Dental
            </span>
            <span className="text-xs text-text-muted leading-tight block">
              Care Center
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-1",
                  isScrolled
                    ? "text-text-secondary hover:text-primary hover:bg-primary/5"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                )}
                aria-haspopup={item.children ? "true" : undefined}
                aria-expanded={activeDropdown === item.label}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      activeDropdown === item.label && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                )}
              </Link>
              {item.children && activeDropdown === item.label && (
                <div
                  className="absolute top-full ltr:left-0 rtl:right-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-neutral-dark/50 py-2 animate-in fade-in"
                  role="menu"
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2.5 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 transition-colors"
                      role="menuitem"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${CLINIC.phone}`}
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium transition-colors",
              isScrolled ? "text-text-secondary hover:text-primary" : "text-white/80 hover:text-white"
            )}
            aria-label={`Call us at ${CLINIC.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">{CLINIC.phone}</span>
          </a>
          <Button size="sm" leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}>
            Book Now
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? (
            <X className={cn("h-6 w-6", isScrolled ? "text-text-primary" : "text-white")} aria-hidden="true" />
          ) : (
            <Menu className={cn("h-6 w-6", isScrolled ? "text-text-primary" : "text-white")} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-0 top-0 bg-white z-50 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between p-4 border-b border-neutral-dark">
            <Link href="/" className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
              <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-base">P</span>
              </div>
              <span className="font-bold text-text-primary">Plaza Dental</span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="h-10 w-10 inline-flex items-center justify-center rounded-lg"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="p-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-text-primary font-medium rounded-lg hover:bg-primary/5 hover:text-primary transition-colors"
                  onClick={() => {
                    if (!item.children) setIsMenuOpen(false);
                  }}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ltr:ml-4 rtl:mr-4 space-y-1 pb-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-text-secondary rounded-lg hover:bg-primary/5 hover:text-primary transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-3">
              <Button fullWidth size="lg" leftIcon={<Calendar className="h-5 w-5" aria-hidden="true" />}>
                Book Appointment
              </Button>
              <a
                href={`tel:${CLINIC.phone}`}
                className="flex items-center justify-center gap-2 w-full px-6 py-3 text-base font-semibold rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {CLINIC.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
