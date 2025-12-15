import { Link } from "react-router-dom";
import roots from "@/assets/roots.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                Static Data                                 */
/* -------------------------------------------------------------------------- */

const SERVICES = [
    {
        id: "roots-origin",
        title: "Roots & Origin Identification",
        description:
            "Helping individuals and communities discover and reconnect with their ancestral heritage and cultural identity.",
        icon: "🌳",
        link: "/services/roots-origin",
    },
    {
        id: "community-healing",
        title: "Community Trauma Healing",
        description:
            "Facilitating healing processes that address historical and contemporary trauma within communities.",
        icon: "🤝",
        link: "/services/community-healing",
    },
    {
        id: "natural-law",
        title: "Natural Law Appreciation",
        description:
            "Teaching and practicing the wisdom of natural laws that govern sustainable living and harmony.",
        icon: "🍃",
        link: "/services/natural-law",
    },
    {
        id: "agroecology",
        title: "Landscape, Holistic Management",
        description:
            "Transforming landscapes through sustainable agricultural practices that honor traditional knowledge.",
        icon: "🌱",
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
            className="bg-gradient-nature px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            aria-labelledby="about-heading"
        >
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
                    <h2
                        id="about-heading"
                        className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
                    >
                        Our Sacred Work
                    </h2>
                    <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                        Ziva Kwawakabva is dedicated to helping people rediscover their roots
                        while fostering healing, sustainability, and connection to the
                        natural world.
                    </p>
                </header>

                {/* Main Content */}
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
                    {/* Image */}
                    <figure className="order-1 lg:order-none">
                        <img
                            src={roots}
                            alt="Hands nurturing seedlings representing growth and healing"
                            loading="lazy"
                            className="
                w-full rounded-2xl object-cover shadow-earth
                h-64 sm:h-72 md:h-80 lg:h-[420px] xl:h-[480px]
              "
                        />
                    </figure>

                    {/* Text */}
                    <div className="flex flex-col justify-center text-white">
                        <h3 className="mb-4 text-2xl font-bold sm:text-3xl">
                            Going Back to Roots Organically
                        </h3>
                        <p className="mb-4 text-base leading-relaxed text-white/90 sm:text-lg">
                            In a world that often disconnects us from our heritage, we believe
                            that true healing begins with understanding where we come from.
                            Our approach combines traditional wisdom with modern understanding
                            to create pathways for authentic reconnection.
                        </p>
                        <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                            Through community-centered practices, we foster environments where
                            people can explore their identity, heal from trauma, and build
                            sustainable relationships with the land and each other.
                        </p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {SERVICES.map((service) => (
                        <Link
                            to={service.link}
                            key={service.id}
                            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-2xl"
                        >
                            <Card className="group h-full cursor-pointer rounded-2xl border-white/20 bg-white/10 backdrop-blur transition-all duration-300 hover:bg-white/20 hover:-translate-y-1">
                                <CardContent className="flex h-full flex-col p-6 text-center">
                                    <div className="mb-4 text-4xl" aria-hidden>
                                        {service.icon}
                                    </div>

                                    <h4 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                                        {service.title}
                                    </h4>

                                    <p className="mb-4 flex-1 text-sm leading-relaxed text-white/80 sm:text-base">
                                        {service.description}
                                    </p>

                                    <div className="flex items-center justify-center gap-2 text-sm text-white/70 transition-colors group-hover:text-white">
                                        <span>Learn more</span>
                                        <ArrowRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1"
                                            aria-hidden
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
