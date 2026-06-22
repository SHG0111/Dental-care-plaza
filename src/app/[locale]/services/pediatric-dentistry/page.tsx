import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("pediatric-dentistry")!;
export const metadata: Metadata = { title: "Pediatric Dentistry", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
