import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageMeta } from "@/components/PageMeta";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Camera, X, ChevronLeft, ChevronRight, Building2, Sparkles, Grid3X3, Sofa, PawPrint, Layers, ArrowRight } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

interface ServiceCategory {
  id: string;
  title: string;
  icon: any;
  category: string;
  featuredImage: string;
  href: string;
}

const serviceCategories: ServiceCategory[] = [
  {
    id: "janitorial",
    title: "Commercial Janitorial",
    icon: Building2,
    category: "Commercial Janitorial",
    featuredImage: "/images/janitorial/janitorial-1.jpg",
    href: "/services/commercial-janitorial",
  },
  {
    id: "carpet",
    title: "Carpet Cleaning",
    icon: Sparkles,
    category: "Carpet Cleaning",
    featuredImage: "/images/carpet/carpet 1.jpg",
    href: "/services/steam-carpet-cleaning",
  },
  {
    id: "tile",
    title: "Tile & Grout",
    icon: Grid3X3,
    category: "Tile & Grout",
    featuredImage: "/images/tile-grout/tile&grout1.jpg",
    href: "/services/tile-grout-cleaning",
  },
  {
    id: "upholstery",
    title: "Upholstery",
    icon: Sofa,
    category: "Upholstery",
    featuredImage: "/images/upholstery/upholstery1.jpg",
    href: "/services/upholstery-cleaning",
  },
  {
    id: "pet-odor",
    title: "Pet Odor Removal",
    icon: PawPrint,
    category: "Pet Odor Removal",
    featuredImage: "/images/pet-odor/pet-odor-1.png",
    href: "/services/pet-odor-removal",
  },
  {
    id: "strip-wax",
    title: "Strip & Wax",
    icon: Layers,
    category: "Strip & Wax",
    featuredImage: "/images/strip-wax/strip-wax-1.png",
    href: "/services/strip-wax-floors",
  },
];

const galleryImages: GalleryImage[] = [
  { src: "/images/janitorial/janitorial-1.jpg", alt: "Commercial janitorial cleaning", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial 2.jpg", alt: "Office cleaning service", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial4.jpg", alt: "Professional janitorial work", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial9.jpg", alt: "Commercial cleaning in progress", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial10.jpg", alt: "Janitorial services", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial11.jpg", alt: "Office maintenance", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial12.jpg", alt: "Commercial facility cleaning", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial13.jpg", alt: "Professional cleaning team", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial14.jpg", alt: "Building maintenance", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial15.jpg", alt: "Janitorial excellence", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial16.jpg", alt: "Commercial space cleaning", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial17.jpg", alt: "Professional janitorial team", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial-before.jpg", alt: "Before commercial cleaning", category: "Commercial Janitorial" },
  { src: "/images/janitorial/janitorial-after.jpg", alt: "After commercial cleaning", category: "Commercial Janitorial" },
  
  { src: "/images/carpet/carpet 1.jpg", alt: "Carpet cleaning service", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-2.jpg", alt: "Steam carpet cleaning", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet3.jpg", alt: "Professional carpet care", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet4.jpg", alt: "Deep carpet extraction", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet6.jpg", alt: "Residential carpet cleaning", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet7.jpg", alt: "Commercial carpet cleaning", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-service.jpg", alt: "Carpet cleaning in action", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-before.jpg", alt: "Carpet before cleaning", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-after.jpg", alt: "Carpet after cleaning", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-before2.jpg", alt: "Stained carpet before", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-after1.jpg", alt: "Clean carpet after", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-after2.jpg", alt: "Carpet restoration result", category: "Carpet Cleaning" },
  { src: "/images/carpet/carpet-after3.jpg", alt: "Professional carpet results", category: "Carpet Cleaning" },
  
  { src: "/images/tile-grout/tile&grout1.jpg", alt: "Tile and grout cleaning", category: "Tile & Grout" },
  { src: "/images/tile-grout/tile&grout5.webp", alt: "Professional tile care", category: "Tile & Grout" },
  { src: "/images/tile-grout/tile&grout6.jpg", alt: "Deep grout cleaning", category: "Tile & Grout" },
  { src: "/images/floor/tile&grout2.jpg", alt: "Floor tile restoration", category: "Tile & Grout" },
  { src: "/images/floor/tile&grout3.jpg", alt: "Professional tile cleaning", category: "Tile & Grout" },
  { src: "/images/floor/tile&grout4.jpg", alt: "Grout deep cleaning", category: "Tile & Grout" },
  
  { src: "/images/upholstery/upholstery1.jpg", alt: "Upholstery cleaning service", category: "Upholstery" },
  { src: "/images/upholstery/upholstery3.jpg", alt: "Furniture cleaning", category: "Upholstery" },
  
  { src: "/images/pet-odor/pet-odor-1.png", alt: "Pet odor removal treatment", category: "Pet Odor Removal" },
  { src: "/images/pet-odor/pet-odor1.webp", alt: "Pet stain treatment", category: "Pet Odor Removal" },
  { src: "/images/pet-odor/pet-odor2.webp", alt: "Odor elimination service", category: "Pet Odor Removal" },
  
  { src: "/images/strip-wax/strip-wax-1.png", alt: "Floor stripping and waxing", category: "Strip & Wax" },
  
  { src: "/images/equipments/equipments1.jpg", alt: "Professional cleaning equipment", category: "Equipment" },
  { src: "/images/equipments/equipments 2.jpg", alt: "Cleaning machinery", category: "Equipment" },
  { src: "/images/equipments/equipments3.jpg", alt: "Commercial cleaning tools", category: "Equipment" },
  { src: "/images/equipments/equipments4.jpg", alt: "Industrial equipment", category: "Equipment" },
  { src: "/images/equipments/equipments5.jpg", alt: "Professional-grade machines", category: "Equipment" },
  { src: "/images/equipments/equipments6.jpg", alt: "Cleaning equipment setup", category: "Equipment" },
  { src: "/images/equipments/equipments7.jpg", alt: "High-quality cleaning tools", category: "Equipment" },
  { src: "/images/equipments/equipments9.jpg", alt: "Advanced cleaning equipment", category: "Equipment" },
  { src: "/images/equipments/equipments10.jpg", alt: "Full equipment lineup", category: "Equipment" },
];

const categories = ["All", "Commercial Janitorial", "Carpet Cleaning", "Tile & Grout", "Upholstery", "Pet Odor Removal", "Strip & Wax", "Equipment"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const goToPrevious = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(selectedImageIndex === 0 ? filteredImages.length - 1 : selectedImageIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex(selectedImageIndex === filteredImages.length - 1 ? 0 : selectedImageIndex + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      
      if (e.key === "ArrowLeft") {
        goToPrevious();
      } else if (e.key === "ArrowRight") {
        goToNext();
      } else if (e.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, filteredImages.length]);

  const handleServiceClick = (category: string) => {
    setSelectedCategory(category);
    const gallerySection = document.getElementById("gallery-grid");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <PageMeta 
        title="Gallery" 
        description="View our portfolio of commercial and residential cleaning projects. Before and after photos showcase the quality of California Janitorial Services work."
      />
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                <Camera className="h-3 w-3 mr-1" />
                Our Work
              </Badge>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
                Project{" "}
                <span className="text-primary">Gallery</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Browse our portfolio of commercial and residential cleaning projects. 
                See the quality and attention to detail that sets us apart.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Services Section */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <Badge variant="outline" className="mb-4">Browse by Service</Badge>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                Explore Our Work
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {serviceCategories.map((service) => (
                <Card 
                  key={service.id}
                  className="group cursor-pointer overflow-hidden"
                  onClick={() => handleServiceClick(service.category)}
                  data-testid={`service-card-${service.id}`}
                >
                  <div className="relative aspect-square">
                    <img 
                      src={service.featuredImage}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                      <service.icon className="h-5 w-5 mb-1" />
                      <p className="text-sm font-medium leading-tight">{service.title}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section id="gallery-grid" className="py-8 bg-muted/30 border-y">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                {selectedCategory === "All" ? "All Our Work" : selectedCategory}
              </h2>
              <p className="text-muted-foreground mt-2">
                {filteredImages.length} {filteredImages.length === 1 ? "image" : "images"}
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer hover-elevate"
                  onClick={() => openLightbox(index)}
                  data-testid={`gallery-image-${index}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end">
                    <div className="p-3 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Badge variant="secondary" className="text-xs">
                        {image.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {filteredImages.length === 0 && (
              <div className="text-center py-12">
                <Camera className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                <p className="text-muted-foreground">No images found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Lightbox Dialog */}
        <Dialog open={selectedImageIndex !== null} onOpenChange={() => closeLightbox()}>
          <DialogContent 
            className="max-w-[95vw] md:max-w-4xl p-0 bg-black/95 border-none shadow-2xl [&>button]:hidden" 
            aria-describedby={undefined}
          >
            <VisuallyHidden>
              <DialogTitle>Image Lightbox</DialogTitle>
            </VisuallyHidden>
            {selectedImageIndex !== null && (
              <div className="relative">
                {/* Close button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={closeLightbox}
                  className="absolute top-2 right-2 z-20 rounded-full bg-white/10 text-white border-none"
                  data-testid="lightbox-close"
                >
                  <X className="h-5 w-5" />
                </Button>
                
                {/* Previous button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToPrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/10 text-white border-none"
                  data-testid="lightbox-prev"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                
                {/* Next button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={goToNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 rounded-full bg-white/10 text-white border-none"
                  data-testid="lightbox-next"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
                
                {/* Image container */}
                <div className="flex items-center justify-center min-h-[50vh] md:min-h-[60vh] p-4">
                  <img
                    src={filteredImages[selectedImageIndex].src}
                    alt={filteredImages[selectedImageIndex].alt}
                    className="max-w-full max-h-[75vh] object-contain rounded-lg"
                  />
                </div>
                
                {/* Caption */}
                <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                  <Badge variant="secondary" className="pointer-events-auto">
                    {filteredImages[selectedImageIndex].category}
                  </Badge>
                  <p className="text-white/80 text-sm mt-2">
                    {selectedImageIndex + 1} / {filteredImages.length} (Use arrow keys to navigate)
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
