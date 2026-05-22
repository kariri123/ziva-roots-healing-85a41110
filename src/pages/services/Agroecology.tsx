import { Link } from "react-router-dom";
import { ArrowLeft, Sprout, TreeDeciduous, Droplets, Recycle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import { Button } from "@/components/ui/button";
import h2 from "@/assets/gallery/h2.jpg";
import agroecology2 from "@/assets/gallery/agroecology-2.jpg";

const Agroecology = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative h-[50vh] min-h-[400px]">
          <img
            src={h2}
            alt="Landscape, Holistic Management"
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
        Landscaping & Holistic Management
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              We regenerate landscapes through biodynamic and holistic land management practices that honor indigenous and traditional knowledge. Our approach weaves ancestral wisdom with modern ecological science to design living landscapes that are resilient, productive, and in balance with nature.
          </p>

          {/* What We Offer */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-muted/50 rounded-2xl p-6">
              <Sprout className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Permaculture Design
              </h3>
              <p className="text-muted-foreground">
                  Designing self-sustaining food systems and living landscapes that align with nature’s rhythms, fostering vitality, balance, and lasting productivity.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <TreeDeciduous className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                  Holistic Food Forest Management
              </h3>
              <p className="text-muted-foreground">
                  Cultivating multi-layered edible ecosystems that nourish people and land, enhancing soil vitality and long-term ecological balance.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Droplets className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Water Management
              </h3>
              <p className="text-muted-foreground">
                Implementing rainwater harvesting, swales, and regenerative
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


          {/* CTA */}
          <div className="text-center bg-gradient-nature rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Grow with Us
            </h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Learn regenarative farming practices and help us create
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
