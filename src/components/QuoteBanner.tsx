import bg from "@/assets/gallery/holistic.jpg";

/**
 * Full-bleed parallax-style quote banner inspired by Kufunda's Arundhati Roy quote.
 */
const QuoteBanner = () => {
  return (
    <section
      aria-label="Inspiration"
      className="relative isolate flex min-h-[60vh] items-center justify-center overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
    >
      <img
        src={bg}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[hsl(25,45%,15%)]/85 via-[hsl(20,35%,20%)]/75 to-[hsl(120,25%,18%)]/70" />

      <div className="relative mx-auto max-w-4xl text-center text-white">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
          <span className="font-serif text-3xl leading-none">"</span>
        </div>
        <blockquote className="text-2xl font-light leading-relaxed tracking-wide sm:text-3xl md:text-4xl lg:text-5xl">
          Another world is not only possible, she is on her way.
          <span className="block mt-2 italic opacity-90">
            On a quiet day, if I listen very carefully, I can hear her breathing.
          </span>
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-white/40" />
          <cite className="text-sm font-medium uppercase tracking-[0.3em] not-italic text-white/80">
            Arundhati Roy
          </cite>
          <span className="h-px w-12 bg-white/40" />
        </div>
      </div>
    </section>
  );
};

export default QuoteBanner;