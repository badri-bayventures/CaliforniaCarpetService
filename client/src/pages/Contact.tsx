import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { PageMeta } from "@/components/PageMeta";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Loader2,
} from "lucide-react";
import { contactFormSchema, type ContactFormData, services, businessInfo } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/quote", data);
      return response;
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Quote Request Submitted!",
        description: "We'll get back to you as soon as possible.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-[60vh] items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
            Thank You!
          </h1>
          <p className="text-muted-foreground mb-8">
            Your quote request has been submitted successfully. Our team will
            review your request and get back to you within 24 hours.
          </p>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Need immediate assistance?
            </p>
            <a href={`tel:${businessInfo.phone}`} className="lg:hidden">
              <Button className="gap-2" data-testid="button-call-after-submit">
                <Phone className="h-4 w-4" />
                Call {businessInfo.phone}
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  const isSubmitting = mutation.isPending;

  return (
    <>
      <PageMeta 
        title="Contact Us" 
        description="Request a free quote from California Janitorial Services. Contact our friendly team for commercial janitorial, carpet cleaning, and specialty cleaning services."
      />
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <MessageSquare className="h-3 w-3 mr-1" />
              Contact Us
            </Badge>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get a{" "}
              <span className="text-primary">Free Quote</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ready for a cleaner space? Fill out the form below or give us a
              call. Our friendly team is here to help with all your cleaning needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 md:p-8">
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                    Request a Quote
                  </h2>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="John Smith"
                                  disabled={isSubmitting}
                                  {...field}
                                  data-testid="input-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="john@example.com"
                                  disabled={isSubmitting}
                                  {...field}
                                  data-testid="input-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input
                                  type="tel"
                                  placeholder="(555) 123-4567"
                                  disabled={isSubmitting}
                                  {...field}
                                  data-testid="input-phone"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="service"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Service Needed</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                disabled={isSubmitting}
                              >
                                <FormControl>
                                  <SelectTrigger data-testid="select-service" disabled={isSubmitting}>
                                    <SelectValue placeholder="Select a service" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {services.map((service) => (
                                    <SelectItem
                                      key={service.id}
                                      value={service.id}
                                      data-testid={`option-service-${service.id}`}
                                    >
                                      {service.shortTitle}
                                    </SelectItem>
                                  ))}
                                  <SelectItem value="other" data-testid="option-service-other">
                                    Other
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your cleaning needs, the size of your space, and any specific requirements..."
                                className="min-h-[120px] resize-none"
                                disabled={isSubmitting}
                                {...field}
                                data-testid="textarea-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full gap-2"
                        disabled={isSubmitting}
                        data-testid="button-submit-quote"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Submit Quote Request
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-lg mb-4">
                    Contact Information
                  </h3>
                  <ul className="space-y-4">
                    <li>
                      <a
                        href={`tel:${businessInfo.phone}`}
                        className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                        data-testid="contact-phone"
                      >
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">Phone</div>
                          <div className="text-sm">{businessInfo.phone}</div>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${businessInfo.email}`}
                        className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                        data-testid="contact-email"
                      >
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">Email</div>
                          <div className="text-sm break-all">{businessInfo.email}</div>
                        </div>
                      </a>
                    </li>
                    <li>
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">Address</div>
                          <div className="text-sm">{businessInfo.address}</div>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-10 h-10 rounded-md bg-secondary/10 flex items-center justify-center flex-shrink-0">
                          <Clock className="h-5 w-5 text-secondary" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-foreground">Hours</div>
                          <div className="text-sm">Mon - Sat: 7am - 7pm</div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6 text-center">
                  <h3 className="font-heading font-semibold text-lg mb-2">
                    Need Immediate Help?
                  </h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">
                    Call us now for a quick response to your cleaning needs.
                  </p>
                  <a href={`tel:${businessInfo.phone}`} className="lg:hidden">
                    <Button
                      variant="secondary"
                      className="gap-2"
                      data-testid="button-call-immediate"
                    >
                      <Phone className="h-4 w-4" />
                      {businessInfo.phone}
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
