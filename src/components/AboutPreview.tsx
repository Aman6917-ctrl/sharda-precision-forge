import { CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import workshopImage from "@/assets/workshop-interior.jpg";

const AboutPreview = () => {
  const highlights = [
    "State-of-the-art machinery",
    "ISO quality standards",
    "Experienced technicians",
    "On-time delivery guarantee",
    "Custom solutions available",
    "Competitive pricing",
  ];

  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden">
              <img
                src={workshopImage}
                alt="Sharda Engineering Workshop"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 lg:right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-accent">
              <div className="font-display text-5xl">25+</div>
              <div className="text-sm uppercase tracking-wider">Years of Excellence</div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-accent uppercase tracking-widest text-sm font-medium">
              About Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl mt-4 mb-6 text-foreground">
              ENGINEERING TRUST<br />SINCE 1995
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Sharda Engineering Works has been at the forefront of precision machining 
              for over two decades. Our commitment to quality, innovation, and customer 
              satisfaction has made us the preferred partner for manufacturing industries, 
              automobile workshops, and construction companies across India.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Link to="/about">
              <Button variant="accent" size="lg">
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
