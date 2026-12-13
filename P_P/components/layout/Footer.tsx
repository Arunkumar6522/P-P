import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#0F1F2F] pt-16 md:pt-[80px] pb-8 text-white/70">
      <div className="max-w-container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Image src="/images/logo.png" alt="P&P Prime Exim logo" width={50} height={46} className="h-[50px] w-auto" />
              <span className="font-poppins font-bold text-2xl text-[#C9A227] uppercase">P&amp;P PRIME EXIM</span>
            </div>
            <p className="font-display italic text-[#C9A227]/80 mt-1">{site.tagline}</p>
            <p className="text-[14px] leading-[1.7] mt-4">
              India-based exporter of premium spices and agricultural products. Quality, reliability and trusted partnerships.
            </p>
            <div className="flex gap-4 mt-5 text-lg">
              <a href="#" aria-label="LinkedIn" className="hover:text-[#C9A227]"><i className="fa-brands fa-linkedin-in" /></a>
              <a href="#" aria-label="Twitter" className="hover:text-[#C9A227]"><i className="fa-brands fa-twitter" /></a>
              <a href={`https://wa.me/${site.phone.replace(/[^0-9]/g, '')}`} aria-label="WhatsApp" className="hover:text-[#C9A227]"><i className="fa-brands fa-whatsapp" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-poppins font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-[14px]">
              <li><Link href="/" className="hover:text-[#C9A227]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#C9A227]">About Us</Link></li>
              <li><Link href="/quality" className="hover:text-[#C9A227]">Quality & Sourcing</Link></li>
              <li><Link href="/contact" className="hover:text-[#C9A227]">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-poppins font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2 text-[14px]">
              <li><Link href="/products#turmeric" className="hover:text-[#C9A227]">Turmeric</Link></li>
              <li><Link href="/products#red-chilli" className="hover:text-[#C9A227]">Red Chilli</Link></li>
              <li><Link href="/products#mango" className="hover:text-[#C9A227]">Mango</Link></li>
              <li><Link href="/products#other" className="hover:text-[#C9A227]">Other Products</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-poppins font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-[14px]">
              <li>
                <i className="fa-solid fa-envelope text-[#C9A227] mr-2" />
                <a href={`mailto:${site.email}`} className="hover:text-[#C9A227]">{site.email}</a>
              </li>
              <li>
                <i className="fa-solid fa-phone text-[#C9A227] mr-2" />
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-[#C9A227]">{site.phone}</a>
              </li>
              <li>
                <i className="fa-brands fa-whatsapp text-[#C9A227] mr-2" />
                <a href={`https://wa.me/${site.phone.replace(/[^0-9]/g, '')}`} className="hover:text-[#C9A227]">WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 text-[13px] text-center md:text-left">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
