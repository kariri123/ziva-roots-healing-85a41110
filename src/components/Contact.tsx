import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import JoinForm from "./JoinForm";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                Static Data                                 */
/* -------------------------------------------------------------------------- */

const CONTACT_METHODS = [
    {
        id: "email",
        icon: Mail,
        title: "Email Us",
        content: "enquiries@zivakwawakabva.co.zw",
        href: "mailto:enquiries@zivakwawakabva.co.zw",
        description: "Reach out for inquiries about our programs",
    },
    {
        id: "phone",
        icon: Phone,
        title: "Call Us",
        content: "+263 712 354 515",
        href: "tel:+263712354515",
        description: "Speak directly with our team",
    },
    {
        id: "location",
        icon: MapPin,
        title: "Visit Us",
        content: "Zimbabwe",
        href: null,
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
            className="relative overflow-hidden bg-gradient-to-br from-[hsl(25,35%,28%)] via-[hsl(20,30%,22%)] to-[hsl(15,40%,32%)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
            aria-labelledby="contact-heading"
        >
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 rounded-full bg-white/[0.03] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-white/[0.03] blur-3xl" />

            <div className="relative mx-auto max-w-4xl text-center">
                {/* Header */}
                <header className="mb-14 sm:mb-18">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/70 backdrop-blur-sm">
                        Get in Touch
                    </div>
                    <h2
                        id="contact-heading"
                        className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                        Connect With Us
                    </h2>
                    <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                        Ready to begin your journey of discovery and healing? We're here to
                        walk alongside you.
                    </p>
                </header>

                {/* Contact Methods */}
                <div className="mb-14 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                    {CONTACT_METHODS.map((method) => {
                        const Icon = method.icon;
                        const Wrapper = method.href ? "a" : "div";
                        const wrapperProps = method.href
                            ? {
                                  href: method.href,
                                  className:
                                      "block h-full rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 text-left transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1 hover:shadow-earth group no-underline",
                              }
                            : {
                                  className:
                                      "block h-full rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6 text-left",
                              };

                        return (
                            <Wrapper key={method.id} {...wrapperProps}>
                                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/10">
                                    <Icon size={20} strokeWidth={1.5} />
                                </div>
                                <h3 className="mb-1 text-lg font-semibold text-white">
                                    {method.title}
                                </h3>
                                <p className="mb-2 font-medium text-white/90">
                                    {method.content}
                                </p>
                                <p className="text-sm text-white/60">
                                    {method.description}
                                </p>
                                {method.href && (
                                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-white/50 transition-colors group-hover:text-white/80">
                                        <span>Reach out</span>
                                        <ArrowUpRight
                                            size={14}
                                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    </div>
                                )}
                            </Wrapper>
                        );
                    })}
                </div>

                {/* Call to Action */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                    <h3 className="mb-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                        Start Your Journey Today
                    </h3>
                    <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                        Whether you're seeking to understand your roots, heal from trauma,
                        or learn regenarative practices, we invite you to connect with our
                        community.
                    </p>

                    <JoinForm
                        trigger={
                            <button
                                type="button"
                                className="inline-flex items-center justify-center rounded-lg border-2 border-white/40 bg-white/10 px-8 py-3.5 text-base font-medium text-white transition-all duration-300 hover:bg-white hover:text-[hsl(25,35%,28%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 sm:text-lg"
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
