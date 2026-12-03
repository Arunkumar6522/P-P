import Link from "next/link";

const cards = [
  {
    href: "/import", icon: "fa-ship", title: "Import",
    text: "Source from verified overseas suppliers, negotiate terms, inspect before dispatch and receive cargo cleared and delivered to your site.",
    points: ["Supplier discovery & verification", "Customs clearance & duty advice", "Freight, insurance & last-mile delivery"],
    wrap: "lift-blue border-t-[#0277BD]", iconBox: "bg-[#0277BD]/10 text-[#0277BD]", check: "text-[#0277BD]", link: "text-[#0277BD]",
  },
  {
    href: "/export", icon: "fa-plane-departure", title: "Export",
    text: "Take your products to international buyers with compliant paperwork, export-grade packing and reliable shipping lines.",
    points: ["Buyer matching & order support", "Export documentation & certificates", "Packing, containerisation & booking"],
    wrap: "lift-green border-t-[#2E7D32]", iconBox: "bg-[#2E7D32]/10 text-[#2E7D32]", check: "text-[#2E7D32]", link: "text-[#2E7D32]",
  },
];

export default function Directions() {
  return (
    <section className="py-[60px] md:py-[100px] bg-white">
      <div className="max-w-container">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px]">Two Directions. One Partner.</h2>
          <p className="text-[#666] text-[15px] md:text-[16px] mt-2">Bring goods in or send them out — we run the whole chain.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((c) => (
            <div key={c.title} className={`lift ${c.wrap} border border-[#E8E8E8] border-t-4 rounded-[8px] p-8 md:p-10 bg-white`}>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-5 ${c.iconBox}`}><i className={`fa-solid ${c.icon}`} /></div>
              <h3 className="font-poppins font-bold text-[22px] text-[#1A1A1A] mb-3">{c.title}</h3>
              <p className="text-[15px] leading-[1.7] mb-5">{c.text}</p>
              <ul className="space-y-2 text-[14px] mb-6">
                {c.points.map((p) => (
                  <li key={p}><i className={`fa-solid fa-check mr-2 ${c.check}`} />{p}</li>
                ))}
              </ul>
              <Link href={c.href} className={`font-poppins font-semibold text-[14px] hover:underline ${c.link}`}>
                Explore {c.title} <i className="fa-solid fa-arrow-right-long ml-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
