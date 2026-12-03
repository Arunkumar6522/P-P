import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import QuoteForm from "@/components/contact/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero variant="contact" crumb="Contact Us" title="Contact & Quote" subtitle="Tell us about your shipment — we respond within one working day." />
      <section className="py-16 md:py-[100px] bg-white">
        <div className="max-w-container grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-[#1E3A5F] text-white rounded-[8px] p-8">
              <h3 className="font-poppins font-semibold text-[20px] mb-6">Get in touch</h3>
              <div className="space-y-5 text-[14px]">
                <div className="flex gap-4"><i className="fa-solid fa-location-dot text-[#C9A227] mt-1" /><span>{site.name}<br />{site.address}</span></div>
                <div className="flex gap-4"><i className="fa-solid fa-phone text-[#C9A227] mt-1" /><span>{site.phone}</span></div>
                <div className="flex gap-4"><i className="fa-solid fa-envelope text-[#C9A227] mt-1" /><span>{site.email}</span></div>
                <div className="flex gap-4"><i className="fa-solid fa-clock text-[#C9A227] mt-1" /><span>{site.hours}</span></div>
              </div>
            </div>
            <div className="bg-[#F5F7FA] border border-[#E8E8E8] rounded-[8px] p-6 text-[13px]">
              <i className="fa-solid fa-circle-info text-[#C9A227] mr-2" />Contact details above are placeholders — edit them in <code>lib/site.ts</code>.
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
