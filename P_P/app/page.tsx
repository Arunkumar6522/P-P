import Hero from "@/components/home/Hero";
import Directions from "@/components/home/Directions";
import WhyChoose from "@/components/home/WhyChoose";
import ProductsPreview from "@/components/home/ProductsPreview";
import GlobalVision from "@/components/home/GlobalVision";
import CtaBand from "@/components/ui/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Directions />
      <WhyChoose />
      <ProductsPreview />
      <GlobalVision />
      <CtaBand
        title="Let's Connect"
        text="Your Trusted Partner in Indian Agricultural Exports. Let's build lasting business relationships together."
        button="GET IN TOUCH"
      />
    </>
  );
}
