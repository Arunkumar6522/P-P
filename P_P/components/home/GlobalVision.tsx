import Link from "next/link";

export default function GlobalVision() {
  return (
    <section className="py-[60px] md:py-[100px] bg-[#1E3A5F]">
      <div className="max-w-container text-center">
        <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">OUR GLOBAL VISION</span>
        <h2 className="text-white font-poppins font-semibold text-[26px] md:text-[34px] mt-3 mb-5 max-w-[800px] mx-auto">
          Building meaningful international partnerships
        </h2>
        <p className="text-white/85 text-[15px] md:text-[17px] leading-[1.8] max-w-[700px] mx-auto mb-8">
          Connecting India's finest agricultural products with businesses around the world. We aim to establish P&P Prime Exim as a recognised and trusted international brand through excellence, innovation and continuous growth.
        </p>
        <div className="grid sm:grid-cols-3 gap-6 max-w-[900px] mx-auto mt-10">
          <div className="bg-white/10 border border-white/20 rounded-[8px] p-6">
            <i className="fa-solid fa-globe text-[#C9A227] text-4xl mb-4" />
            <h4 className="text-white font-poppins font-semibold text-[18px] mb-2">Global Reach</h4>
            <p className="text-white/70 text-[14px]">Exporting to markets across Middle East, Europe, Asia-Pacific, Africa and the Americas.</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-[8px] p-6">
            <i className="fa-solid fa-handshake text-[#C9A227] text-4xl mb-4" />
            <h4 className="text-white font-poppins font-semibold text-[18px] mb-2">Trusted Partnerships</h4>
            <p className="text-white/70 text-[14px]">Building long-lasting relationships with importers, wholesalers and distributors worldwide.</p>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-[8px] p-6">
            <i className="fa-solid fa-award text-[#C9A227] text-4xl mb-4" />
            <h4 className="text-white font-poppins font-semibold text-[18px] mb-2">Quality Excellence</h4>
            <p className="text-white/70 text-[14px]">Premium products meeting international standards and buyer specifications.</p>
          </div>
        </div>
        <Link href="/contact" className="inline-flex items-center mt-10 px-8 h-[52px] bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all">
          Let's Connect <i className="fa-solid fa-arrow-right ml-2" />
        </Link>
      </div>
    </section>
  );
}
