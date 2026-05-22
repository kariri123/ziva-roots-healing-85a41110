import rural from "@/assets/gallery/team launch.jpg";
import roots from "@/assets/gallery/rootsc.jpg";
import seeds from "@/assets/gallery/seeds1.jpg";

/**
 * "The Dream" — origin storytelling section, inspired by Kufunda.
 * Tells the founding story with imagery and quiet reverence.
 */
const TheDream = () => {
  return (
    <section
      id="dream"
      className="relative bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      aria-labelledby="dream-heading"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
            The Dream
          </div>
          <h2
            id="dream-heading"
            className="mb-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            A Remembering of Who We Are
          </h2>
          <p className="text-base italic leading-relaxed text-muted-foreground sm:text-lg">
            "Ziva Kwawakabva" — Know Where You Come From.
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Mosaic */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 sm:gap-4 h-[420px] sm:h-[520px]">
              <img
                src={rural}
                alt="Rural Zimbabwean landscape"
                loading="lazy"
                className="col-span-4 row-span-4 h-full w-full rounded-2xl object-cover shadow-soft"
              />
              <img
                src={roots}
                alt="Hands holding ancestral roots"
                loading="lazy"
                className="col-span-2 row-span-3 h-full w-full rounded-2xl object-cover shadow-soft"
              />
              <img
                src={seeds}
                alt="Indigenous seeds"
                loading="lazy"
                className="col-span-2 row-span-3 h-full w-full rounded-2xl object-cover shadow-soft"
              />
              <div className="col-span-4 row-span-2 rounded-2xl bg-gradient-earth p-6 text-white shadow-earth flex flex-col justify-center">
                <div className="text-3xl font-bold sm:text-4xl">9+ Years</div>
                <div className="text-sm uppercase tracking-widest opacity-80">Of patient remembering</div>
              </div>
            </div>
          </div>

          {/* Story */}
          <div className="order-1 lg:order-2 lg:col-span-6 flex flex-col justify-center">
            <p className="mb-5 text-base leading-relaxed text-foreground/85 sm:text-lg">
              Ziva Kwawakabva began as a dream — one that called for{" "}
              <span className="font-semibold text-primary">remembering</span>. A remembering of the
              quiet brilliance, resilience, and deep-rooted wisdom of African people, especially
              those held by the soil of rural communities.
            </p>
            <p className="mb-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
              It was born from the knowing that communities thrive when they stand in the strength
              of their own knowledge, their own stories, their own ways of creating and sustaining
              life.
            </p>
            <p className="mb-8 text-base leading-relaxed text-foreground/75 sm:text-lg">
              We are uncovering what has always been present — wisdom, beauty, and the capacity
              to shape our own future. When we truly unearth what is already here, we open space
              for what is yet to emerge.
            </p>

            <div className="grid grid-cols-3 gap-4 border-t border-border pt-6">
              <Stat value="40+" label="Communities" />
              <Stat value="1,200" label="Lives Touched" />
              <Stat value="15" label="Healing Circles" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div>
    <div className="text-2xl font-bold text-primary sm:text-3xl">{value}</div>
    <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground sm:text-sm">
      {label}
    </div>
  </div>
);

export default TheDream;