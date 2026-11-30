import SmoothScroll from "@/components/SmoothScroll";
import Hero from "@/components/Hero";
import Cards from "@/components/Cards";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MusicPlayer from "@/components/MusicPlayer";

export default function Page() {
  return (
    <SmoothScroll>
      <main>
        <MusicPlayer />
        <Hero />
        <Cards />
        <Footer />
      </main>
      <FloatingWhatsApp />
    </SmoothScroll>
  );
}
