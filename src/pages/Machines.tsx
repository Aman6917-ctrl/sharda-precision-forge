import { Helmet } from "react-helmet-async";
import { Settings, Gauge, Ruler } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CTASection from "@/components/CTASection";
import { Card, CardContent } from "@/components/ui/card";
import latheImage from "@/assets/lathe-machine.jpg";
import millingImage from "@/assets/milling-machine.jpg";
import drillingImage from "@/assets/drilling-machine.jpg";
import cuttingImage from "@/assets/cutting-machine.jpg";

const Machines = () => {
  const machines = [
    {
      name: "CNC Lathe Machine",
      model: "HAAS ST-20Y",
      image: latheImage,
      specs: [
        { label: "Swing Diameter", value: "527mm" },
        { label: "Max Turning Length", value: "533mm" },
        { label: "Spindle Speed", value: "4000 RPM" },
        { label: "Chuck Size", value: "210mm" },
      ],
      capabilities: "High-precision turning for complex cylindrical components with live tooling capability.",
    },
    {
      name: "Vertical Milling Center",
      model: "DMG MORI DMC 650V",
      image: millingImage,
      specs: [
        { label: "Table Size", value: "800x500mm" },
        { label: "Spindle Speed", value: "12000 RPM" },
        { label: "Tool Capacity", value: "24 Tools" },
        { label: "Positioning Accuracy", value: "±0.005mm" },
      ],
      capabilities: "3-axis CNC milling for precision surface finishing and complex geometries.",
    },
    {
      name: "Radial Drilling Machine",
      model: "HMT RM-65",
      image: drillingImage,
      specs: [
        { label: "Drilling Capacity", value: "65mm" },
        { label: "Arm Radius", value: "2000mm" },
        { label: "Spindle Speed", value: "25-2000 RPM" },
        { label: "Motor Power", value: "5.5 kW" },
      ],
      capabilities: "Heavy-duty drilling for large workpieces with high precision and versatility.",
    },
    {
      name: "Band Saw Cutting Machine",
      model: "AMADA HA-400",
      image: cuttingImage,
      specs: [
        { label: "Cutting Capacity", value: "400x400mm" },
        { label: "Blade Speed", value: "20-85 m/min" },
        { label: "Blade Size", value: "4115x34mm" },
        { label: "Motor Power", value: "3.7 kW" },
      ],
      capabilities: "Precision cutting for various metals with minimal material waste.",
    },
  ];

  const additionalEquipment = [
    "Surface Grinder",
    "Hydraulic Press",
    "Power Hacksaw",
    "Bench Grinder",
    "Arc Welding Machine",
    "MIG Welding Machine",
    "TIG Welding Machine",
    "Precision Measuring Instruments",
  ];

  return (
    <>
      <Helmet>
        <title>Our Machines | Sharda Engineering Works - Advanced Manufacturing Equipment</title>
        <meta
          name="description"
          content="Discover our state-of-the-art machinery including CNC lathes, milling centers, drilling machines, and cutting equipment. Precision engineering with modern technology."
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
                Our Equipment
              </span>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl mt-4 mb-6 text-foreground">
                OUR<br />
                <span className="text-gradient-accent">MACHINES</span>
              </h1>
              <p className="text-muted-foreground text-xl leading-relaxed">
                State-of-the-art machinery for precision manufacturing. Our equipment 
                is regularly maintained and calibrated to ensure optimal performance.
              </p>
            </div>
          </div>
        </section>

        {/* Machines Grid */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {machines.map((machine, index) => (
                <Card key={index} variant="industrial" className="overflow-hidden">
                  <div className="relative h-64">
                    <img
                      src={machine.image}
                      alt={machine.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <span className="text-accent text-sm uppercase tracking-wider">
                        {machine.model}
                      </span>
                      <h3 className="font-display text-2xl text-foreground">
                        {machine.name.toUpperCase()}
                      </h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-6">
                      {machine.capabilities}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {machine.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center shrink-0">
                            {idx === 0 && <Ruler className="w-4 h-4 text-accent" />}
                            {idx === 1 && <Settings className="w-4 h-4 text-accent" />}
                            {idx === 2 && <Gauge className="w-4 h-4 text-accent" />}
                            {idx === 3 && <Settings className="w-4 h-4 text-accent" />}
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">
                              {spec.label}
                            </div>
                            <div className="text-foreground font-medium">
                              {spec.value}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Equipment */}
        <section className="py-24 bg-navy">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent uppercase tracking-widest text-sm font-medium">
                Complete Workshop
              </span>
              <h2 className="font-display text-4xl md:text-5xl mt-4 text-foreground">
                ADDITIONAL EQUIPMENT
              </h2>
              <p className="text-muted-foreground mt-4">
                Our workshop is equipped with a comprehensive range of tools and 
                equipment for complete manufacturing solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {additionalEquipment.map((equipment, index) => (
                <Card key={index} variant="industrial" className="p-6 text-center">
                  <CardContent className="p-0">
                    <Settings className="w-6 h-6 text-accent mx-auto mb-3" />
                    <span className="text-foreground text-sm font-medium">
                      {equipment}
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

export default Machines;
