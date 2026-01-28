import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Shield,
  Users,
  Heart,
  Award,
  Clock,
  Leaf,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { businessInfo } from "@shared/schema";

export default function About() {
  return (
    <>
      <PageMeta 
        title="About Us" 
        description="Learn about California Janitorial Services - A family-owned cleaning company committed to excellence. Licensed, insured, and serving California communities with pride."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Users className="h-3 w-3 mr-1" />
              About Us
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              A Family Committed to{" "}
              <span className="text-primary">Excellence</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              California Janitorial Services is more than just a cleaning company.
              We're a family dedicated to providing exceptional service and building
              lasting relationships with our customers.
            </p>
          </div>
        </div>
      </section>

      {/* Message from Owner Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image placeholder */}
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] bg-muted rounded-lg flex items-center justify-center" data-testid="image-about-family">
                <div className="text-center p-8">
                  <Users className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                  <p className="text-muted-foreground text-sm">
                    Family Photo Placeholder
                  </p>
                  <p className="text-xs text-muted-foreground/60 mt-2">
                    Upload to: /images/about/
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <Badge variant="outline" className="mb-4">Message from the Owner</Badge>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                Building Trust, One Clean Space at a Time
              </h2>
              <div className="prose prose-lg text-muted-foreground space-y-4">
                <p>
                  When I started California Janitorial Services, I had one simple
                  goal: to provide the kind of honest, reliable cleaning service
                  that I would want for my own business and home. That commitment
                  hasn't changed.
                </p>
                <p>
                  As a family-owned business, we understand that trust is earned.
                  Every member of our team shares our family values of integrity,
                  hard work, and attention to detail. We treat every space we
                  clean as if it were our own.
                </p>
                <p>
                  We're proud to use eco-friendly, organic cleaning products that
                  are safe for your family, pets, and employees. It's part of our
                  commitment to not just cleaning spaces, but caring for the
                  community we serve.
                </p>
                <p>
                  Thank you for considering us for your cleaning needs. We look
                  forward to the opportunity to serve you and exceed your
                  expectations.
                </p>
                <p className="font-semibold text-foreground">
                  — The California Janitorial Services Family
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values guide everything we do, from how we treat our customers
              to how we approach each cleaning job.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card data-testid="card-value-integrity">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Family Values
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We treat every customer like family, with honesty, respect, and
                  genuine care for your satisfaction.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-value-quality">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-secondary/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Pride in Workmanship
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We take genuine pride in our work, ensuring every job meets our
                  high standards of quality and thoroughness.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-value-trust">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Community Trust
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We've built lasting relationships with our community through
                  reliability, consistency, and exceptional service.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-value-eco">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-secondary/10 flex items-center justify-center mb-4">
                  <Leaf className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Environmental Care
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our commitment to eco-friendly products protects your health and
                  helps preserve the environment for future generations.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-value-reliability">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-accent/20 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Reliability
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  You can count on us to be there when we say we will, every time.
                  Consistency is the foundation of our service.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-value-professional">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Professional Team
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our trained and insured staff are professionals who take their
                  responsibilities seriously.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Years of Service */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">
              Serving California Since Day One
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="p-6" data-testid="stat-experience">
                <div className="text-4xl font-heading font-bold text-primary mb-2">
                  20+
                </div>
                <div className="text-sm text-muted-foreground">
                  Years of Experience
                </div>
              </div>
              <div className="p-6" data-testid="stat-customers">
                <div className="text-4xl font-heading font-bold text-secondary mb-2">
                  500+
                </div>
                <div className="text-sm text-muted-foreground">
                  Happy Customers
                </div>
              </div>
              <div className="p-6" data-testid="stat-projects">
                <div className="text-4xl font-heading font-bold text-primary mb-2">
                  10K+
                </div>
                <div className="text-sm text-muted-foreground">
                  Projects Completed
                </div>
              </div>
              <div className="p-6" data-testid="stat-team">
                <div className="text-4xl font-heading font-bold text-secondary mb-2">
                  25+
                </div>
                <div className="text-sm text-muted-foreground">
                  Team Members
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Let's Work Together
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Experience the California Janitorial difference. Contact us today for
            a free consultation and quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2 text-base" data-testid="button-about-cta-quote">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={`tel:${businessInfo.phone}`}>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-about-cta-call"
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
