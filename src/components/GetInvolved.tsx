import { Heart, Users, HandHeart, Package, ArrowRight, MessageCircle, Mail } from "lucide-react";
import bg from "@/assets/gallery/community2.jpg";
import JoinForm from "./JoinForm";
import { Button } from "@/components/ui/button";

const WHATSAPP = "https://wa.me/263773658709";
const EMAIL = "enquiries@zivakwawakabva.co.zw";

type PathAction =
  | { kind: "email"; subject: string; body: string }
  | { kind: "whatsapp"; text: string }
  | { kind: "join" };

const PATHS: {
  n: string;
  title: string;
  desc: string;
  icon: typeof Heart;
  cta: string;
  ctaIcon: typeof Mail;
  action: PathAction;
}[] = [
  {
    n: "01",
    title: "Give a Donation",
    desc: "Support the work of healing land, people, and ancestral memory.",
    icon: Heart,
    cta: "Donate via email",
    ctaIcon: Mail,
    action: {
      kind: "email",
      subject: "I would like to donate to Ziva Kwawakabva",
      body: "Hello,\n\nI would like to make a donation. Please share donation details.\n\nName:\nAmount (optional):\nMessage:\n\nThank you.",
    },
  },
  {
    n: "02",
    title: "Become a Volunteer",
    desc: "Walk with us — share your hands, your craft, your time on the ground.",
    icon: HandHeart,
    cta: "Reach out on WhatsApp",
    ctaIcon: MessageCircle,
    action: {
      kind: "whatsapp",
      text: "Hello Ziva Kwawakabva, I would like to volunteer with your community.",
    },
  },
  {
    n: "03",
    title: "Join Our Community",
    desc: "Step into the circle. Learn, unlearn, and grow alongside us.",
    icon: Users,
    cta: "Open join form",
    ctaIcon: ArrowRight,
    action: { kind: "join" },
  },
  {
    n: "04",
    title: "Send Supplies",
    desc: "Seeds, tools, and books — practical gifts that grow into futures.",
    icon: Package,
    cta: "Coordinate by email",
    ctaIcon: Mail,
    action: {
      kind: "email",
      subject: "I would like to send supplies",
      body: "Hello,\n\nI would like to send supplies (seeds / tools / books / other). Please share shipping details.\n\nName:\nLocation:\nItems:\n\nThank you.",
    },
  },
];

const actionHref = (a: PathAction): string | null => {
  if (a.kind === "email") {
    return `mailto:${EMAIL}?subject=${encodeURIComponent(a.subject)}&body=${encodeURIComponent(a.body)}`;
  }
  if (a.kind === "whatsapp") {
    return `${WHATSAPP}?text=${encodeURIComponent(a.text)}`;
  }
  return null;
};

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
      <div className="absolute inset-0 -z-10 bg-[hsl(25,40%,10%)]/92" />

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
          {PATHS.map(({ n, title, desc, icon: Icon, cta, ctaIcon: CtaIcon, action }) => {
            const href = actionHref(action);
            const ctaInner = (
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-[hsl(15,55%,45%)]">
                <CtaIcon size={14} />
                {cta}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            );

            return (
              <div
                key={n}
                className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-earth"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <span className="font-serif text-3xl font-bold text-primary/20 transition-colors group-hover:text-primary/40">
                    {n}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground sm:text-xl">{title}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                {action.kind === "join" ? (
                  <JoinForm trigger={<button type="button">{ctaInner}</button>} />
                ) : (
                  <a
                    href={href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex"
                  >
                    {ctaInner}
                  </a>
                )}
              </div>
            );
          })}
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