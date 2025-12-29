import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import HeroSection from "@/components/HeroSection";
import ServicesPreview from "@/components/ServicesPreview";
import AboutPreview from "@/components/AboutPreview";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Sharda Engineering Works | Precision Machining & Metal Fabrication in India</title>
        <meta
          name="description"
          content="Leading precision machining workshop in India offering lathe work, milling, drilling, cutting and custom metal fabrication services. 25+ years of engineering excellence."
        />
        <meta name="keywords" content="precision machining, lathe work, milling, metal fabrication, CNC machining, engineering works, India" />
      </Helmet>
      
      <Header />
      <main>
        <HeroSection />
        <ServicesPreview />
        <AboutPreview />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Index;
