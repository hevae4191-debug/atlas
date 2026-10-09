import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import ClientArea from "@/components/sections/ClientArea";
import FreelanceCta from "@/components/sections/FreelanceCta";
import Partnership from "@/components/sections/Partnership";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ClientArea />
        <FreelanceCta />
        <Partnership />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}