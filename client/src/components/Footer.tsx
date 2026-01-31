import { Link } from "wouter";
import { Phone, Mail, MapPin, Shield, Clock, Leaf } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { services, businessInfo } from "@shared/schema";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-bold text-primary">
              California Janitorial
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted local cleaning partner. Family-owned and operated, 
              providing quality commercial and residential cleaning services 
              throughout California.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-secondary" />
              <span className="text-muted-foreground">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Leaf className="h-4 w-4 text-secondary" />
              <span className="text-muted-foreground">Eco-Friendly Products</span>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <a 
                href="https://www.facebook.com/californiacarpetservices" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground"
                data-testid="link-facebook-footer"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/californiacarpetservices" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground"
                data-testid="link-instagram-footer"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-foreground">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`footer-link-${service.id}`}
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-testimonials"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact / Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-foreground">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${businessInfo.phone}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-phone"
                >
                  <Phone className="h-4 w-4" />
                  {businessInfo.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessInfo.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-email"
                >
                  <Mail className="h-4 w-4" />
                  {businessInfo.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{businessInfo.address}</span>
                </div>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Mon - Sat: 7am - 7pm</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Licensed & Insured | Family-Owned Since Day One
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
