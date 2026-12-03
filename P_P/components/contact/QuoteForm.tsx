"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = { ok: boolean; text: string } | null;

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>(null);

  // No backend yet: validates, then opens a pre-filled email draft.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!d.name || !d.type || !d.product || !/^\S+@\S+\.\S+$/.test(d.email ?? "")) {
      setStatus({ ok: false, text: "Please fill in your name, a valid email, trade type and product." });
      return;
    }
    const body = Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${d.type} enquiry – ${d.product}`)}&body=${encodeURIComponent(body)}`;
    setStatus({ ok: true, text: "Thanks! Your email app should open with the enquiry ready to send." });
  }

  const label = "text-[13px] font-medium text-[#1A1A1A]";
  return (
    <form onSubmit={onSubmit} noValidate className="lg:col-span-3 bg-white border border-[#E8E8E8] rounded-[8px] p-6 md:p-8 shadow-sm">
      <h3 className="font-poppins font-semibold text-[22px] text-[#1A1A1A] mb-6">Request a Quote</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className={label}>Full name *</label><input className="field mt-1" name="name" required /></div>
        <div><label className={label}>Company</label><input className="field mt-1" name="company" /></div>
        <div><label className={label}>Email *</label><input type="email" className="field mt-1" name="email" required /></div>
        <div><label className={label}>Phone / WhatsApp</label><input className="field mt-1" name="phone" /></div>
        <div>
          <label className={label}>I want to *</label>
          <select className="field mt-1" name="type" defaultValue="" required>
            <option value="">Select…</option>
            <option value="Import">Import goods</option>
            <option value="Export">Export goods</option>
            <option value="Both">Both / Not sure</option>
          </select>
        </div>
        <div><label className={label}>Product / commodity *</label><input className="field mt-1" name="product" required /></div>
        <div><label className={label}>From (country / port)</label><input className="field mt-1" name="origin" /></div>
        <div><label className={label}>To (country / port)</label><input className="field mt-1" name="destination" /></div>
      </div>
      <div className="mt-4"><label className={label}>Quantity &amp; additional details</label><textarea className="field mt-1" rows={4} name="details" /></div>
      {status && (
        <p className={`mt-4 text-[14px] rounded p-3 ${status.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{status.text}</p>
      )}
      <button type="submit" className="mt-6 w-full sm:w-auto px-10 h-[52px] bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[14px] rounded-[4px] transition-all">
        SEND ENQUIRY <i className="fa-solid fa-paper-plane ml-2" />
      </button>
    </form>
  );
}
