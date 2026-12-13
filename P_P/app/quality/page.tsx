import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { sourcingRegions } from "@/lib/site";

export const metadata: Metadata = { title: "Quality & Sourcing" };

export default function QualityPage() {
  return (
    <>
      <PageHero
        variant="import"
        crumb="Quality & Sourcing"
        title="Quality & Sourcing"
        subtitle="Quality begins with responsible sourcing and careful product selection."
        cta={{ href: "/contact", label: "DISCUSS YOUR REQUIREMENTS" }}
      />

      {/* Quality Philosophy */}
      <section className="py-[60px] md:py-[100px] bg-white">
        <div className="max-w-container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">OUR APPROACH</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2 mb-5">
              Quality You Can Trust
            </h2>
            <p className="text-[#444] leading-[1.8] mb-4">
              We believe quality begins with responsible sourcing and careful product selection. 
              We source directly from farmers as well as trusted suppliers to meet the specific 
              quality and quantity requirements of international buyers.
            </p>
            <p className="text-[#444] leading-[1.8] mb-6">
              Every product is selected and inspected according to buyer specifications. We arrange 
              required laboratory testing through suitable laboratories, including product quality, 
              moisture, pesticide residues and other applicable parameters as requested by buyers 
              and required by destination markets.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-l-4 border-[#C9A227] bg-[#F5F7FA] p-4 rounded">
                <i className="fa-solid fa-seedling text-[#2E7D32] text-2xl mb-2" />
                <div className="font-poppins font-bold text-[#1E3A5F]">Direct Sourcing</div>
                <p className="text-[13px] mt-1">From farmers and trusted suppliers</p>
              </div>
              <div className="border-l-4 border-[#C9A227] bg-[#F5F7FA] p-4 rounded">
                <i className="fa-solid fa-flask text-[#0277BD] text-2xl mb-2" />
                <div className="font-poppins font-bold text-[#1E3A5F]">Lab Testing</div>
                <p className="text-[13px] mt-1">Through accredited laboratories</p>
              </div>
            </div>
          </div>
          <div className="relative rounded-[8px] overflow-hidden shadow-xl h-[360px] md:h-[440px]">
            <Image src="/images/hero-bg.png" alt="Quality Spices" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1E3A5F]/90 to-transparent p-6 text-white font-poppins font-semibold">
              Carefully Selected & Inspected
            </div>
          </div>
        </div>
      </section>

      {/* Sourcing Regions */}
      <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
        <div className="max-w-container">
          <div className="text-center mb-10 md:mb-14">
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">SOURCING NETWORK</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2">
              Our Sourcing Regions
            </h2>
            <p className="text-[#666] mt-3 max-w-[600px] mx-auto">
              We source from the best agricultural regions across India, known for their quality produce.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sourcingRegions.map((item) => (
              <div key={item.product} className="bg-white border border-[#E8E8E8] rounded-[8px] p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 flex items-center justify-center mx-auto mb-4">
                  <i className="fa-solid fa-location-dot text-[#C9A227] text-2xl" />
                </div>
                <h4 className="font-poppins font-semibold text-[#1A1A1A] text-[17px] mb-2">{item.product}</h4>
                <p className="text-[14px] text-[#666]">{item.regions}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Process */}
      <section className="py-[60px] md:py-[100px] bg-white">
        <div className="max-w-container">
          <div className="text-center mb-10 md:mb-14">
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">OUR PROCESS</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2">
              Quality Assurance Steps
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center mx-auto mb-4 font-poppins font-bold text-2xl">01</div>
              <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-2">Selection</h4>
              <p className="text-[14px] text-[#666]">Products selected according to buyer specifications and quality parameters.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center mx-auto mb-4 font-poppins font-bold text-2xl">02</div>
              <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-2">Inspection</h4>
              <p className="text-[14px] text-[#666]">Pre-shipment inspection for quality, quantity and specification compliance.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center mx-auto mb-4 font-poppins font-bold text-2xl">03</div>
              <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-2">Testing</h4>
              <p className="text-[14px] text-[#666]">Laboratory testing for moisture, pesticide residues and other parameters.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#C9A227] text-white flex items-center justify-center mx-auto mb-4 font-poppins font-bold text-2xl">04</div>
              <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-2">Packaging</h4>
              <p className="text-[14px] text-[#666]">Proper grading, suitable packaging and export standards maintained.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-[60px] md:py-[80px] bg-[#1E3A5F]">
        <div className="max-w-container">
          <div className="max-w-[800px] mx-auto text-center">
            <h2 className="text-white font-poppins font-semibold text-[26px] md:text-[34px] mb-6">
              Our Commitment
            </h2>
            <p className="text-white/85 text-[16px] leading-[1.8] mb-4">
              Our commitment is to deliver the quality our buyers expect, fulfil every agreed requirement 
              and build long-term business relationships through reliability, transparency and trust.
            </p>
            <p className="text-white/85 text-[16px] leading-[1.8]">
              We also focus on proper grading, suitable packaging and export standards to maintain 
              product quality throughout transportation.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center mt-8 px-8 h-[50px] bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all"
            >
              Discuss Your Requirements <i className="fa-solid fa-arrow-right ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
