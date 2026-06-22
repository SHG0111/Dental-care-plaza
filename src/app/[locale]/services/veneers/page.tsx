import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("veneers")!;
export const metadata: Metadata = { title: "Veneers", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
