import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Building2,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Users,
  Calendar,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function CommercialJanitorial() {
  const benefits = [
    "Reliable recurring cleaning schedules",
    "Trained and background-checked staff",
    "Customized cleaning plans for your space",
    "Eco-friendly, commercial-grade products",
    "Evening and weekend availability",
    "Detailed quality inspections",
    "Fully licensed, bonded, and insured",
    "Long-term partnership approach",
  ];

  const idealFor = [
    { icon: Building2, text: "Office Buildings" },
    { icon: Users, text: "Medical Facilities" },
    { icon: Clock, text: "Retail Spaces" },
    { icon: Calendar, text: "Professional Services" },
  ];

  return (
    <>
      <PageMeta 
        title="Commercial Janitorial Services" 
        description="Professional commercial janitorial services in California. Offices, retail, and industrial facilities cleaned by trained, insured staff on flexible schedules."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Building2 className="h-3 w-3 mr-1" />
                Primary Service
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Commercial{" "}
                <span className="text-primary">Janitorial Services</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Keep your business looking its best with our comprehensive commercial
                janitorial services. We provide reliable, professional cleaning for
                offices, retail spaces, medical facilities, and more.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="gap-2" data-testid="button-service-quote">
                    Get a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href={`tel:${businessInfo.phone}`} className="lg:hidden">
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-service-call">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
            
            {/* Service Image */}
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg" data-testid="image-service-janitorial">
              <img 
                src="/images/janitorial/janitorial-1.jpg" 
                alt="Commercial janitorial cleaning services" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge variant="outline" className="mb-4">Key Benefits</Badge>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
                Why Choose Our Commercial Services
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Badge variant="outline" className="mb-4">Ideal For</Badge>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
                Businesses We Serve
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {idealFor.map((item, index) => (
                  <Card key={index}>
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-medium text-foreground">{item.text}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Clean Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Services Include</Badge>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Comprehensive Commercial Cleaning
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold mb-3">Daily Cleaning</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Trash removal and liner replacement</li>
                  <li>Restroom sanitation</li>
                  <li>Floor sweeping and mopping</li>
                  <li>Surface dusting and wiping</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold mb-3">Weekly Services</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Deep floor cleaning</li>
                  <li>Window and glass cleaning</li>
                  <li>Break room sanitization</li>
                  <li>High-touch surface disinfection</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold mb-3">Extra Services (Additional Charge)</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Carpet deep cleaning</li>
                  <li>Floor waxing and buffing</li>
                  <li>Light fixture cleaning</li>
                  <li>Vent and duct cleaning</li>
                </ul>
                <p className="text-xs text-muted-foreground/70 mt-3 italic">
                  *These services are not included in standard janitorial plans and are billed separately.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Partner With Us for a Cleaner Workplace
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Let us handle the cleaning so you can focus on running your business.
            Contact us today for a customized cleaning plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2 text-base" data-testid="button-cta-quote">
                Get Your Free Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={`tel:${businessInfo.phone}`} className="lg:hidden">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-cta-call"
              >
                <Phone className="h-4 w-4" />
                {businessInfo.phone}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
