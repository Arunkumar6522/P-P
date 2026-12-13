import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Faq from "@/components/ui/Faq";
import { values, site } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero 
        crumb="About Us" 
        title="About P&P Prime Exim" 
        subtitle="Passion to build a trusted brand in the global market." 
      />

      {/* Who We Are */}
      <section className="py-[60px] md:py-[100px] bg-white">
        <div className="max-w-container grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">WHO WE ARE</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2 mb-5">
              Building Trust Through Quality
            </h2>
            <p className="leading-[1.8] mb-4">
              {site.legalName} is an India-based export company established with a passion to build 
              a trusted brand in the global market. Driven by ambition, dedication and continuous effort, 
              we aim to connect quality Indian spices and agricultural products with international customers.
            </p>
            <p className="leading-[1.8] mb-6">
              We believe that trust is earned through actions, quality is never compromised, 
              and every commitment deserves to be fulfilled.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-l-4 border-[#C9A227] bg-[#F5F7FA] p-4 rounded">
                <div className="font-poppins font-bold text-[#1E3A5F] text-lg">Our Mission</div>
                <p className="text-[13px] mt-1">
                  Deliver quality products without compromise, honour every commitment and ensure timely service.
                </p>
              </div>
              <div className="border-l-4 border-[#C9A227] bg-[#F5F7FA] p-4 rounded">
                <div className="font-poppins font-bold text-[#1E3A5F] text-lg">Our Vision</div>
                <p className="text-[13px] mt-1">
                  Establish P&P Prime Exim as a recognised and trusted international brand.
                </p>
              </div>
            </div>
          </div>
          <div className="relative rounded-[8px] overflow-hidden shadow-xl h-[360px] md:h-[440px]">
            <Image src="/images/hero-bg.png" alt="Indian Spices" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1E3A5F]/90 to-transparent p-6 text-white font-poppins font-semibold">
              Premium Indian Agricultural Products
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Details */}
      <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
        <div className="max-w-container">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E8E8E8] rounded-[8px] p-8">
              <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 flex items-center justify-center mb-5">
                <i className="fa-solid fa-eye text-[#C9A227] text-3xl" />
              </div>
              <h3 className="font-poppins font-bold text-[22px] text-[#1A1A1A] mb-4">Our Vision</h3>
              <p className="text-[15px] leading-[1.8] text-[#444]">
                To establish P&P Prime Exim as a recognised and trusted international brand, 
                building strong global partnerships and taking our business to the next level 
                through excellence, innovation and continuous growth.
              </p>
            </div>
            <div className="bg-white border border-[#E8E8E8] rounded-[8px] p-8">
              <div className="w-16 h-16 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center mb-5">
                <i className="fa-solid fa-bullseye text-[#1E3A5F] text-3xl" />
              </div>
              <h3 className="font-poppins font-bold text-[22px] text-[#1A1A1A] mb-4">Our Mission</h3>
              <p className="text-[15px] leading-[1.8] text-[#444]">
                To deliver quality products without compromise, honour every commitment, 
                ensure timely service and build long-lasting relationships with customers 
                through reliability, transparency and dedication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-[60px] md:py-[100px] bg-white">
        <div className="max-w-container">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">OUR COMMITMENT</span>
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mt-2 mb-6">
              Customer Satisfaction First
            </h2>
            <p className="text-[#444] text-[16px] leading-[1.8] mb-4">
              At P&P Prime Exim, customer satisfaction is at the heart of everything we do. 
              We believe in keeping our promises, respecting delivery timelines and maintaining 
              uncompromising quality standards.
            </p>
            <p className="text-[#444] text-[16px] leading-[1.8] mb-4">
              Our goal is not simply to complete one transaction, but to build relationships 
              that last for generations. We strive to become a business partner our customers 
              can confidently rely on, shipment after shipment.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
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

      {/* CTA */}
      <section className="py-12 md:py-[80px] bg-[#C9A227]">
        <div className="max-w-container text-center">
          <h2 className="text-white font-poppins font-bold text-[24px] md:text-[34px] mb-3">
            Let's Build Business Together
          </h2>
          <p className="text-white/90 text-[15px] md:text-[17px] mb-8 max-w-[640px] mx-auto">
            Your trusted partner in Indian agricultural exports. Let's connect and explore opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-10 h-[54px] font-poppins font-semibold text-[14px] rounded-[4px] transition-all bg-[#1E3A5F] hover:bg-[#162c49] text-white"
          >
            CONTACT US <i className="fa-solid fa-arrow-right-long ml-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
