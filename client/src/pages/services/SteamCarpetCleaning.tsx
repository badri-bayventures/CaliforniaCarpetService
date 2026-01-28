import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Waves,
  CheckCircle,
  ArrowRight,
  Home,
  Building,
  Baby,
  Dog,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function SteamCarpetCleaning() {
  const benefits = [
    "Hot water extraction for deep cleaning",
    "Removes embedded dirt and allergens",
    "Safe for children and pets",
    "Fast drying times (4-6 hours)",
    "Eco-friendly cleaning solutions",
    "Extends carpet life",
    "Removes stubborn stains",
    "Freshens and deodorizes",
  ];

  const idealFor = [
    { icon: Home, text: "Residential Homes" },
    { icon: Building, text: "Commercial Offices" },
    { icon: Baby, text: "Homes with Kids" },
    { icon: Dog, text: "Pet Owners" },
  ];

  return (
    <>
      <PageMeta 
        title="Steam Carpet Cleaning" 
        description="Deep steam carpet cleaning using hot water extraction. Removes allergens, stains, and dirt. Safe for children and pets with fast drying times."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Waves className="h-3 w-3 mr-1" />
                Deep Cleaning
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Steam{" "}
                <span className="text-primary">Carpet Cleaning</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Revitalize your carpets with our professional steam cleaning service.
                Our hot water extraction method removes deep-seated dirt, allergens,
                and stains, leaving your carpets fresh, clean, and healthy.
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
            <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center" data-testid="image-service-carpet">
              <div className="text-center p-8">
                <Waves className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Steam Carpet Cleaning Image
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Upload to: /images/carpet/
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
                The Power of Steam Cleaning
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
                Perfect For Your Space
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
              How Steam Carpet Cleaning Works
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  1
                </div>
                <h3 className="font-heading font-semibold mb-2">Inspection</h3>
                <p className="text-sm text-muted-foreground">
                  We assess your carpet's condition and identify problem areas.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  2
                </div>
                <h3 className="font-heading font-semibold mb-2">Pre-Treatment</h3>
                <p className="text-sm text-muted-foreground">
                  Eco-friendly solutions break down dirt and stains.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  3
                </div>
                <h3 className="font-heading font-semibold mb-2">Steam Extraction</h3>
                <p className="text-sm text-muted-foreground">
                  Hot water extraction removes dirt deep from carpet fibers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  4
                </div>
                <h3 className="font-heading font-semibold mb-2">Speed Dry</h3>
                <p className="text-sm text-muted-foreground">
                  Professional drying ensures your carpet is ready quickly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Waves className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready for Fresher, Cleaner Carpets?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Schedule your steam carpet cleaning today and experience the difference
            professional deep cleaning makes.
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
