import { Heart, Users, HandHeart, Package, ArrowRight } from "lucide-react";
import bg from "@/assets/gallery/community2.jpg";
import JoinForm from "./JoinForm";
import { Button } from "@/components/ui/button";

const PATHS = [
  {
    n: "01",
    title: "Give a Donation",
    desc: "Support the work of healing land, people, and ancestral memory.",
    icon: Heart,
    action: "donate" as const,
  },
  {
    n: "02",
    title: "Become a Volunteer",
    desc: "Walk with us — share your hands, your craft, your time on the ground.",
    icon: HandHeart,
    action: "volunteer" as const,
  },
  {
    n: "03",
    title: "Join Our Community",
    desc: "Step into the circle. Learn, unlearn, and grow alongside us.",
    icon: Users,
    action: "join" as const,
  },
  {
    n: "04",
    title: "Send Supplies",
    desc: "Seeds, tools, and books — practical gifts that grow into futures.",
    icon: Package,
    action: "supplies" as const,
  },
];

const GetInvolved = () => {
  return (
    <section
      id="get-involved"
      aria-labelledby="involved-heading"
      className="relative isolate overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <img
        src={bg}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[hsl(25,40%,12%)]/88" />

      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/80 backdrop-blur-sm">
            Get Involved
          </div>
          <h2
            id="involved-heading"
            className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Participate in Our Growth
          </h2>
          <p className="text-base leading-relaxed text-white/75 sm:text-lg">
            Four pathways to walk with us. Choose the one that calls you.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PATHS.map(({ n, title, desc, icon: Icon }) => (
            <div
              key={n}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.1] hover:shadow-earth"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <span className="font-serif text-3xl font-bold text-white/30 group-hover:text-white/50 transition-colors">
                  {n}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">{title}</h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-white/70">{desc}</p>
              <JoinForm
                trigger={
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white">
                    Reach out
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                }
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <JoinForm
            trigger={
              <Button
                variant="outline"
                size="lg"
                className="border-white/50 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
              >
                Walk With Us
              </Button>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;