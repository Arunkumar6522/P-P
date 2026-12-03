import Link from "next/link";

type Props = { title: string; text: string; button: string; variant?: "gold" | "green" };

export default function CtaBand({ title, text, button, variant = "gold" }: Props) {
  const gold = variant === "gold";
  return (
    <section className={`py-12 md:py-[80px] ${gold ? "bg-[#C9A227]" : "bg-[#2E7D32]"}`}>
      <div className="max-w-container text-center">
        <h2 className="text-white font-poppins font-bold text-[24px] md:text-[34px] mb-3">{title}</h2>
        <p className="text-white/90 text-[15px] md:text-[17px] mb-8 max-w-[640px] mx-auto">{text}</p>
        <Link
          href="/contact"
          className={`inline-flex items-center px-10 h-[54px] font-poppins font-semibold text-[14px] rounded-[4px] transition-all ${gold ? "bg-[#1E3A5F] hover:bg-[#162c49] text-white" : "bg-white text-[#2E7D32] hover:bg-[#F5F7FA]"}`}
        >
          {button} {gold && <i className="fa-solid fa-arrow-right-long ml-2" />}
        </Link>
      </div>
    </section>
  );
}
