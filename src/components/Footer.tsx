import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy-deep border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <span className="font-display text-2xl text-accent-foreground">S</span>
              </div>
              <div>
                <h3 className="font-display text-lg tracking-wider text-foreground">
                  SHARDA ENGINEERING
                </h3>
                <p className="text-xs text-muted-foreground tracking-widest uppercase">
                  Works
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Trusted precision machining partner since 1995. Delivering excellence in 
              lathe work, milling, and custom metal fabrication for industries across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About Us", "Services", "Machines", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    to={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-").replace("-us", "")}`}
                    className="text-muted-foreground hover:text-accent transition-colors text-sm"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-6 text-foreground">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Lathe Machine Work",
                "Milling Operations",
                "Drilling Services",
                "Metal Cutting",
                "Custom Fabrication",
              ].map((service) => (
                <li key={service}>
                  <span className="text-muted-foreground text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-6 text-foreground">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  Industrial Area, Sector 5,<br />
                  New Delhi - 110001, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:+919876543210" className="text-muted-foreground hover:text-accent text-sm transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:info@shardaengineering.com" className="text-muted-foreground hover:text-accent text-sm transition-colors">
                  info@shardaengineering.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">
                  Mon - Sat: 9:00 AM - 6:00 PM<br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Sharda Engineering Works. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Crafted with precision in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
