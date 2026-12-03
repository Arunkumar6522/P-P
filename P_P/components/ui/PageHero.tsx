import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  crumb: string;
  variant?: "default" | "import" | "export" | "contact";
  cta?: { href: string; label: string };
};

export default function PageHero({ title, subtitle, crumb, variant = "default", cta }: Props) {
  const cls = variant === "default" ? "" : `${variant}-hero`;
  return (
    <section className={`page-hero ${cls} min-h-[320px] flex items-center py-14`}>
      <div className="max-w-container text-center w-full">
        <nav className="flex justify-center gap-2 text-white/80 text-[13px] mb-4">
          <Link href="/" className="hover:text-[#C9A227]">Home</Link>
          <span>/</span>
          <span className="text-[#C9A227]">{crumb}</span>
        </nav>
        <h1 className="text-white font-poppins font-bold text-[32px] md:text-[48px]">{title}</h1>
        <p className="text-white/90 text-[16px] md:text-[18px] mt-3 max-w-[700px] mx-auto">{subtitle}</p>
        {cta && (
          <Link href={cta.href} className="inline-flex items-center mt-7 px-8 h-[50px] bg-[#C9A227] hover:bg-[#B8911F] text-white font-poppins font-semibold text-[14px] rounded-[4px]">
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  );
}
