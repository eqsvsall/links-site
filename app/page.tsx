import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import StrikeSection from "@/components/StrikeSection";
import Cards from "@/components/Cards";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Page() {
  return (
    <SmoothScroll>
      <main>
        <Hero />
        <Marquee />
        <StrikeSection />
        <Cards />
        <Footer />
      </main>
      <FloatingWhatsApp />
    </SmoothScroll>
  );
}
