import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTASection from "@/components/CTASection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import latheImage from "@/assets/lathe-machine.jpg";
import millingImage from "@/assets/milling-machine.jpg";
import drillingImage from "@/assets/drilling-machine.jpg";
import cuttingImage from "@/assets/cutting-machine.jpg";

const Services = () => {
  const services = [
    {
      title: "Lathe Machine Work",
      description: "Our precision lathe operations deliver exceptional accuracy for cylindrical components. From turning and threading to boring and knurling, we handle projects of all complexities.",
      features: [
        "CNC & Conventional Turning",
        "Threading (Internal & External)",
        "Facing & Boring Operations",
        "Taper Turning",
        "Knurling & Grooving",
      ],
      image: latheImage,
    },
    {
      title: "Milling Operations",
      description: "Advanced milling capabilities for complex geometries and surface finishing. Our CNC milling centers ensure precision that meets international standards.",
      features: [
        "CNC Milling",
        "Surface Milling",
        "End Milling",
        "Slot Milling",
        "Profile Milling",
      ],
      image: millingImage,
    },
    {
      title: "Drilling Services",
      description: "High-precision drilling and boring for various materials. Our drilling services ensure accurate hole placement and sizing for your components.",
      features: [
        "Precision Drilling",
        "Deep Hole Drilling",
        "Counterboring",
        "Countersinking",
        "Reaming Operations",
      ],
      image: drillingImage,
    },
    {
      title: "Metal Cutting",
      description: "Industrial cutting solutions for all types of metals. From sheet metal to heavy steel sections, we provide clean, accurate cuts for your fabrication needs.",
      features: [
        "Plasma Cutting",
        "Oxy-Fuel Cutting",
        "Band Saw Cutting",
        "Sheet Metal Cutting",
        "Profile Cutting",
      ],
      image: cuttingImage,
    },
  ];

  const additionalServices = [
    "Custom Metal Fabrication",
    "Welding & Assembly",
    "Surface Treatment",
    "Quality Inspection",
    "Prototype Development",
    "Reverse Engineering",
  ];

  return (
    <>
      <Helmet>
        <title>Services | Sharda Engineering Works - Precision Machining Solutions</title>
        <meta
          name="description"
          content="Explore our comprehensive machining services including lathe work, milling, drilling, cutting, and custom metal fabrication. Quality engineering solutions for all industries."
        />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <span className="text-accent uppercase tracking-widest text-sm font-medium">
                What We Offer
              </span>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl mt-4 mb-6 text-foreground">
                OUR<br />
                <span className="text-gradient-accent">SERVICES</span>
              </h1>
              <p className="text-muted-foreground text-xl leading-relaxed">
                Comprehensive precision machining solutions tailored to meet your 
                exact specifications. From single prototypes to large production runs.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-24">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative rounded-lg overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <h2 className="font-display text-4xl mb-6 text-foreground">
                      {service.title.toUpperCase()}
                    </h2>
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-accent rounded-full" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact">
                      <Button variant="accent">
                        Get a Quote
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-24 bg-navy">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent uppercase tracking-widest text-sm font-medium">
                More Solutions
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-4 text-foreground">
                ADDITIONAL SERVICES
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {additionalServices.map((service, index) => (
                <Card key={index} variant="industrial" className="p-6 text-center">
                  <CardContent className="p-0">
                    <span className="text-foreground text-sm font-medium">
                      {service}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default Services;
