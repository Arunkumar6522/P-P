"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";
import { useQuoteModal } from "@/components/QuoteModalProvider";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { openQuoteModal } = useQuoteModal();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[1000] bg-white shadow-sm md:shadow-none">
        <div className="h-[36px] bg-[#1E3A5F] hidden md:flex items-center">
          <div className="max-w-container w-full flex justify-between items-center text-white text-[12px]">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2"><i className="fa-solid fa-envelope text-[#C9A227]" /> {site.email}</span>
              <span className="flex items-center gap-2 text-nowrap"><i className="fa-solid fa-phone text-[#C9A227]" /> {site.phone}</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-nowrap">{site.tagline}</span>
              <div className="flex items-center gap-4">
                <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in hover:text-[#C9A227]" /></a>
                <a href="#" aria-label="Twitter"><i className="fa-brands fa-twitter hover:text-[#C9A227]" /></a>
                <a href={`https://wa.me/${site.phone.replace(/[^0-9]/g, '')}`} aria-label="WhatsApp"><i className="fa-brands fa-whatsapp hover:text-[#C9A227]" /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="h-[80px] md:h-[100px] border-b border-[#E8E8E8] bg-white">
          <div className="max-w-container h-full flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="P&P Prime Exim logo" width={68} height={63} priority className="h-[56px] md:h-[68px] w-auto" />
              <div className="flex flex-col leading-none">
                <span className="font-poppins font-bold text-lg md:text-[22px] tracking-tight text-[#1E3A5F] uppercase">
                  P&amp;P <span className="text-[#C9A227]">PRIME EXIM</span>
                </span>
                <span className="text-[9px] tracking-[3px] text-[#1E3A5F] font-semibold mt-1">PRIVATE LIMITED</span>
                <span className="hidden md:block font-display italic text-[#C9A227] text-[13px] mt-1">{site.tagline}</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-[28px] xl:gap-[40px]">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className={`nav-link ${isActive(l.href) ? "active" : ""}`}>{l.label}</Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button 
                onClick={openQuoteModal}
                className="hidden sm:flex items-center justify-center w-[130px] md:w-[150px] h-[40px] md:h-[46px] bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[12px] md:text-[13px] rounded-[4px] transition-colors"
              >
                GET A QUOTE
              </button>
              <button className="lg:hidden text-[#1E3A5F] text-2xl" onClick={() => setOpen(true)} aria-label="Open menu">
                <i className="fa-solid fa-bars" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 bg-black/50 z-[1999] ${open ? "block" : "hidden"}`} onClick={() => setOpen(false)} />
      <aside className={`fixed top-0 h-screen w-[80%] bg-white z-[2000] flex flex-col p-10 shadow-2xl transition-[right] duration-300 ${open ? "right-0" : "-right-full"}`}>
        <div className="flex justify-between items-center mb-10">
          <span className="font-poppins font-bold text-xl text-[#C9A227] uppercase">P&amp;P PRIME EXIM</span>
          <button className="text-2xl text-gray-500" onClick={() => setOpen(false)} aria-label="Close menu"><i className="fa-solid fa-xmark" /></button>
        </div>
        <nav className="flex flex-col gap-6">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`nav-link ${isActive(l.href) ? "active" : ""}`}>{l.label}</Link>
          ))}
        </nav>
        <button 
          onClick={() => { setOpen(false); openQuoteModal(); }}
          className="mt-10 h-[50px] flex items-center justify-center bg-[#C9A227] text-white font-poppins font-semibold text-[14px] rounded-[4px]"
        >
          GET A QUOTE
        </button>
      </aside>
    </>
  );
}
