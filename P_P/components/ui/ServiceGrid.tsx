import type { Service } from "@/lib/site";

const accents = {
  blue: { hover: "lift-blue", icon: "text-[#0277BD]" },
  green: { hover: "lift-green", icon: "text-[#2E7D32]" },
};

export default function ServiceGrid({ title, items, accent }: { title: string; items: Service[]; accent: keyof typeof accents }) {
  const a = accents[accent];
  return (
    <section className="py-[60px] md:py-[100px] bg-white">
      <div className="max-w-container">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px]">{title}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((s) => (
            <div key={s.title} className={`lift ${a.hover} border border-[#E8E8E8] rounded-[8px] p-7`}>
              <i className={`fa-solid ${s.icon} ${a.icon} text-3xl mb-4`} />
              <h3 className="font-poppins font-semibold text-[18px] text-[#1A1A1A] mb-2">{s.title}</h3>
              <p className="text-[14px] leading-[1.7]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
