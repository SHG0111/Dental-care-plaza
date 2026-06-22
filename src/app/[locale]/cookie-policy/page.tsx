import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
export const metadata: Metadata = { title: "Cookie Policy", description: "Plaza Dental Care's cookie policy." };
export default function CookiePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <h1 className="text-3xl font-bold text-text-primary mb-8">Cookie Policy</h1>
          <div className="space-y-6 text-text-secondary leading-relaxed">
            <p>Last updated: January 1, 2026</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">1. What Are Cookies</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They help us improve your browsing experience.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">2. How We Use Cookies</h2>
            <p>We use cookies for essential website functions, analytics to understand how visitors use our site, and to improve our services.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">3. Types of Cookies We Use</h2>
            <p><strong>Essential:</strong> Required for basic website functionality. <strong>Analytics:</strong> Help us understand site usage patterns. <strong>Preference:</strong> Remember your settings.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">4. Managing Cookies</h2>
            <p>You can control and manage cookies through your browser settings.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">5. Contact</h2>
            <p>For questions about our cookie policy, contact us at info@plazadentalcare.com.</p>
          </div>
        </div>
      </section>
    </>
  );
}
