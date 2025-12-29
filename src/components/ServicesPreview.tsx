import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import latheImage from "@/assets/lathe-machine.jpg";
import millingImage from "@/assets/milling-machine.jpg";
import drillingImage from "@/assets/drilling-machine.jpg";
import cuttingImage from "@/assets/cutting-machine.jpg";

const ServicesPreview = () => {
  const services = [
    {
      title: "Lathe Machine Work",
      description: "Precision turning, threading, and cylindrical machining for complex components.",
      image: latheImage,
    },
    {
      title: "Milling Operations",
      description: "CNC and conventional milling for accurate surface finishing and shaping.",
      image: millingImage,
    },
    {
      title: "Drilling Services",
      description: "High-precision drilling and boring operations for all materials.",
      image: drillingImage,
    },
    {
      title: "Metal Cutting",
      description: "Industrial cutting solutions for steel, aluminum, and specialty alloys.",
      image: cuttingImage,
    },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-glow opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent uppercase tracking-widest text-sm font-medium">
            What We Do
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 mb-6 text-foreground">
            OUR SERVICES
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive precision machining solutions tailored to meet your 
            manufacturing needs with uncompromising quality.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              variant="industrial"
              className="group overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <CardContent className="p-6">
                <h3 className="font-display text-xl mb-3 text-foreground group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/services">
            <Button variant="outline" size="lg">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
