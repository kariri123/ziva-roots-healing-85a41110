import community2 from "@/assets/community-healing.jpg";
import { Card, CardContent } from "@/components/ui/card";
import JoinForm from "./JoinForm";

/* -------------------------------------------------------------------------- */
/*                                Static Data                                 */
/* -------------------------------------------------------------------------- */

const TESTIMONIALS = [
    {
        id: "tendai",
        quote:
            "Through Ziva Kwawakabva, I discovered not just my ancestry, but my purpose in healing our community.",
        author: "Tendai",
        role: "Farmer",
    },
    {
        id: "grace",
        quote:
            "The agroecology training transformed how we farm and how we see our relationship with the land.",
        author: "Grace N.",
        role: "Farmer & Educator",
    },
    {
        id: "joseph",
        quote:
            "The trauma healing circles have brought peace to wounds I didn't know needed healing.",
        author: "Joseph K.",
        role: "Youth Coordinator",
    },
] as const;

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

const Community = () => {
    return (
        <section
            id="community"
            className="bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            aria-labelledby="community-heading"
        >
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
                    <h2
                        id="community-heading"
                        className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl"
                    >
                        Community Voices
                    </h2>
                    <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Hear from those whose lives have been transformed through our work
                        together.
                    </p>
                </header>

                {/* Main Content */}
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
                    {/* Text */}
                    <div className="order-2 flex flex-col justify-center lg:order-1">
                        <h3 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
                            Healing in Unity
                        </h3>

                        <p className="mb-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Our community healing circles bring people together to share
                            stories, process trauma, and build stronger bonds. These gatherings
                            honor traditional practices while addressing contemporary
                            challenges.
                        </p>

                        <p className="mb-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                            Through shared experiences and mutual support, we create spaces
                            where healing becomes a collective journey rather than an
                            individual struggle.
                        </p>

                        <div className="max-w-md">
                            <JoinForm />
                        </div>
                    </div>

                    {/* Image */}
                    <figure className="order-1 lg:order-2">
                        <img
                            src={community2}
                            alt="Community gathering under an acacia tree for healing ceremony"
                            loading="lazy"
                            className="
                w-full rounded-2xl object-cover shadow-soft
                h-64 sm:h-72 md:h-80 lg:h-[420px] xl:h-[480px]
              "
                        />
                    </figure>
                </div>

                {/* Testimonials */}
                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {TESTIMONIALS.map((testimonial) => (
                        <Card
                            key={testimonial.id}
                            className="h-full rounded-2xl border-none bg-gradient-warm shadow-soft"
                        >
                            <CardContent className="flex h-full flex-col p-6">
                                <blockquote className="mb-4 flex-1 text-base italic leading-relaxed text-white sm:text-lg">
                                    “{testimonial.quote}”
                                </blockquote>

                                <div className="text-white/90">
                                    <div className="font-semibold">
                                        {testimonial.author}
                                    </div>
                                    <div className="text-sm opacity-80">
                                        {testimonial.role}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Community;
