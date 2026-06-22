import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import ServicesOverview from "@/components/home/ServicesOverview";
import MeetDentists from "@/components/home/MeetDentists";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import BeforeAfterGallery from "@/components/home/BeforeAfterGallery";
import PatientTestimonials from "@/components/home/PatientTestimonials";
import InsurancePartners from "@/components/home/InsurancePartners";
import PricingOverview from "@/components/home/PricingOverview";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import BlogSection from "@/components/home/BlogSection";
import FAQSection from "@/components/home/FAQSection";
import GoogleMapsSection from "@/components/home/GoogleMapsSection";

export default function Home() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            name: "Plaza Dental Care",
            alternateName: "مركز بلازا لرعاية الأسنان",
            description: "Premium dental clinic in Alexandria offering general, cosmetic, and restorative dentistry.",
            url: "https://plaza-dental-care.vercel.app",
            telephone: "+20 123 456 7890",
            email: "info@plazadentalcare.com",
            medicalSpecialty: "Dentistry",
            areaServed: ["Alexandria", "Egypt"],
            availableLanguage: ["Arabic", "English"],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Al-Ajami, Abou Youssef",
              addressLocality: "Alexandria",
              addressRegion: "Alexandria Governorate",
              addressCountry: "EG",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 31.145,
              longitude: 29.818,
            },
            openingHoursSpecification: [
              { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "21:00" },
              { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "14:00", closes: "21:00" },
            ],
            sameAs: [
              "https://facebook.com/plazadentalcare",
              "https://instagram.com/plazadentalcare",
              "https://youtube.com/@plazadentalcare",
            ],
          }),
        }}
      />
      <HeroSection />
      <TrustIndicators />
      <ServicesOverview />
      <MeetDentists />
      <WhyChooseUs />
      <BeforeAfterGallery />
      <PatientTestimonials />
      <InsurancePartners />
      <PricingOverview />
      <AppointmentCTA />
      <BlogSection />
      <FAQSection />
      <GoogleMapsSection />
    </>
  );
}
