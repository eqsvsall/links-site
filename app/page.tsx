import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Cards from "@/components/Cards";
import StrikeSection from "@/components/StrikeSection";
import Stack from "@/components/Stack";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MusicPlayer from "@/components/MusicPlayer";

export default function Page() {
  return (
    <SmoothScroll>
      <MusicPlayer />
      <Nav />
      <main>
        <Hero />
        <Cards />
        <StrikeSection />
        <Stack />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </SmoothScroll>
  );
}
