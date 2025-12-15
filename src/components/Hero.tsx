import sankofa from "@/assets/sankofa.jpg";
import { Button } from "@/components/ui/button";
import JoinForm from "./JoinForm";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-20"
            aria-labelledby="hero-heading"
        >
            {/* Background Image */}
            <img
                src={sankofa}
                alt=""
                aria-hidden={true}
                decoding="async"
                fetchPriority="high"   // ✅ fixed
                className="absolute inset-0 h-full w-full object-cover"
            />


            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/55 to-transparent" />

            {/* Decorative Glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-6 top-1/4 h-48 w-48 rounded-full bg-primary/20 blur-3xl sm:h-64 sm:w-64" />
                <div className="absolute bottom-1/4 right-6 h-64 w-64 rounded-full bg-accent/20 blur-3xl sm:h-96 sm:w-96" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-5xl px-4 text-center text-white sm:px-6">
                <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
          <span className="text-xs font-medium uppercase tracking-wider sm:text-sm">
            Reconnect • Heal • Grow
          </span>
                </div>

                <h1
                    id="hero-heading"
                    className="
            mb-4 font-bold tracking-tight
            text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
          "
                >
                    Ziva Kwawakabva
                </h1>

                <p className="mb-4 text-lg italic opacity-95 sm:text-xl md:text-2xl">
                    Know Where You Come From
                </p>

                <p className="mx-auto mb-10 max-w-3xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
                    Shifting from human centered to Mother Earth/ Nature centered consciousness

                </p>

                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <a href="#about">
                        <Button
                            variant="earth"
                            size="lg"
                            className="px-8 py-6 text-base shadow-earth sm:text-lg"
                        >
                            Our Mission
                        </Button>
                    </a>

                    <JoinForm
                        trigger={
                            <Button
                                variant="outline"
                                size="lg"
                                className="
                  border-white/50 bg-white/10 px-8 py-6 text-base text-white
                  backdrop-blur-sm transition-all duration-300
                  hover:bg-white hover:text-primary
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70
                  sm:text-lg
                "
                            >
                                Get Involved
                            </Button>
                        }
                    />
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce"
                aria-hidden
            >
                <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white">
                    <div className="mt-2 h-3 w-1 rounded-full bg-white" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
