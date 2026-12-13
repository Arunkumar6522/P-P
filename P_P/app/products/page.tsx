import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { products } from "@/lib/site";

export const metadata: Metadata = { title: "Our Products" };

export default function ProductsPage() {
  return (
    <>
      <PageHero
        variant="export"
        crumb="Products"
        title="Our Products"
        subtitle="Premium Indian spices and agricultural products for international markets."
        cta={{ href: "/contact", label: "ENQUIRE NOW" }}
      />

      {/* Intro Section */}
      <section className="py-[60px] md:py-[80px] bg-white">
        <div className="max-w-container">
          <div className="max-w-[800px] mx-auto text-center">
            <p className="text-[#444] text-[16px] md:text-[17px] leading-[1.8]">
              We offer a diverse range of Indian spices and agricultural products for international markets. 
              Our product range includes premium-quality turmeric, red chilli, fresh mangoes and value-added agricultural products. 
              We focus on different product varieties, forms and specifications to meet the requirements of importers, wholesalers, 
              distributors and food processing industries.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      {products.map((product, index) => (
        <section 
          key={product.id} 
          id={product.id}
          className={`py-[60px] md:py-[80px] ${index % 2 === 0 ? 'bg-[#F5F7FA]' : 'bg-white'}`}
        >
          <div className="max-w-container">
            <div className={`grid lg:grid-cols-2 gap-10 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                <div className="relative rounded-[8px] overflow-hidden shadow-xl h-[300px] md:h-[400px]">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    sizes="(min-width:1024px) 50vw, 100vw" 
                    className="object-cover"
                  />
                </div>
              </div>
              <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                <span className="text-[#C9A227] font-poppins font-semibold text-[13px] tracking-[2px]">
                  {String(index + 1).padStart(2, '0')}. PRODUCT
                </span>
                <h2 className="text-[#1A1A1A] font-poppins font-bold text-[28px] md:text-[36px] mt-2 mb-4">
                  {product.name}
                </h2>
                <p className="text-[#444] leading-[1.8] mb-4">{product.description}</p>
                <p className="text-[#666] text-[15px] leading-[1.8] mb-6">{product.details}</p>
                
                {product.varieties && (
                  <div className="mb-5">
                    <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-3">
                      <i className="fa-solid fa-list text-[#C9A227] mr-2" />
                      Available Varieties:
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {product.varieties.map((variety) => (
                        <li key={variety} className="text-[14px] text-[#444]">
                          <i className="fa-solid fa-check text-[#2E7D32] mr-2" />
                          {variety}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="mb-6">
                  <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-3">
                    <i className="fa-solid fa-boxes-stacked text-[#C9A227] mr-2" />
                    Available Product Forms:
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {product.forms.map((form) => (
                      <li key={form} className="text-[14px] text-[#444]">
                        <i className="fa-solid fa-check text-[#2E7D32] mr-2" />
                        {form}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link 
                  href="/contact" 
                  className="inline-flex items-center px-6 h-[44px] bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[13px] rounded-[4px] transition-all"
                >
                  Enquire About {product.name} <i className="fa-solid fa-arrow-right ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Product Commitment */}
      <section className="py-[60px] md:py-[80px] bg-[#1E3A5F]">
        <div className="max-w-container">
          <div className="max-w-[800px] mx-auto text-center">
            <h2 className="text-white font-poppins font-semibold text-[26px] md:text-[34px] mb-6">
              Our Product Commitment
            </h2>
            <p className="text-white/85 text-[16px] leading-[1.8] mb-6">
              We believe every market has different expectations and every buyer has specific requirements. 
              We focus on understanding those needs and providing suitable product varieties, forms, 
              quality parameters and packaging solutions.
            </p>
            <p className="text-white/85 text-[16px] leading-[1.8]">
              Our commitment is to maintain quality, ensure reliable sourcing and build long-term 
              business relationships through trust and transparency.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Link 
                href="/quality" 
                className="px-8 h-[50px] inline-flex items-center justify-center bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all"
              >
                Quality & Sourcing <i className="fa-solid fa-arrow-right ml-2" />
              </Link>
              <Link 
                href="/contact" 
                className="px-8 h-[50px] inline-flex items-center justify-center border border-white/80 hover:bg-white/10 text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
