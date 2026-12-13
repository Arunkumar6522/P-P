import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import QuoteForm from "@/components/contact/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero 
        variant="contact" 
        crumb="Contact Us" 
        title="Let's Connect" 
        subtitle="We are always happy to connect with importers, wholesalers, distributors and business partners worldwide." 
      />
      
      {/* Intro */}
      <section className="py-[60px] md:py-[80px] bg-white">
        <div className="max-w-container">
          <div className="max-w-[800px] mx-auto text-center">
            <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mb-4">
              Let's Build Global Business Relationships
            </h2>
            <p className="text-[#444] text-[16px] leading-[1.8]">
              Whether you are looking for quality Indian spices, fresh mangoes or other agricultural products, 
              we are ready to understand your requirements and explore business opportunities together.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-10 md:py-[60px] bg-[#F5F7FA]">
        <div className="max-w-container grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-[#1E3A5F] text-white rounded-[8px] p-8">
              <h3 className="font-poppins font-semibold text-[20px] mb-6">Get in Touch</h3>
              <p className="text-white/80 text-[14px] mb-6">
                For product enquiries, quotations, bulk orders and business partnerships, 
                please contact us through the details below.
              </p>
              <div className="space-y-5 text-[14px]">
                <div className="flex gap-4">
                  <i className="fa-solid fa-building text-[#C9A227] mt-1" />
                  <span>
                    <strong className="text-white">Company</strong><br />
                    {site.legalName}
                  </span>
                </div>
                <div className="flex gap-4">
                  <i className="fa-solid fa-envelope text-[#C9A227] mt-1" />
                  <span>
                    <strong className="text-white">Email</strong><br />
                    <a href={`mailto:${site.email}`} className="hover:text-[#C9A227]">{site.email}</a>
                  </span>
                </div>
                <div className="flex gap-4">
                  <i className="fa-solid fa-phone text-[#C9A227] mt-1" />
                  <span>
                    <strong className="text-white">Phone / WhatsApp</strong><br />
                    <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-[#C9A227]">{site.phone}</a>
                  </span>
                </div>
                <div className="flex gap-4">
                  <i className="fa-solid fa-clock text-[#C9A227] mt-1" />
                  <span>
                    <strong className="text-white">Business Hours</strong><br />
                    {site.hours}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-[#E8E8E8] rounded-[8px] p-6">
              <h4 className="font-poppins font-semibold text-[#1A1A1A] mb-3">
                <i className="fa-solid fa-lightbulb text-[#C9A227] mr-2" />
                Business Enquiry
              </h4>
              <p className="text-[13px] text-[#666] leading-[1.7]">
                Interested in our products? Share your product requirements, preferred quantity, 
                quality specifications and destination details. Our team will get in touch with 
                you to discuss the possibilities.
              </p>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-[80px] bg-[#C9A227]">
        <div className="max-w-container text-center">
          <h2 className="text-white font-poppins font-bold text-[24px] md:text-[34px] mb-3">
            Let's Connect. Let's Grow Together.
          </h2>
          <p className="text-white/90 text-[15px] md:text-[17px] mb-4 max-w-[640px] mx-auto">
            P&P Prime Exim – Passion & Perfection
          </p>
        </div>
      </section>
    </>
  );
}
