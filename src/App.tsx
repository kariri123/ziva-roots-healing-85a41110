import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Gallery from "./pages/Gallery";
import StoryDetail from "./pages/StoryDetail";
import RootsOrigin from "./pages/services/RootsOrigin";
import CommunityHealing from "./pages/services/CommunityHealing";
import NaturalLaw from "./pages/services/NaturalLaw";
import Agroecology from "./pages/services/Agroecology";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/stories/:slug" element={<StoryDetail />} />
          <Route path="/services/roots-origin" element={<RootsOrigin />} />
          <Route path="/services/community-healing" element={<CommunityHealing />} />
          <Route path="/services/natural-law" element={<NaturalLaw />} />
          <Route path="/services/agroecology" element={<Agroecology />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
