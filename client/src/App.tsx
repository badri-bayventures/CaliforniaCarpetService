import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { MobileCallButton } from "@/components/MobileCallButton";
import { ScrollToTop } from "@/components/ScrollToTop";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Gallery from "@/pages/Gallery";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";
import CommercialJanitorial from "@/pages/services/CommercialJanitorial";
import SteamCarpetCleaning from "@/pages/services/SteamCarpetCleaning";
import TileGroutCleaning from "@/pages/services/TileGroutCleaning";
import UpholsteryCleaning from "@/pages/services/UpholsteryCleaning";
import PetOdorRemoval from "@/pages/services/PetOdorRemoval";
import StripWaxFloors from "@/pages/services/StripWaxFloors";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/contact" component={Contact} />
      <Route path="/services/commercial-janitorial" component={CommercialJanitorial} />
      <Route path="/services/steam-carpet-cleaning" component={SteamCarpetCleaning} />
      <Route path="/services/tile-grout-cleaning" component={TileGroutCleaning} />
      <Route path="/services/upholstery-cleaning" component={UpholsteryCleaning} />
      <Route path="/services/pet-odor-removal" component={PetOdorRemoval} />
      <Route path="/services/strip-wax-floors" component={StripWaxFloors} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="flex flex-col min-h-screen">
          <ScrollToTop />
          <Navigation />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
          <MobileCallButton />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
