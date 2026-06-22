import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
export const metadata: Metadata = { title: "Terms of Service", description: "Plaza Dental Care's terms of service." };
export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Terms of Service" }]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <h1 className="text-3xl font-bold text-text-primary mb-8">Terms of Service</h1>
          <div className="space-y-6 text-text-secondary leading-relaxed">
            <p>Last updated: January 1, 2026</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">1. Acceptance of Terms</h2>
            <p>By accessing and using this website, you accept and agree to be bound by these Terms of Service.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">2. Medical Disclaimer</h2>
            <p>The information on this website is for informational purposes only and does not constitute medical advice.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">3. Appointment Policy</h2>
            <p>Appointments are subject to availability. We require 24-hour notice for cancellations.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">4. Intellectual Property</h2>
            <p>All content on this website is the property of Plaza Dental Care and protected by applicable laws.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">5. Limitation of Liability</h2>
            <p>Plaza Dental Care shall not be liable for any damages arising from the use of this website or our services.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">6. Contact</h2>
            <p>For questions about these terms, contact us at info@plazadentalcare.com.</p>
          </div>
        </div>
      </section>
    </>
  );
}
