import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export interface QuoteRequest extends ContactFormData {
  id: string;
  createdAt: Date;
}

export const services = [
  {
    id: "commercial-janitorial",
    title: "Commercial Janitorial Services",
    shortTitle: "Commercial Janitorial",
    description: "Professional cleaning for offices, retail spaces, medical facilities, and more.",
    icon: "Building2",
    href: "/services/commercial-janitorial",
    imageFolder: "janitorial",
  },
  {
    id: "steam-carpet-cleaning",
    title: "Steam Carpet Cleaning",
    shortTitle: "Carpet Cleaning",
    description: "Deep extraction cleaning for residential and commercial carpets.",
    icon: "Waves",
    href: "/services/steam-carpet-cleaning",
    imageFolder: "carpet",
  },
  {
    id: "tile-grout-cleaning",
    title: "Tile & Grout Cleaning",
    shortTitle: "Tile & Grout",
    description: "Restore the original beauty of your tile floors and surfaces.",
    icon: "Grid3X3",
    href: "/services/tile-grout-cleaning",
    imageFolder: "tile-grout",
  },
  {
    id: "upholstery-cleaning",
    title: "Upholstery Cleaning",
    shortTitle: "Upholstery",
    description: "Expert cleaning for sofas, chairs, and office furniture.",
    icon: "Sofa",
    href: "/services/upholstery-cleaning",
    imageFolder: "upholstery",
  },
  {
    id: "pet-odor-removal",
    title: "Pet Odor Removal",
    shortTitle: "Pet Odor Removal",
    description: "Enzyme-based treatments to eliminate pet odors at the source.",
    icon: "Dog",
    href: "/services/pet-odor-removal",
    imageFolder: "pet-odor",
  },
  {
    id: "strip-wax-floors",
    title: "Strip & Wax Floors",
    shortTitle: "Strip & Wax",
    description: "Commercial-grade floor stripping and waxing for VCT and vinyl.",
    icon: "Sparkles",
    href: "/services/strip-wax-floors",
    imageFolder: "strip-wax",
  },
] as const;

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Office Manager",
    company: "Tech Solutions Inc.",
    content: "California Janitorial has been taking care of our office for over 5 years. Their attention to detail and reliability is unmatched. Our workspace has never looked better!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Property Manager",
    company: "Sunrise Apartments",
    content: "We've trusted them with our carpet cleaning needs across multiple properties. Professional, punctual, and the results speak for themselves. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Linda Martinez",
    role: "Homeowner",
    company: "Residential Client",
    content: "Had stubborn pet odors that other companies couldn't remove. California Janitorial's team worked wonders! Our home smells fresh and clean again. Thank you!",
    rating: 5,
  },
  {
    id: 4,
    name: "Robert Williams",
    role: "Restaurant Owner",
    company: "The Garden Bistro",
    content: "Their commercial janitorial service keeps our restaurant spotless. The staff is friendly, thorough, and always goes the extra mile. A true partner in our success.",
    rating: 5,
  },
];

export const areasServed = [
  "Tracy",
  "Stockton",
  "Manteca",
  "Modesto",
  "Lathrop",
  "Mountain House",
  "Livermore",
  "Dublin",
  "Pleasanton",
  "Fremont",
  "San Ramon",
  "Danville",
  "Brentwood",
  "Antioch",
  "Concord",
  "Walnut Creek",
  "Hayward",
  "Oakland",
  "San Jose",
  "Sacramento",
];

export const businessInfo = {
  name: "California Janitorial Services LLC",
  dba: "California Carpet Cleaning",
  phone: "(925) 383-4060",
  email: "info.californiajanitorservice@gmail.com",
  address: "1921 W. Kavanagh Ave, Tracy, CA 95376",
  website: "https://www.californiacarpetservice.com",
  owner: "Andres Chavez",
};
