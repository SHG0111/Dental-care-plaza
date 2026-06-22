import Image from "next/image";
import Card from "./Card";

interface DoctorCardProps {
  name: string;
  title: string;
  description: string;
  image: string;
  specialties: string[];
}

export default function DoctorCard({
  name,
  title,
  description,
  image,
  specialties,
}: DoctorCardProps) {
  return (
    <Card className="h-full text-center" padding="none">
      <div className="relative h-64 md:h-72 bg-neutral overflow-hidden rounded-t-2xl">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="text-xl font-bold text-text-primary">{name}</h3>
        <p className="text-primary font-medium text-sm mt-1">{title}</p>
        <p className="text-text-secondary text-sm leading-relaxed mt-4 line-clamp-3">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 justify-center mt-5">
          {specialties.map((s) => (
            <span
              key={s}
              className="inline-block text-xs font-medium px-3 py-1.5 rounded-full bg-primary/5 text-primary"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
