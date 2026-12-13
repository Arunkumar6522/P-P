import { whyChoose, site } from "@/lib/site";

export default function WhyChoose() {
  return (
    <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
      <div className="max-w-container">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px]">Why Choose {site.name}</h2>
          <p className="text-[#666] mt-2">Why businesses choose us as their export partner</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChoose.map((w) => (
            <div key={w.title} className="lift bg-white border border-[#E8E8E8] border-l-4 border-l-[#C9A227] rounded-[8px] p-6">
              <i className={`fa-solid ${w.icon} text-[#1E3A5F] text-3xl mb-4`} />
              <h4 className="font-poppins font-semibold text-[17px] text-[#1A1A1A] mb-2">{w.title}</h4>
              <p className="text-[14px] leading-[1.6]">{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
