import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Shield,
  Users,
  Clock,
  Leaf,
  Award,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react";
import { services, testimonials, areasServed, businessInfo } from "@shared/schema";

export default function Home() {
  const [vanAnimationStarted, setVanAnimationStarted] = useState(false);
  const servicesSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !vanAnimationStarted) {
            setVanAnimationStarted(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (servicesSectionRef.current) {
      observer.observe(servicesSectionRef.current);
    }

    return () => observer.disconnect();
  }, [vanAnimationStarted]);

  return (
    <>
      <PageMeta 
        title="Home" 
        description="California Janitorial Services - Your trusted local cleaning company. Commercial janitorial, steam carpet cleaning, tile & grout, and more. Family-owned, licensed & insured."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 md:py-28 overflow-hidden min-h-[500px] md:min-h-0">
        <div 
          className="absolute inset-0 bg-cover bg-top"
          style={{ backgroundImage: "url('/images/janitorial/janitorial-1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-black/90 via-black/80 to-black/70" />
        {/* Additional overlay to better hide background text */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-4" data-testid="badge-hero">
              <Shield className="h-3 w-3 mr-1" />
              Licensed & Insured
            </Badge>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Your Trusted Local{" "}
              <span className="text-accent">Cleaning Partner</span>
            </h1>
            <p className="text-base md:text-xl text-gray-200 mb-6 md:mb-8 leading-relaxed">
              Family-owned and operated, California Janitorial Services provides
              reliable commercial janitorial and residential cleaning solutions
              using eco-friendly products. Serving Tracy, Stockton, and the Central Valley.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="gap-2 text-base" data-testid="button-hero-quote">
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href={`tel:${businessInfo.phone}`} className="lg:hidden">
                <Button size="lg" variant="outline" className="gap-2 text-base bg-white/10 backdrop-blur border-white/30 text-white hover:bg-white/20" data-testid="button-hero-call">
                  <Phone className="h-4 w-4" />
                  {businessInfo.phone}
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="container mx-auto px-4 mt-12 relative z-10">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-gray-200">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-accent" />
              <span>Commercial Experts</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-secondary" />
              <span>Eco-Friendly Products</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-accent" />
              <span>Family-Owned</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" />
              <span>Reliable Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Van Animation */}
      <section ref={servicesSectionRef} className="relative py-16 md:py-20 bg-background overflow-x-hidden">
        {/* Van Animation - Triggered by IntersectionObserver */}
        <div 
          className="hidden md:block absolute top-4 left-0 right-0 z-10 pointer-events-none"
        >
          <div
            style={{
              transform: vanAnimationStarted ? undefined : "translateX(-100%)",
              animation: vanAnimationStarted ? "slideInVan 2.8s ease-out forwards" : "none",
            }}
          >
            <img 
              src="/images/van-animation/moving-van-final.png" 
              alt="California Janitorial Services Van"
              className="w-auto h-auto max-h-40 lg:max-h-48 object-contain"
            />
          </div>
        </div>
        <style>{`
          @keyframes slideInVan {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(75vw);
            }
          }
        `}</style>

        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Services</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional Cleaning Solutions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From commercial janitorial services to specialized carpet and floor
              care, we offer comprehensive cleaning solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon as any}
                href={service.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Why Choose Us</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              The California Janitorial Difference
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We take pride in delivering exceptional cleaning services with a
              personal touch that only a family-owned business can provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card data-testid="card-why-licensed">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Licensed & Insured
                </h3>
                <p className="text-sm text-muted-foreground">
                  Fully licensed, bonded, and insured for your complete peace of mind.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-why-family">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Family-Owned
                </h3>
                <p className="text-sm text-muted-foreground">
                  Proud family business with values rooted in quality and trust.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-why-eco">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Eco-Friendly
                </h3>
                <p className="text-sm text-muted-foreground">
                  Safe, organic products that protect your family and the environment.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="card-why-trusted">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">
                  Trusted Partners
                </h3>
                <p className="text-sm text-muted-foreground">
                  Long-term partnerships with commercial and residential customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4">Recognition</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Certifications & Recognition
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Recognized for quality, reliability, and customer satisfaction.
            </p>
          </div>

          <div className="flex justify-center">
            <Card className="max-w-md" data-testid="card-certification">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <img 
                    src="/images/certifications/cert1.png" 
                    alt="Professional certification" 
                    className="max-h-40 w-auto object-contain"
                  />
                </div>
                <h3 className="font-heading text-xl font-bold mb-2">
                  Certified Professional Service
                </h3>
                <p className="text-muted-foreground text-sm">
                  Recognized for excellence in commercial cleaning services and
                  outstanding customer satisfaction ratings.
                </p>
                <div className="flex justify-center gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Testimonials</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our valued customers
              have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/testimonials">
              <Button variant="outline" className="gap-2" data-testid="button-view-testimonials">
                View All Testimonials
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Areas Served Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4">Service Area</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Areas We Serve
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Proudly serving communities throughout the Central Valley and Bay Area.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {areasServed.map((city) => (
                <div
                  key={city}
                  className="px-3 py-2 bg-muted/50 rounded-md text-center text-sm text-muted-foreground"
                  data-testid={`area-${city.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready for a Cleaner Space?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Contact us today for a free, no-obligation quote. Our friendly team
            is ready to help you with all your cleaning needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2 text-base" data-testid="button-cta-quote">
                Get a Quote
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
