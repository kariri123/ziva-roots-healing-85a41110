import { Link } from "react-router-dom";
import { ArrowLeft, Sprout, TreeDeciduous, Droplets, Recycle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import { Button } from "@/components/ui/button";
import agroecology1 from "@/assets/gallery/agroecology-1.jpg";
import agroecology2 from "@/assets/gallery/agroecology-2.jpg";

const Agroecology = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative h-[50vh] min-h-[400px]">
          <img
            src={agroecology1}
            alt="Agroecology and Landscaping"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="max-w-4xl mx-auto">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors"
              >
                <ArrowLeft size={20} />
                Back to Home
              </Link>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Agroecology & Landscaping
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            We transform landscapes through sustainable agricultural practices that 
            honor traditional knowledge. Our approach combines ancient wisdom with 
            modern ecological understanding to create thriving, regenerative systems.
          </p>

          {/* What We Offer */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-muted/50 rounded-2xl p-6">
              <Sprout className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Permaculture Design
              </h3>
              <p className="text-muted-foreground">
                Creating self-sustaining food systems and landscapes that 
                work with nature's patterns for maximum productivity.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <TreeDeciduous className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Food Forest Development
              </h3>
              <p className="text-muted-foreground">
                Establishing multi-layered edible ecosystems that provide 
                abundant food while regenerating the land.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Droplets className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Water Management
              </h3>
              <p className="text-muted-foreground">
                Implementing rainwater harvesting, swales, and sustainable 
                irrigation systems for water security.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Recycle className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Soil Regeneration
              </h3>
              <p className="text-muted-foreground">
                Building healthy, living soils through composting, cover 
                cropping, and natural fertility practices.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="mb-16">
            <img
              src={agroecology2}
              alt="Permaculture food forest"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-nature rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Grow with Us
            </h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Learn sustainable farming practices and help us create 
              food security for communities while healing the land.
            </p>
            <JoinForm
              trigger={
                <Button variant="secondary" size="lg">
                  Join Our Community
                </Button>
              }
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Agroecology;
