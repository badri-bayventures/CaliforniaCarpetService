import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Dog,
  CheckCircle,
  ArrowRight,
  Home,
  Sofa,
  Droplets,
  Shield,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function PetOdorRemoval() {
  const benefits = [
    "Enzyme-based odor elimination",
    "Targets odor at the source",
    "Safe for pets and children",
    "Works on carpets and upholstery",
    "Removes urine, feces, and vomit odors",
    "Prevents pets from re-marking",
    "Non-toxic, eco-friendly solutions",
    "Long-lasting freshness",
  ];

  const idealFor = [
    { icon: Home, text: "Pet Owner Homes" },
    { icon: Sofa, text: "Furniture & Carpets" },
    { icon: Droplets, text: "Accident Areas" },
    { icon: Shield, text: "Allergy Sufferers" },
  ];

  return (
    <>
      <PageMeta 
        title="Pet Odor Removal" 
        description="Professional pet odor and stain removal using enzyme-based treatments. Eliminates odors at the source, safe for pets and children."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                <Dog className="h-3 w-3 mr-1" />
                Odor Elimination
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Pet Odor{" "}
                <span className="text-primary">Removal</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Love your pets but not their odors? Our professional pet odor removal
                service uses enzyme-based treatments to completely eliminate pet odors
                at the source — not just mask them.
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
            <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center" data-testid="image-service-pet">
              <div className="text-center p-8">
                <Dog className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm">
                  Pet Odor Removal Image
                </p>
                <p className="text-xs text-muted-foreground/60 mt-2">
                  Upload to: /images/pet/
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
                Effective Odor Elimination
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
                Who We Help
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

      {/* How It Works Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Approach</Badge>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">
              The Science Behind Our Treatment
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Unlike air fresheners that mask odors, our enzyme-based treatment
              breaks down odor-causing molecules at the molecular level.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  1
                </div>
                <h3 className="font-heading font-semibold text-center mb-3">Locate the Source</h3>
                <p className="text-sm text-muted-foreground text-center">
                  Using UV lights and moisture detectors, we find all contaminated
                  areas, even those invisible to the naked eye.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  2
                </div>
                <h3 className="font-heading font-semibold text-center mb-3">Enzyme Treatment</h3>
                <p className="text-sm text-muted-foreground text-center">
                  We apply specialized enzymes that break down the proteins and
                  bacteria causing the odor.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-heading font-bold">
                  3
                </div>
                <h3 className="font-heading font-semibold text-center mb-3">Complete Elimination</h3>
                <p className="text-sm text-muted-foreground text-center">
                  The treatment continues working even after we leave, ensuring
                  complete and permanent odor removal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Dog className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            A Fresh Home for You and Your Pets
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Say goodbye to embarrassing pet odors. Our treatment is safe for your
            furry friends and guaranteed to work.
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
