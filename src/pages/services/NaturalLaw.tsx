import { Link } from "react-router-dom";
import { ArrowLeft, Leaf, Sun, Wind, Waves } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JoinForm from "@/components/JoinForm";
import { Button } from "@/components/ui/button";
import naturalLaw1 from "@/assets/gallery/natural-law-1.jpg";
import naturalLaw2 from "@/assets/gallery/natural-law-2.jpg";

const NaturalLaw = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        {/* Hero Section */}
        <div className="relative h-[50vh] min-h-[400px]">
          <img
            src={naturalLaw1}
            alt="Natural Law Appreciation"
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
                Natural Law Appreciation
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            We teach and practice the wisdom of natural laws that govern sustainable 
            living and harmony. By understanding nature's principles, we learn to live 
            in balance with ourselves, our communities, and the earth.
          </p>

          {/* What We Offer */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-muted/50 rounded-2xl p-6">
              <Leaf className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Nature Immersion Programs
              </h3>
              <p className="text-muted-foreground">
                Experiential learning in natural settings where participants 
                connect deeply with the rhythms and wisdom of nature.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Sun className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Traditional Wisdom Teachings
              </h3>
              <p className="text-muted-foreground">
                Learning from indigenous knowledge systems that have sustained 
                communities in harmony with nature for generations.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Wind className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Mindfulness & Meditation
              </h3>
              <p className="text-muted-foreground">
                Practices that cultivate awareness and presence, helping 
                participants align with natural cycles and inner peace.
              </p>
            </div>
            <div className="bg-muted/50 rounded-2xl p-6">
              <Waves className="text-primary w-10 h-10 mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Sustainable Living Workshops
              </h3>
              <p className="text-muted-foreground">
                Practical skills for living in harmony with the environment, 
                reducing impact while enhancing quality of life.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="mb-16">
            <img
              src={naturalLaw2}
              alt="Nature meditation and connection"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-nature rounded-2xl p-10">
            <h2 className="text-3xl font-bold text-white mb-4">
              Reconnect with Nature's Wisdom
            </h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Join us in learning to live in harmony with natural law 
              and discover a more balanced, sustainable way of being.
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

export default NaturalLaw;
