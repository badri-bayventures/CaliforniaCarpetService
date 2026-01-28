import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Sofa,
  CheckCircle,
  ArrowRight,
  Home,
  Building,
  Armchair,
  Car,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function UpholsteryCleaning() {
  const benefits = [
    "Safe for all fabric types",
    "Removes deep stains and spots",
    "Eliminates odors at the source",
    "Extends furniture lifespan",
    "Eco-friendly cleaning solutions",
    "Quick drying times",
    "Restores fabric appearance",
    "Sanitizes and freshens",
  ];

  const idealFor = [
    { icon: Sofa, text: "Sofas & Couches" },
    { icon: Armchair, text: "Chairs & Recliners" },
    { icon: Building, text: "Office Furniture" },
    { icon: Car, text: "Auto Interiors" },
  ];

  return (
    <>
      <PageMeta 
        title="Upholstery Cleaning" 
        description="Professional upholstery cleaning for sofas, chairs, and furniture. Safe for all fabric types, removes stains and odors, extends furniture life."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Sofa className="h-3 w-3 mr-1" />
                Fabric Care
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Upholstery{" "}
                <span className="text-primary">Cleaning</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Give your furniture new life with our professional upholstery cleaning
                service. We safely clean and refresh sofas, chairs, and office furniture,
                removing stains, odors, and allergens.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="gap-2" data-testid="button-service-quote">
                    Request a Quote
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href={`tel:${businessInfo.phone}`}>
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-service-call">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
            
            {/* Image placeholder */}
            <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center" data-testid="image-service-upholstery">
              <div className="text-center p-8">
                <Sofa className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Upholstery Cleaning Image
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Upload to: /images/upholstery/
                </p>
              </div>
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
                Professional Upholstery Care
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
              <Badge variant="outline" className="mb-4">What We Clean</Badge>
              <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
                Furniture We Service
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

      {/* Fabric Types Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Fabric Types</Badge>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Safe for All Upholstery
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our technicians are trained to handle all types of upholstery fabrics
              with the appropriate cleaning methods.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold mb-3">Natural Fabrics</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Cotton</li>
                  <li>Linen</li>
                  <li>Wool</li>
                  <li>Silk</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold mb-3">Synthetic Fabrics</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Polyester</li>
                  <li>Nylon</li>
                  <li>Microfiber</li>
                  <li>Acrylic</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold mb-3">Specialty Materials</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Leather</li>
                  <li>Velvet</li>
                  <li>Chenille</li>
                  <li>Blended Fabrics</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Sofa className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Refresh Your Furniture Today
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Don't live with stained or odorous furniture. Our professional upholstery
            cleaning restores comfort and cleanliness to your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2 text-base" data-testid="button-cta-quote">
                Get Your Free Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={`tel:${businessInfo.phone}`}>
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
