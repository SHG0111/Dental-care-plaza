import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("emergency-dentistry")!;
export const metadata: Metadata = { title: "Emergency Dentistry", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
