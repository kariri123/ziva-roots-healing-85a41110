import { Link } from "react-router-dom";
import { ArrowLeft, Heart, Users, Shield, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import { Button } from "@/components/ui/button";
import healing1 from "@/assets/gallery/healing-1.jpg";
import healing2 from "@/assets/gallery/healing-2.jpg";

const CommunityHealing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative h-[50vh] min-h-[400px]">
          <img
            src={healing1}
            alt="Community Trauma Healing"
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
                Community Trauma Healing
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            Healing is a collective journey. We facilitate healing processes that address 
            historical and contemporary trauma within communities, creating safe spaces 
            for restoration and renewal.
          </p>

          {/* What We Offer */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-muted/50 rounded-2xl p-6">
              <Heart className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Healing Circles
              </h3>
              <p className="text-muted-foreground">
                Traditional community gatherings where members share experiences, 
                find support, and begin the journey of collective healing.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Users className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Group Therapy Sessions
              </h3>
              <p className="text-muted-foreground">
                Facilitated sessions combining modern therapeutic approaches 
                with traditional healing wisdom for comprehensive support.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Shield className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Intergenerational Healing
              </h3>
              <p className="text-muted-foreground">
                Programs that address trauma passed down through generations, 
                breaking cycles and fostering new patterns of wellbeing.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Sparkles className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Cultural Restoration
              </h3>
              <p className="text-muted-foreground">
                Reconnecting with cultural practices and ceremonies that 
                promote healing and strengthen community bonds.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="mb-16">
            <img
              src={healing2}
              alt="Therapeutic healing workshop"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-nature rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Start Your Healing Journey
            </h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              You don't have to walk this path alone. Join our supportive 
              community and find the healing you deserve.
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

export default CommunityHealing;
