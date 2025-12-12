import heroImage from "@/assets/hero-roots.jpg";
import { Button } from "@/components/ui/button";
import JoinForm from "./JoinForm";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent"></div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <div className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
          <span className="text-sm font-medium tracking-wider uppercase">Reconnect • Heal • Grow</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight">
          Ziva Kwawakabva
        </h1>
        <p className="text-2xl md:text-3xl mb-6 font-light opacity-95 italic">
          Know Where You Come From
        </p>
        <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed opacity-90">
          We help communities reconnect with their roots through trauma healing, 
          agroecology, and the appreciation of natural law.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#about">
            <Button variant="earth" size="lg" className="text-lg px-8 py-6 shadow-earth">
              Our Mission
            </Button>
          </a>
          <JoinForm
            trigger={
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-white/50 text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-primary transition-all duration-300">
                Get Involved
              </Button>
            }
          />
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;