import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section className="py-[60px] md:py-[100px] bg-[#F5F7FA]">
      <div className="max-w-container">
        <div className="max-w-[900px] mx-auto">
          <h2 className="text-center text-[#1A1A1A] font-poppins font-semibold text-[26px] md:text-[34px] mb-10">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item bg-white border border-[#E8E8E8] rounded-[8px] p-5">
                <summary className="flex justify-between items-center font-poppins font-semibold text-[#1A1A1A]">
                  {f.q}<i className="fa-solid fa-plus text-[#C9A227]" />
                </summary>
                <p className="mt-3 text-[14px] leading-[1.7]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
