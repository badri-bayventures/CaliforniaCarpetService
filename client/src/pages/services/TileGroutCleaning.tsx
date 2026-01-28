import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Grid3X3,
  CheckCircle,
  ArrowRight,
  Home,
  Building,
  UtensilsCrossed,
  Droplets,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function TileGroutCleaning() {
  const benefits = [
    "Restore original tile appearance",
    "Deep clean grout lines",
    "Remove mold and mildew",
    "Eliminate bacteria buildup",
    "Professional sealing options",
    "Safe for all tile types",
    "Long-lasting results",
    "Eco-friendly products",
  ];

  const idealFor = [
    { icon: UtensilsCrossed, text: "Kitchens" },
    { icon: Droplets, text: "Bathrooms" },
    { icon: Building, text: "Commercial Floors" },
    { icon: Home, text: "Entryways" },
  ];

  return (
    <>
      <PageMeta 
        title="Tile & Grout Cleaning" 
        description="Professional tile and grout cleaning that restores your floors to like-new condition. Removes mold, mildew, and bacteria with sealing options available."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Grid3X3 className="h-3 w-3 mr-1" />
                Floor Restoration
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Tile &{" "}
                <span className="text-primary">Grout Cleaning</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Transform your tile floors and surfaces back to their original beauty.
                Our professional tile and grout cleaning removes years of embedded
                dirt, grime, and discoloration.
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
            <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center" data-testid="image-service-tile">
              <div className="text-center p-8">
                <Grid3X3 className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Tile & Grout Cleaning Image
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Upload to: /images/tile/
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
                Professional Tile & Grout Care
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
                Areas We Clean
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

      {/* Before/After Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">The Difference</Badge>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              See the Transformation
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our professional cleaning and optional sealing service restores your
              tile and grout to like-new condition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-4 text-center">
                  What We Address
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    Discolored and stained grout lines
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    Embedded dirt in tile pores
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    Mold and mildew growth
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    Soap scum and hard water deposits
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive">•</span>
                    Dull, lackluster tile surfaces
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-heading font-semibold text-lg mb-4 text-center">
                  Our Results
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    Bright, uniform grout color
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    Clean, sanitized surfaces
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    Mold and bacteria eliminated
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    Restored original appearance
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-secondary">•</span>
                    Protected with optional sealing
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Grid3X3 className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Restore Your Tile's Original Beauty
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Don't replace — restore! Our professional tile and grout cleaning
            saves you money while delivering stunning results.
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
