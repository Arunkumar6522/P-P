import { processSteps } from "@/lib/site";

export default function Process() {
  const last = processSteps.length - 1;
  return (
    <section className="py-[60px] md:py-[100px] bg-white">
      <div className="max-w-container">
        <div className="text-center mb-10 md:mb-[56px]">
          <h2 className="text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px]">How a Shipment Works</h2>
          <p className="text-[#666] mt-2">Five steps, same discipline on every order</p>
        </div>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          <div className="hidden lg:block absolute top-[32px] left-[10%] right-[10%] h-[2px] bg-[#E0E0E0]" />
          {processSteps.map((s, i) => (
            <div key={s.title} className={`relative flex flex-col items-center ${i === last ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center font-poppins font-bold text-[22px] ${i === last ? "border-[#C9A227] bg-[#C9A227] text-white" : "border-[#1E3A5F] bg-white text-[#1E3A5F]"}`}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h4 className="font-poppins font-semibold text-[15px] text-[#1A1A1A] mt-5 text-center">{s.title}</h4>
              <p className="text-[13px] text-[#666] mt-2 text-center max-w-[190px]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
