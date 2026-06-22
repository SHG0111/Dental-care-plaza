import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
export const metadata: Metadata = { title: "Privacy Policy", description: "Plaza Dental Care's privacy policy." };
export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <h1 className="text-3xl font-bold text-text-primary mb-8">Privacy Policy</h1>
          <div className="space-y-6 text-text-secondary leading-relaxed">
            <p>Last updated: January 1, 2026</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, including your name, email address, phone number, and medical history when you book an appointment or contact us.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">2. How We Use Your Information</h2>
            <p>We use your information to provide dental services, process appointments, communicate with you about your care, and improve our services.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">3. Information Sharing</h2>
            <p>We do not sell your personal information. We may share information with third-party service providers who assist us in operating our practice.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">4. Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">5. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information. Contact us to exercise these rights.</p>
            <h2 className="text-xl font-bold text-text-primary mt-8">6. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at info@plazadentalcare.com.</p>
          </div>
        </div>
      </section>
    </>
  );
}
