import Hero from "@/components/home/Hero";
import Directions from "@/components/home/Directions";
import WhyChoose from "@/components/home/WhyChoose";
import Process from "@/components/home/Process";
import CtaBand from "@/components/ui/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Directions />
      <WhyChoose />
      <Process />
      <CtaBand
        title="Ready to move your next shipment?"
        text="Tell us what you need to import or export and we'll come back with a quote within one working day."
        button="REQUEST A QUOTE"
      />
    </>
  );
}
