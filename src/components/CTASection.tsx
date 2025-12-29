import { Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-accent uppercase tracking-widest text-sm font-medium">
            Ready to Start?
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 mb-6 text-foreground">
            LET'S BUILD<br />
            <span className="text-gradient-accent">SOMETHING GREAT</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Whether you need precision machining for a single component or large-scale 
            production runs, we're here to deliver excellence. Contact us today for 
            a free consultation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Request a Quote
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button variant="industrial" size="xl">
                <Phone className="w-5 h-5" />
                +91 98765 43210
              </Button>
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-muted-foreground">
            <a
              href="mailto:info@shardaengineering.com"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Mail className="w-5 h-5" />
              info@shardaengineering.com
            </a>
            <span className="hidden sm:block">•</span>
            <span>Industrial Area, Sector 5, New Delhi</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
