"use client";

import { useState } from "react";
import { regions } from "@/lib/site";

export default function RegionTabs() {
  const [active, setActive] = useState(regions[0].id);
  const region = regions.find((r) => r.id === active)!;

  return (
    <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
      <div className="max-w-container">
        <div className="text-center mb-8">
          <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px]">Export Regions</h2>
          <p className="text-[#666] mt-2">Select a region to see typical lanes and transit modes</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-8" role="tablist">
          {regions.map((r) => (
            <button
              key={r.id}
              role="tab"
              aria-selected={r.id === active}
              onClick={() => setActive(r.id)}
              className={`px-6 h-[44px] border rounded-[4px] font-poppins font-semibold text-[13px] ${r.id === active ? "bg-[#1E3A5F] text-white border-[#1E3A5F]" : "border-[#D9DDE3] text-[#666]"}`}
            >
              {r.name}
            </button>
          ))}
        </div>
        <div className="max-w-[900px] mx-auto bg-white border border-[#E8E8E8] border-t-4 border-t-[#2E7D32] rounded-[8px] p-8">
          <h4 className="font-poppins font-semibold text-[18px] text-[#1A1A1A] mb-2">{region.name}</h4>
          <p className="text-[14px] leading-[1.7] mb-3">{region.text}</p>
          <div className="flex flex-wrap gap-2 text-[12px]">
            <span className="px-3 py-1 bg-[#2E7D32]/10 text-[#2E7D32] rounded">Sea · {region.sea}</span>
            <span className="px-3 py-1 bg-[#2E7D32]/10 text-[#2E7D32] rounded">Air · {region.air}</span>
          </div>
          <p className="text-[12px] text-[#757575] mt-5">Transit times are indicative and depend on port, carrier and season.</p>
        </div>
      </div>
    </section>
  );
}
