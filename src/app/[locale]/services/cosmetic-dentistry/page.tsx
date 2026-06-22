import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("cosmetic-dentistry")!;
export const metadata: Metadata = { title: "Cosmetic Dentistry", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
