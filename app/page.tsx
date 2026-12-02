import AboutStrip from "@/components/AboutStrip";
import ServicesSlider from "@/components/ServicesSlider";
import TrustSection from "@/components/TrustSection";
import PortfolioCoverflow from "@/components/PortfolioCoverflow";
import Cta from "@/components/Cta";
import OurProcess from "@/components/OurProcess";
import HeroBanner from "@/components/HeroBanner";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <main className=" ">
      <HeroBanner />
      <TrustSection />
      <AboutStrip />
      <OurProcess />
      <ServicesSlider />
      <PortfolioCoverflow />
      <Cta />
      
      <Footer />
    </main>
  );
}


