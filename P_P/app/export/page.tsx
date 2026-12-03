import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ServiceGrid from "@/components/ui/ServiceGrid";
import RegionTabs from "@/components/export/RegionTabs";
import CtaBand from "@/components/ui/CtaBand";
import { exportServices } from "@/lib/site";

export const metadata: Metadata = { title: "Export Services" };

export default function ExportPage() {
  return (
    <>
      <PageHero
        variant="export"
        crumb="Export"
        title="Export Services"
        subtitle="Reach international buyers with compliant paperwork, secure packing and dependable shipping."
        cta={{ href: "/contact", label: "START AN EXPORT ENQUIRY" }}
      />
      <ServiceGrid title="What We Do for Exporters" items={exportServices} accent="green" />
      <RegionTabs />
      <CtaBand variant="green" title="Have goods ready to export?" text="Send us product details and destination — we'll plan the rest." button="GET AN EXPORT QUOTE" />
    </>
  );
}
