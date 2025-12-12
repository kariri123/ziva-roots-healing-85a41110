import { Link } from "react-router-dom";
import { ArrowLeft, TreeDeciduous, Users, BookOpen, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import { Button } from "@/components/ui/button";
import roots1 from "@/assets/gallery/roots-1.jpg";
import roots2 from "@/assets/gallery/roots-2.jpg";

const RootsOrigin = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative h-[50vh] min-h-[400px]">
          <img
            src={roots1}
            alt="Roots and Origin Identification"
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
                Roots & Origin Identification
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            At Ziva Kwawakabva, we help individuals and communities discover and reconnect 
            with their ancestral heritage and cultural identity. Understanding where we come 
            from is the first step toward knowing who we truly are.
          </p>

          {/* What We Offer */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-muted/50 rounded-2xl p-6">
              <TreeDeciduous className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Genealogical Research
              </h3>
              <p className="text-muted-foreground">
                We assist in tracing family lineages and documenting ancestral histories 
                through oral traditions and historical records.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Users className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Cultural Workshops
              </h3>
              <p className="text-muted-foreground">
                Interactive sessions that teach traditional practices, languages, 
                and customs that connect people to their roots.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <BookOpen className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Heritage Documentation
              </h3>
              <p className="text-muted-foreground">
                Preserving stories, traditions, and knowledge for future generations 
                through recorded interviews and written archives.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Heart className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Identity Counseling
              </h3>
              <p className="text-muted-foreground">
                Supportive guidance for those navigating questions of identity 
                and seeking meaningful connection to their heritage.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="mb-16">
            <img
              src={roots2}
              alt="Elders sharing ancestral stories"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-nature rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Begin Your Journey Home
            </h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Ready to discover your roots? Join our community and start 
              reconnecting with your heritage today.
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

export default RootsOrigin;
