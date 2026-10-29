import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import CapabilityMarquee from "@/components/sections/CapabilityMarquee";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import ClientArea from "@/components/sections/ClientArea";
import FreelanceCta from "@/components/sections/FreelanceCta";
import Partnership from "@/components/sections/Partnership";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import { COMPANY } from "@/data/legal";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ATLAS",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpeg`,
  description: SITE_DESCRIPTION,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Point G",
    addressLocality: "Bamako",
    addressCountry: "ML",
  },
  areaServed: ["ML", "Afrique de l'Ouest"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <CapabilityMarquee />
        <ClientArea />
        <FreelanceCta />
        <Services />
        <Process />
        <Partnership />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}