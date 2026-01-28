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
    name: "Vimal",
    role: "Google Review",
    company: "Carpet & Floor Cleaning",
    content: "Great price! My floor looks like new. They removed some of the grout stains and tough to remove stains as well. They use high quality equipment, so very effective. On time and quick.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sherry",
    role: "Google Review",
    company: "Carpet Cleaning",
    content: "I was really thinking of replacing my front room carpet because it was pretty soiled. When Andres arrived we asked how much it would be to clean he did it for free with the two rooms he was here for. The carpets look great and the price was good. I will be definitely using Andres again and referring him to family and friends. Thank you again Andres your work and customer service is awesome!",
    rating: 5,
  },
  {
    id: 3,
    name: "Liz",
    role: "Google Review",
    company: "Rental Property Cleaning",
    content: "I highly recommend California Janitorial Services. They cleaned my rental property spotlessly and did extra service. Andres, the manager is professional and accommodative. Their price is unbeatable and their work has quality. I'm so glad I hired them. Thanks Andres for the great job!",
    rating: 5,
  },
  {
    id: 4,
    name: "Robert",
    role: "Google Review",
    company: "Cleaning Services",
    content: "Dealing with Andres was a great experience. He did a very good job. And at a fair price. Andres was kind, courteous and professional. I would highly recommend them.",
    rating: 5,
  },
  {
    id: 5,
    name: "Guru",
    role: "Google Review",
    company: "Professional Services",
    content: "Great price! Very professional and great service.",
    rating: 5,
  },
  {
    id: 6,
    name: "Jessica",
    role: "Google Review",
    company: "Cleaning Services",
    content: "Great service, very professional and reasonably priced. Andres is a miracle worker.",
    rating: 5,
  },
  {
    id: 7,
    name: "Lorena",
    role: "Google Review",
    company: "Cleaning Services",
    content: "Amazing job!",
    rating: 5,
  },
];

export const areasServed = [
  "Antioch",
  "Brentwood",
  "Concord",
  "Danville",
  "Dublin",
  "Fremont",
  "Lathrop",
  "Livermore",
  "Manteca",
  "Modesto",
  "Mountain House",
  "Pleasanton",
  "San Ramon",
  "Stockton",
  "Tracy",
  "Walnut Creek",
];

export const businessInfo = {
  name: "California Janitorial Services LLC",
  dba: "California Carpet Cleaning",
  phone: "(925) 383-4060",
  email: "info@californiacarpetservices.com",
  address: "1921 W. Kavanagh Ave, Tracy, CA 95376",
  website: "https://www.californiacarpetservice.com",
  owner: "Andres Chavez",
};
