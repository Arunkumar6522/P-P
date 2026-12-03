import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Faq from "@/components/ui/Faq";
import { values } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero crumb="About Us" title="About P&P Prime Exim" subtitle="A trading partner that treats every consignment like its own." />

      <section className="py-[60px] md:py-[100px] bg-white">
        <div className="max-w-container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">WHO WE ARE</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2 mb-5">Import and export, done properly</h2>
            <p className="leading-[1.8] mb-4">P&amp;P Prime Exim connects buyers and suppliers across borders. We take on the parts of international trade that slow businesses down — finding reliable counterparties, getting paperwork right, and moving cargo on time.</p>
            <p className="leading-[1.8] mb-6">Whether you are bringing materials in for your own production or taking finished goods to new markets, our team manages the process from first enquiry to final delivery.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-l-4 border-[#C9A227] bg-[#F5F7FA] p-4 rounded"><div className="font-poppins font-bold text-[#1E3A5F] text-lg">Our Mission</div><p className="text-[13px] mt-1">Make cross-border trade simple, transparent and dependable.</p></div>
              <div className="border-l-4 border-[#C9A227] bg-[#F5F7FA] p-4 rounded"><div className="font-poppins font-bold text-[#1E3A5F] text-lg">Our Vision</div><p className="text-[13px] mt-1">A trusted trade bridge between growing markets.</p></div>
            </div>
          </div>
          <div className="relative rounded-[8px] overflow-hidden shadow-xl h-[360px] md:h-[440px]">
            <Image src="/images/hero-bg.png" alt="Container terminal" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1E3A5F]/90 to-transparent p-6 text-white font-poppins font-semibold">Moving cargo by sea, air and road</div>
          </div>
        </div>
      </section>

      <section className="py-[60px] md:py-[100px] bg-[#1E3A5F]">
        <div className="max-w-container">
          <h2 className="text-center text-white font-poppins font-semibold text-[26px] md:text-[34px] mb-12">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white/10 border border-white/20 rounded-[8px] p-6 text-white">
                <i className={`fa-solid ${v.icon} text-[#C9A227] text-3xl mb-4`} />
                <h4 className="font-poppins font-semibold mb-2">{v.title}</h4>
                <p className="text-white/80 text-[14px]">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
