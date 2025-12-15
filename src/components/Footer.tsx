const Footer = () => {
    return (
        <footer className="bg-earth-primary px-4 py-12 text-white sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Top Section */}
                <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <h3 className="mb-4 text-2xl font-bold">
                            Ziva Kwawakabva
                        </h3>
                        <p className="max-w-sm text-sm leading-relaxed text-white/80 sm:text-base">
                            Know where you come from. Helping communities reconnect with their
                            roots through healing, nature, and traditional wisdom.
                        </p>
                    </div>

                    {/* Focus */}
                    <nav aria-label="Footer navigation">
                        <h4 className="mb-4 text-lg font-semibold">
                            Our Focus
                        </h4>
                        <ul className="space-y-2 text-sm text-white/80 sm:text-base">
                            <li>Roots &amp; Origin Identification</li>
                            <li>Community Trauma Healing</li>
                            <li>Natural Law Appreciation</li>
                            <li>Agroecology &amp; Landscaping</li>
                        </ul>
                    </nav>

                    {/* Contact */}
                    <address className="not-italic">
                        <h4 className="mb-4 text-lg font-semibold">
                            Connect
                        </h4>
                        <ul className="space-y-2 text-sm text-white/80 sm:text-base">
                            <li>
                                📧{" "}
                                <a
                                    href="mailto:info@zivakwawakabva.co.zw"
                                    className="transition-colors hover:text-white"
                                >
                                    info@zivakwawakabva.co.zw
                                </a>
                            </li>
                            <li>
                                📱{" "}
                                <a
                                    href="tel:+263773658709"
                                    className="transition-colors hover:text-white"
                                >
                                    +263 773 658 709
                                </a>
                            </li>
                            <li>
                                📘{" "}
                                <span className="hover:text-white transition-colors">
                  Facebook: Ziva Kwawakabva Trust
                </span>
                            </li>
                            <li>🌍 Zimbabwe</li>
                        </ul>
                    </address>
                </div>

                {/* Bottom Bar */}
                <div className="mt-10 border-t border-white/20 pt-6 text-center text-xs text-white/60 sm:text-sm">
                    <p>
                        &copy; 2025 Karizma Innovations. All rights reserved. Built with love
                        for our community.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
