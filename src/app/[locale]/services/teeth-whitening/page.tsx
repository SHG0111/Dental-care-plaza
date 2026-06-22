import type { Metadata } from "next";
import { getServiceBySlug } from "@/data/services";
import ServiceDetail from "@/components/ui/ServiceDetail";
const service = getServiceBySlug("teeth-whitening")!;
export const metadata: Metadata = { title: "Teeth Whitening", description: service.shortDescription };
export default function Page() { return <ServiceDetail service={service} />; }
