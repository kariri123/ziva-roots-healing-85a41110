import { Mail, Phone, MapPin, Heart } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[hsl(25,30%,12%)] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Top Section */}
                <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <h3 className="mb-4 text-2xl font-bold tracking-tight">
                            Ziva Kwawakabva
                        </h3>
                        <p className="max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
                            Know where you come from. Helping communities reconnect with their
                            roots through healing, nature, and traditional wisdom.
                        </p>
                    </div>

                    {/* Focus */}
                    <nav aria-label="Footer navigation">
                        <h4 className="mb-4 text-lg font-semibold">
                            Our Focus
                        </h4>
                        <ul className="space-y-2.5 text-sm text-white/70 sm:text-base">
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                                Roots & Origin Identification
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                                Community Trauma Healing
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                                Natural Law Appreciation
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                                Agroecology & Landscaping
                            </li>
                        </ul>
                    </nav>

                    {/* Contact */}
                    <address className="not-italic">
                        <h4 className="mb-4 text-lg font-semibold">
                            Connect
                        </h4>
                        <ul className="space-y-3 text-sm text-white/70 sm:text-base">
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="shrink-0 text-white/50" />
                                <a
                                    href="mailto:info@zivakwawakabva.co.zw"
                                    className="transition-colors hover:text-white"
                                >
                                    info@zivakwawakabva.co.zw
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="shrink-0 text-white/50" />
                                <a
                                    href="tel:+263773658709"
                                    className="transition-colors hover:text-white"
                                >
                                    +263 773 658 709
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin size={16} className="shrink-0 text-white/50" />
                                <span>Zimbabwe</span>
                            </li>
                        </ul>
                    </address>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:text-sm">
                    <p className="flex items-center justify-center gap-1.5">
                        &copy; 2025 Karizma Innovations. All rights reserved. Built with
                        <Heart size={12} className="text-white/40" />
                        for our community.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
