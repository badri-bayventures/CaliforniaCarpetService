import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Building,
  Store,
  GraduationCap,
  Stethoscope,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function StripWaxFloors() {
  const benefits = [
    "Complete old wax removal",
    "Commercial-grade wax application",
    "Restores floor shine",
    "Protects against wear and tear",
    "Slip-resistant finish available",
    "Extends floor lifespan",
    "Professional buffing included",
    "Fast-drying formulas",
  ];

  const idealFor = [
    { icon: Building, text: "Office Buildings" },
    { icon: Store, text: "Retail Stores" },
    { icon: GraduationCap, text: "Schools" },
    { icon: Stethoscope, text: "Healthcare Facilities" },
  ];

  return (
    <>
      <PageMeta 
        title="Strip & Wax Floors" 
        description="Professional floor stripping and waxing services. Restore shine to VCT, linoleum, and hard floors with commercial-grade products and expert application."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Sparkles className="h-3 w-3 mr-1" />
                Floor Care
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Strip &{" "}
                <span className="text-primary">Wax Floors</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Restore the brilliant shine to your VCT, vinyl, and hard surface
                floors with our professional strip and wax service. We remove old,
                yellowed wax and apply fresh, protective coats for lasting beauty.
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
            <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center" data-testid="image-service-floor">
              <div className="text-center p-8">
                <Sparkles className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Strip & Wax Floors Image
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Upload to: /images/floor/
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
                Professional Floor Restoration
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
                Commercial Facilities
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

      {/* Process Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Process</Badge>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              The Strip & Wax Process
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  1
                </div>
                <h3 className="font-heading font-semibold mb-2">Stripping</h3>
                <p className="text-sm text-muted-foreground">
                  Complete removal of old wax buildup and embedded dirt.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  2
                </div>
                <h3 className="font-heading font-semibold mb-2">Cleaning</h3>
                <p className="text-sm text-muted-foreground">
                  Thorough cleaning and neutralization of the floor surface.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  3
                </div>
                <h3 className="font-heading font-semibold mb-2">Wax Application</h3>
                <p className="text-sm text-muted-foreground">
                  Multiple coats of commercial-grade floor finish applied.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  4
                </div>
                <h3 className="font-heading font-semibold mb-2">Buffing</h3>
                <p className="text-sm text-muted-foreground">
                  High-speed buffing for a brilliant, long-lasting shine.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Floor Types Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Floor Types</Badge>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              Floors We Service
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold mb-3">VCT Floors</h3>
                <p className="text-sm text-muted-foreground">
                  Vinyl Composition Tile commonly found in commercial settings.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold mb-3">Vinyl Floors</h3>
                <p className="text-sm text-muted-foreground">
                  Sheet vinyl and luxury vinyl plank flooring.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="font-heading font-semibold mb-3">Linoleum</h3>
                <p className="text-sm text-muted-foreground">
                  Traditional linoleum floors in homes and businesses.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Sparkles className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Make Your Floors Shine Again
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            A professional strip and wax transforms tired, dull floors into
            brilliant, protected surfaces that make a great impression.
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
