import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHero
        variant="contact"
        crumb="Blog"
        title="Our Blog"
        subtitle="Stay updated with the latest news, insights and trade tips from P&P Prime Exim."
      />
      <section className="py-16 md:py-[100px] bg-white">
        <div className="max-w-container">
          <div className="w-full overflow-hidden rounded-[8px] border border-[#E8E8E8]">
            <iframe
              src={site.blogUrl}
              title="P&P Prime Exim Blog"
              className="w-full h-[800px] md:h-[1000px] border-0"
              loading="lazy"
            />
          </div>
          <div className="mt-6 text-center">
            <a
              href={site.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#1E3A5F] hover:text-[#C9A227] transition-colors font-medium"
            >
              <i className="fa-solid fa-external-link" />
              Open blog in new tab
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
