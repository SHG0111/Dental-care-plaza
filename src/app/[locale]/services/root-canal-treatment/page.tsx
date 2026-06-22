import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("root-canal-treatment")!;
export const metadata: Metadata = { title: "Root Canal Treatment", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
