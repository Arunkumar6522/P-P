import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ServiceGrid from "@/components/ui/ServiceGrid";
import { importDocuments, importServices, importSteps } from "@/lib/site";

export const metadata: Metadata = { title: "Import Services" };

export default function ImportPage() {
  return (
    <>
      <PageHero
        variant="import"
        crumb="Import"
        title="Import Services"
        subtitle="Source globally, receive locally. We manage the journey from overseas supplier to your door."
        cta={{ href: "/contact", label: "START AN IMPORT ENQUIRY" }}
      />
      <ServiceGrid title="What We Do for Importers" items={importServices} accent="blue" />

      <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
        <div className="max-w-container grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[32px] mb-6">Import Process</h2>
            <ol className="space-y-5">
              {importSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-[#0277BD] text-white font-poppins font-bold flex items-center justify-center">{i + 1}</span>
                  <div><h4 className="font-poppins font-semibold text-[#1A1A1A]">{s.title}</h4><p className="text-[14px]">{s.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-white border border-[#E8E8E8] rounded-[8px] p-8">
            <h3 className="font-poppins font-semibold text-[20px] text-[#1A1A1A] mb-5">Documents We Prepare</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-[14px]">
              {importDocuments.map((d) => (
                <div key={d}><i className="fa-solid fa-file-lines text-[#0277BD] mr-2" />{d}</div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-[#0277BD]/10 rounded text-[13px] text-[#1E3A5F]">
              <i className="fa-solid fa-circle-info mr-2" />Exact requirements vary by product and country; we confirm them before you commit.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
