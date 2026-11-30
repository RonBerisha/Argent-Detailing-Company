import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Packages } from "@/components/Packages";
import { RevealObserver } from "@/components/RevealObserver";
import { Services } from "@/components/Services";
import { Statement } from "@/components/Statement";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <Packages />
        <Gallery />
        <Statement />
        <About />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
