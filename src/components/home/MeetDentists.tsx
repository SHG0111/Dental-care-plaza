import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import DoctorCard from "@/components/ui/DoctorCard";
import Button from "@/components/ui/Button";
import { dentists } from "@/data/dentists";

export default function MeetDentists() {
  return (
    <section className="section-padding bg-neutral" aria-labelledby="dentists-heading">
      <div className="container-wide">
        <SectionHeader
          label="Our Team"
          title="Meet Your Dental Care Experts"
          description="Our team of experienced specialists is dedicated to providing you with exceptional dental care in a comfortable, professional environment."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {dentists.map((dentist) => (
            <DoctorCard
              key={dentist.id}
              name={dentist.name}
              title={dentist.title}
              description={dentist.description}
              image={dentist.image}
              specialties={dentist.specialties}
            />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/dentists">
            <Button variant="outline" size="lg" rightIcon={<ArrowLeft className="h-5 w-5" />}>
              Meet Our Full Team
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
