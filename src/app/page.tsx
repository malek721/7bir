import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Trust, Duality } from "@/components/Duality";
import { Steps, Features } from "@/components/Features";
import { Languages, Industries } from "@/components/Languages";
import { Pricing } from "@/components/Pricing";
import { Testimonials, Faq, Cta, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Duality />
        <Steps />
        <Features />
        <Languages />
        <Industries />
        <Pricing />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
