import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businessInfo } from "@shared/schema";

export function MobileCallButton() {
  return (
    <div className="fixed bottom-4 right-4 z-50 lg:hidden">
      <a href={`tel:${businessInfo.phone}`}>
        <Button
          size="lg"
          className="rounded-full shadow-lg gap-2 px-6"
          data-testid="button-mobile-call-sticky"
        >
          <Phone className="h-5 w-5" />
          <span className="font-semibold">Call Now</span>
        </Button>
      </a>
    </div>
  );
}
