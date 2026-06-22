import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("general-dentistry")!;
export const metadata: Metadata = { title: "General Dentistry", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
