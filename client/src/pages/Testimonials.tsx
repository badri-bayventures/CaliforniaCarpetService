import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TestimonialCard } from "@/components/TestimonialCard";
import { PageMeta } from "@/components/PageMeta";
import { Phone, Star, ArrowRight, MessageSquare, ExternalLink } from "lucide-react";
import { testimonials, businessInfo } from "@shared/schema";

export default function Testimonials() {
  return (
    <>
      <PageMeta 
        title="Testimonials" 
        description="Read what our customers say about California Janitorial Services. 5-star rated cleaning company trusted by businesses and homeowners across California."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <MessageSquare className="h-3 w-3 mr-1" />
              Testimonials
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              What Our{" "}
              <span className="text-primary">Customers Say</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Don't just take our word for it. Read what our valued customers have
              to say about their experience with California Janitorial Services.
            </p>
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="py-12 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-8 w-8 fill-accent text-accent" />
              ))}
            </div>
            <div className="text-3xl font-heading font-bold text-foreground mb-2">
              5.0 Star Rating
            </div>
            <p className="text-muted-foreground">
              Based on {testimonials.length}+ verified customer reviews
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4">Google Reviews</Badge>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Us on Google
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Check out our reviews on Google and share your experience with others.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto" data-testid="card-google-reviews">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">
                California Janitorial Services
              </h3>
              <div className="flex justify-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6">
                We're proud of our 5-star rating on Google. Leave us a review
                and let us know about your experience!
              </p>
              <Button variant="outline" className="gap-2" data-testid="button-google-reviews">
                View on Google
                <ExternalLink className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Join Our Happy Customers
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Experience the quality service that earns us five-star reviews.
            Contact us today for your free quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="gap-2 text-base" data-testid="button-testimonials-cta-quote">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href={`tel:${businessInfo.phone}`} className="lg:hidden">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-testimonials-cta-call"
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
