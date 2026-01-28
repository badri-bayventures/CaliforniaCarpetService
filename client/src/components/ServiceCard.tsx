import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Building2, Waves, Grid3X3, Sofa, Dog, Sparkles } from "lucide-react";

const iconMap = {
  Building2,
  Waves,
  Grid3X3,
  Sofa,
  Dog,
  Sparkles,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
  href: string;
}

export function ServiceCard({ title, description, icon, href }: ServiceCardProps) {
  const Icon = iconMap[icon];

  return (
    <Link href={href}>
      <Card className="group hover-elevate transition-all duration-300 h-full cursor-pointer" data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <CardContent className="p-6 flex flex-col h-full">
          <div className="mb-4 w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm flex-grow leading-relaxed">
            {description}
          </p>
          <div className="mt-4 pt-4 border-t flex items-center gap-1 text-primary font-medium text-sm">
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
