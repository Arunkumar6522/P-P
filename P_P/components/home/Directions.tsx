import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

export default function Directions() {
  return (
    <section className="py-[60px] md:py-[100px] bg-white">
      <div className="max-w-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">WHO WE ARE</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2 mb-5">
              Your Trusted Partner in Indian Agricultural Exports
            </h2>
            <p className="text-[#444] leading-[1.8] mb-4">
              {site.legalName} is an India-based exporter of spices and agricultural products, committed to delivering quality products through reliable sourcing, timely service and trusted business relationships.
            </p>
            <p className="text-[#444] leading-[1.8] mb-6">
              We believe that trust is earned through actions, quality is never compromised, and every commitment deserves to be fulfilled.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="px-6 h-[46px] inline-flex items-center justify-center bg-[#1E3A5F] hover:bg-[#162c49] text-white font-poppins font-semibold text-[13px] rounded-[4px] transition-all">
                Learn More About Us
              </Link>
              <Link href="/products" className="px-6 h-[46px] inline-flex items-center justify-center border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-white font-poppins font-semibold text-[13px] rounded-[4px] transition-all">
                View Our Products
              </Link>
            </div>
          </div>
          <div className="relative rounded-[8px] overflow-hidden shadow-xl h-[360px] md:h-[440px]">
            <Image src="/images/hero-bg.png" alt="Indian Spices" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1E3A5F]/90 to-transparent p-6 text-white font-poppins font-semibold">
              Premium Indian Spices & Agricultural Products
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
