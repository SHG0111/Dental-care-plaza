import type { Metadata } from "next";
import { Briefcase, Heart, GraduationCap, Users } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Plaza Dental Care team. We're looking for talented dental professionals in Alexandria.",
};

const benefits = [
  { icon: Heart, title: "Healthcare Benefits", description: "Comprehensive health insurance for you and your family." },
  { icon: GraduationCap, title: "Continuing Education", description: "Ongoing training and professional development." },
  { icon: Users, title: "Collaborative Team", description: "Work with experienced specialists in a supportive environment." },
  { icon: Briefcase, title: "Career Growth", description: "Clear advancement paths and leadership opportunities." },
];

const positions = [
  { title: "General Dentist", type: "Full-time", location: "Alexandria", description: "Seeking an experienced general dentist. Valid Egyptian Dental License and 3+ years experience required." },
  { title: "Dental Hygienist", type: "Full-time", location: "Alexandria", description: "Join our hygiene team. Current Egyptian licensing required." },
  { title: "Dental Assistant", type: "Full-time", location: "Alexandria", description: "Support our clinical team. Training provided." },
  { title: "Front Desk Receptionist", type: "Full-time", location: "Alexandria", description: "First point of contact. Arabic/English fluency required." },
];

export default function CareersPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Careers" }]} />
      <section className="section-padding bg-gradient-to-b from-primary/5 to-white">
        <div className="container-wide">
          <SectionHeader label="Careers" title="Join Our Team" description="We're always looking for talented, compassionate individuals to join our growing family." />
        </div>
      </section>
      <section className="section-padding -mt-8">
        <div className="container-wide">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((b) => (
              <Card key={b.title} className="text-center">
                <b.icon className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-bold text-text-primary mb-2">{b.title}</h3>
                <p className="text-sm text-text-secondary">{b.description}</p>
              </Card>
            ))}
          </div>
          <SectionHeader label="Open Positions" title="Current Openings" description="Explore our current job openings." />
          <div className="space-y-4 mt-8">
            {positions.map((p) => (
              <Card key={p.title}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-text-primary">{p.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">{p.type}</span>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-accent/10 text-accent-dark">{p.location}</span>
                    </div>
                    <p className="text-sm text-text-secondary mt-3">{p.description}</p>
                  </div>
                  <Button className="shrink-0">Apply Now</Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-text-secondary mb-2">Don&apos;t see the right position?</p>
            <p className="text-text-muted text-sm">Send your CV to careers@plazadentalcare.com</p>
          </div>
        </div>
      </section>
    </>
  );
}
