import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("dental-crowns")!;
export const metadata: Metadata = { title: "Dental Crowns", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
