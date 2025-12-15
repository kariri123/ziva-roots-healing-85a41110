import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import JoinForm from "./JoinForm";

/* -------------------------------------------------------------------------- */
/*                                Static Data                                 */
/* -------------------------------------------------------------------------- */

const CONTACT_METHODS = [
    {
        id: "email",
        icon: "📧",
        title: "Email Us",
        content: "enquiries@zivakwawakabva.co.zw",
        description: "Reach out for inquiries about our programs",
    },
    {
        id: "social",
        icon: "📱",
        title: "Follow Us",
        content: "Facebook: Ziva Kwawakabva Trust",
        description: "Stay updated with our latest activities",
    },
    {
        id: "location",
        icon: "🌍",
        title: "Visit Us",
        content: "Zimbabwe",
        description: "Connect with our local community",
    },
] as const;

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

const Contact = () => {
    return (
        <section
            id="contact"
            className="bg-gradient-earth px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            aria-labelledby="contact-heading"
        >
            <div className="mx-auto max-w-4xl text-center">
                {/* Header */}
                <header className="mb-12 sm:mb-16">
                    <h2
                        id="contact-heading"
                        className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
                    >
                        Connect With Us
                    </h2>
                    <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                        Ready to begin your journey of discovery and healing? We’re here to
                        walk alongside you.
                    </p>
                </header>

                {/* Contact Methods */}
                <div className="mb-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                    {CONTACT_METHODS.map((method) => (
                        <Card
                            key={method.id}
                            className="h-full rounded-2xl border-white/20 bg-white/10 backdrop-blur transition-all duration-300 hover:bg-white/20"
                        >
                            <CardHeader className="flex flex-col items-center">
                                <div className="mb-2 text-4xl" aria-hidden>
                                    {method.icon}
                                </div>
                                <CardTitle className="text-white">
                                    {method.title}
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="text-center">
                                <p className="mb-2 font-semibold text-white">
                                    {method.content}
                                </p>
                                <p className="text-sm text-white/80">
                                    {method.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur sm:p-8">
                    <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
                        Start Your Journey Today
                    </h3>
                    <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                        Whether you're seeking to understand your roots, heal from trauma,
                        or learn sustainable practices, we invite you to connect with our
                        community.
                    </p>

                    <JoinForm
                        trigger={
                            <button
                                type="button"
                                className="
                  inline-flex items-center justify-center rounded-md
                  border-2 border-white px-8 py-3 text-base font-medium text-white
                  transition-all duration-300
                  hover:bg-white hover:text-primary
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70
                  sm:text-lg
                "
                            >
                                Get Started
                            </button>
                        }
                    />
                </div>
            </div>
        </section>
    );
};

export default Contact;
