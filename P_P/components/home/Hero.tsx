import Link from "next/link";
import { heroFeatures, site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0F1F2F]">
      {/* Background images */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-bg.png')" }} />
      </div>
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg,rgba(15,31,47,.75) 0%,rgba(15,31,63,.85) 50%,rgba(15,31,47,.75) 100%)" }}
      />

      <div className="relative z-10 pt-16 pb-[170px] md:pt-[80px] md:pb-[190px] text-center px-5">
        <h1 className="font-display italic font-semibold text-[34px] sm:text-[44px] md:text-[72px] leading-[1.1] text-[#C9A227]">
          {site.tagline}
        </h1>
        <div className="mx-auto mt-3 w-24 h-[2px] bg-[#C9A227]" />
        <p className="font-poppins font-semibold text-white text-[16px] md:text-[22px] tracking-[1.5px] uppercase mt-5">
          {site.headline}
        </p>
        <p className="text-white/85 text-[15px] md:text-[18px] leading-[1.7] max-w-[640px] mx-auto mt-4">
          India-based exporter of premium spices and agricultural products, committed to quality, reliability and trusted business relationships.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link href="/products" className="px-8 h-[52px] inline-flex items-center justify-center bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all">
            Explore Our Products <i className="fa-solid fa-chevron-right ml-2 text-[11px]" />
          </Link>
          <Link href="/contact" className="px-8 h-[52px] inline-flex items-center justify-center border border-white/80 hover:bg-white/10 text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Gold wave + feature strip */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-[40px] md:h-[60px] block" aria-hidden="true">
          <path d="M0 60 C240 0 480 30 720 40 C960 30 1200 0 1440 60 L1440 60 L0 60Z" fill="#1E3A5F" />
          <path d="M0 42 C240 -4 480 22 720 32 C960 22 1200 -4 1440 42" fill="none" stroke="#C9A227" strokeWidth="3" />
        </svg>
        <div className="bg-[#1E3A5F] pb-5 pt-1">
          <div className="max-w-container grid grid-cols-2 md:grid-cols-4 gap-5 text-white">
            {heroFeatures.map((f) => (
              <div key={f.icon + f.label[0]} className="flex items-center justify-center gap-3">
                <i className={`fa-solid ${f.icon} text-[#C9A227] text-2xl`} />
                <span className="text-[13px] font-medium leading-tight">{f.label[0]}<br />{f.label[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
