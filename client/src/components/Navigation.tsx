import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown, Phone } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { services, businessInfo } from "@shared/schema";

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/gallery", label: "Gallery" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-[9999] w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img 
              src="/images/logo.png" 
              alt="California Carpet Cleaning" 
              className="h-20 w-auto"
              data-testid="link-logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/">
              <Button
                variant={isActive("/") ? "secondary" : "ghost"}
                className="font-medium"
                data-testid="nav-home"
              >
                Home
              </Button>
            </Link>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={location.startsWith("/services") ? "secondary" : "ghost"}
                  className="font-medium gap-1"
                  data-testid="nav-services-dropdown"
                >
                  Services
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56 z-[10000]">
                {services.map((service) => (
                  <DropdownMenuItem key={service.id} asChild>
                    <Link
                      href={service.href}
                      className="w-full cursor-pointer"
                      data-testid={`nav-service-${service.id}`}
                    >
                      {service.shortTitle}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/about">
              <Button
                variant={isActive("/about") ? "secondary" : "ghost"}
                className="font-medium"
                data-testid="nav-about"
              >
                About Us
              </Button>
            </Link>

            <Link href="/gallery">
              <Button
                variant={isActive("/gallery") ? "secondary" : "ghost"}
                className="font-medium"
                data-testid="nav-gallery"
              >
                Gallery
              </Button>
            </Link>

            <Link href="/testimonials">
              <Button
                variant={isActive("/testimonials") ? "secondary" : "ghost"}
                className="font-medium"
                data-testid="nav-testimonials"
              >
                Testimonials
              </Button>
            </Link>

            <Link href="/contact">
              <Button
                variant={isActive("/contact") ? "secondary" : "ghost"}
                className="font-medium"
                data-testid="nav-contact"
              >
                Contact
              </Button>
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a 
              href="https://www.facebook.com/californiacarpetservices" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground"
              data-testid="link-facebook-header"
            >
              <SiFacebook className="h-5 w-5" />
            </a>
            <a 
              href="https://www.instagram.com/californiacarpetservices" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground"
              data-testid="link-instagram-header"
            >
              <SiInstagram className="h-5 w-5" />
            </a>
            <Link href="/contact">
              <Button data-testid="button-quote-header">Get a Quote</Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px]">
              <div className="flex flex-col gap-6 pt-6">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-primary">
                    Menu
                  </span>
                </div>

                <nav className="flex flex-col gap-2">
                  <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant={isActive("/") ? "secondary" : "ghost"}
                      className="w-full justify-start font-medium"
                      data-testid="mobile-nav-home"
                    >
                      Home
                    </Button>
                  </Link>

                  <div className="py-2">
                    <span className="px-4 text-sm font-semibold text-muted-foreground">
                      Services
                    </span>
                    <div className="mt-2 flex flex-col gap-1">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          href={service.href}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <Button
                            variant={location === service.href ? "secondary" : "ghost"}
                            className="w-full justify-start font-medium pl-6"
                            data-testid={`mobile-nav-service-${service.id}`}
                          >
                            {service.shortTitle}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant={isActive("/about") ? "secondary" : "ghost"}
                      className="w-full justify-start font-medium"
                      data-testid="mobile-nav-about"
                    >
                      About Us
                    </Button>
                  </Link>

                  <Link href="/gallery" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant={isActive("/gallery") ? "secondary" : "ghost"}
                      className="w-full justify-start font-medium"
                      data-testid="mobile-nav-gallery"
                    >
                      Gallery
                    </Button>
                  </Link>

                  <Link href="/testimonials" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant={isActive("/testimonials") ? "secondary" : "ghost"}
                      className="w-full justify-start font-medium"
                      data-testid="mobile-nav-testimonials"
                    >
                      Testimonials
                    </Button>
                  </Link>

                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button
                      variant={isActive("/contact") ? "secondary" : "ghost"}
                      className="w-full justify-start font-medium"
                      data-testid="mobile-nav-contact"
                    >
                      Contact
                    </Button>
                  </Link>
                </nav>

                <div className="flex flex-col gap-3 pt-4 border-t">
                  <a href={`tel:${businessInfo.phone}`}>
                    <Button variant="outline" className="w-full gap-2" data-testid="mobile-button-call">
                      <Phone className="h-4 w-4" />
                      {businessInfo.phone}
                    </Button>
                  </a>
                  <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full" data-testid="mobile-button-quote">
                      Get a Quote
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
