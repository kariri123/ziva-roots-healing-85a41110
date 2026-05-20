import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import s1 from "@/assets/gallery/healing-1.jpg";
import s2 from "@/assets/gallery/seedfare seeds.jpg";
import s3 from "@/assets/gallery/team launch.jpg";

const STORIES = [
  {
    img: s1,
    date: "Mar 2026",
    tag: "Healing",
    title: "What if dancing on the soil could heal a community?",
    excerpt:
      "How traditional movement, drumming, and shared breath are helping villages process generations of unspoken grief.",
    href: "/gallery#healing",
  },
  {
    img: s2,
    date: "Feb 2026",
    tag: "Seedfare",
    title: "Indigenous seeds: the quiet revolution underfoot",
    excerpt:
      "Reviving heirloom varieties that our grandmothers protected — and what they teach us about resilience.",
    href: "/gallery#seedfare",
  },
  {
    img: s3,
    date: "Jan 2026",
    tag: "Community",
    title: "Appreciation as a portal to belonging",
    excerpt:
      "Stories from our most recent gathering, where strangers became kin around a single shared question.",
    href: "/gallery#community",
  },
];

const Stories = () => {
  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="bg-background px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
              Stories from the Land
            </div>
            <h2
              id="stories-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Updates from Our Village
            </h2>
          </div>
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80"
          >
            See the gallery
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          {STORIES.map((s) => (
            <Link
              to={s.href}
              key={s.title}
              className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-earth focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
                  {s.tag}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar size={12} />
                  <span>{s.date}</span>
                </div>
                <h3 className="mb-3 text-lg font-bold leading-snug text-foreground sm:text-xl">
                  {s.title}
                </h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Read the story
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stories;