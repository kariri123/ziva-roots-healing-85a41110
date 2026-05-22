import { Link } from "react-router-dom";
import roots from "@/assets/roots.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, TreePine, Heart, Leaf, Sun } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                Static Data                                 */
/* -------------------------------------------------------------------------- */

const SERVICES = [
    {
        id: "roots-origin",
        title: "Roots & Origin Identification",
        description:
            "Helping individuals and communities discover and reconnect with their ancestral heritage and cultural identity.",
        icon: TreePine,
        link: "/services/roots-origin",
    },
    {
        id: "community-healing",
        title: "Community Trauma Healing",
        description:
            "Facilitating healing processes that address historical and contemporary trauma within communities.",
        icon: Heart,
        link: "/services/community-healing",
    },
    {
        id: "natural-law",
        title: "Natural Law Appreciation",
        description:
            "Teaching and practicing the wisdom of natural laws that govern regenerative living and harmony.",
        icon: Leaf,
        link: "/services/natural-law",
    },
    {
        id: "agroecology",
        title: "Landscape, Holistic Management",
        description:
            "Transforming landscapes through regenerative agricultural practices that honor traditional knowledge.",
        icon: Sun,
        link: "/services/agroecology",
    },
] as const;

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

const About = () => {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-gradient-to-b from-[hsl(25,30%,18%)] via-[hsl(20,25%,12%)] to-[hsl(25,30%,18%)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
            aria-labelledby="about-heading"
        >
            {/* Subtle African-inspired pattern overlay */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative mx-auto max-w-7xl">
                {/* Header */}
                <header className="mx-auto mb-14 max-w-3xl text-center sm:mb-18">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/70 backdrop-blur-sm">
                        Our Work
                    </div>
                    <h2
                        id="about-heading"
                        className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                        Our Sacred Work
                    </h2>
                    <p className="text-base leading-relaxed text-white/75 sm:text-lg">
                        Ziva Kwawakabva is dedicated to helping people rediscover their roots
                        while fostering healing, sustainability, and connection to the
                        natural world.
                    </p>
                </header>

                {/* Main Content */}
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
                    {/* Image */}
                    <figure className="order-1 lg:order-none">
                        <div className="group relative overflow-hidden rounded-2xl">
                            <img
                                src={roots}
                                alt="Hands nurturing seedlings representing growth and healing"
                                loading="lazy"
                                className="w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105 h-64 sm:h-72 md:h-80 lg:h-[420px] xl:h-[480px]"
                            />
                            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                        </div>
                    </figure>

                    {/* Text */}
                    <div className="flex flex-col justify-center text-white">
                        <h3 className="mb-5 text-2xl font-bold tracking-tight sm:text-3xl">
                            Going Back to Roots Organically
                        </h3>
                        <p className="mb-5 text-base leading-relaxed text-white/80 sm:text-lg">
                            In a world that often disconnects us from our heritage, we believe
                            that true healing begins with understanding where we come from.
                            Our approach combines traditional wisdom with modern understanding
                            to create pathways for authentic reconnection.
                        </p>
                        <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                            Through community-centered practices, we foster environments where
                            people can explore their identity, heal from trauma, and build
                            regenarative relationships with the land and each other.
                        </p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {SERVICES.map((service) => {
                        const Icon = service.icon;
                        return (
                            <Link
                                to={service.link}
                                key={service.id}
                                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-2xl"
                            >
                                <Card className="group h-full cursor-pointer rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:-translate-y-1 hover:border-white/20 hover:shadow-earth">
                                    <CardContent className="flex h-full flex-col p-6">
                                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/10 transition-all duration-300 group-hover:bg-white/15 group-hover:scale-110">
                                            <Icon size={22} strokeWidth={1.5} />
                                        </div>

                                        <h4 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                                            {service.title}
                                        </h4>

                                        <p className="mb-5 flex-1 text-sm leading-relaxed text-white/65 sm:text-base">
                                            {service.description}
                                        </p>

                                        <div className="flex items-center gap-2 text-sm text-white/50 transition-colors group-hover:text-white/80">
                                            <span className="font-medium">Learn more</span>
                                            <ArrowRight
                                                size={14}
                                                className="transition-transform group-hover:translate-x-1"
                                                aria-hidden
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default About;
