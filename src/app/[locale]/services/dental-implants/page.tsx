import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("dental-implants")!;
export const metadata: Metadata = { title: "Dental Implants", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
