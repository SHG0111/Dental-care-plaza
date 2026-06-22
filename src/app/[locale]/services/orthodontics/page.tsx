import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("orthodontics")!;
export const metadata: Metadata = { title: "Orthodontics", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
