import { Shield, Building, BadgeCheck } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const insurancePartners = [
  "Egyptian Health Insurance",
  "AXA Insurance Egypt",
  "Allianz Egypt",
  "GIG Insurance",
  "MetLife Egypt",
  "AIG Egypt",
];

export default function InsurancePartners() {
  return (
    <section className="section-padding bg-neutral" aria-labelledby="insurance-heading">
      <div className="container-wide">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-neutral-dark/50">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="flex-shrink-0 text-center lg:text-left">
              <Shield className="h-12 w-12 text-primary mx-auto lg:mx-0 mb-4" aria-hidden="true" />
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
                We Work With Your Insurance
              </h2>
              <p className="text-text-secondary max-w-md">
                We accept most major insurance plans. Our team will verify your coverage and help maximize your benefits.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 flex-grow">
              {insurancePartners.map((partner) => (
                <div
                  key={partner}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-neutral border border-neutral-dark/50"
                >
                  <Building className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-text-secondary">{partner}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-neutral-dark/50 flex items-center gap-2 text-sm text-text-muted justify-center">
            <BadgeCheck className="h-4 w-4 text-success" aria-hidden="true" />
            <span>Free insurance verification before your appointment</span>
          </div>
        </div>
      </div>
    </section>
  );
}
