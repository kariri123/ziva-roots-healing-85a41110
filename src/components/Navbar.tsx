import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import JoinForm from "./JoinForm";
import { Button } from "@/components/ui/button";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isHomePage = location.pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: isHomePage ? "#home" : "/", isAnchor: isHomePage },
        { name: "About", href: isHomePage ? "#about" : "/#about", isAnchor: isHomePage },
        { name: "Gallery", href: "/gallery", isAnchor: false },
        { name: "Community", href: isHomePage ? "#community" : "/#community", isAnchor: isHomePage },
        { name: "Contact", href: isHomePage ? "#contact" : "/#contact", isAnchor: isHomePage },
    ];

    const isTransparent = isHomePage && !scrolled;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isTransparent
                    ? "bg-transparent border-b border-transparent"
                    : "bg-white/95 backdrop-blur-md border-b border-border/50 shadow-soft"
            }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="group flex items-center gap-3">
                        <img
                            src={logo}
                            alt="Ziva Kwawakabva"
                            className={`h-12 w-auto transition-all duration-300 ${
                                isTransparent
                                    ? "brightness-0 invert opacity-95 [filter:brightness(0)_invert(1)_drop-shadow(0_2px_6px_rgba(0,0,0,0.45))]"
                                    : ""
                            } group-hover:scale-[1.03]`}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) =>
                            link.isAnchor ? (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`font-medium transition-colors ${
                                        isTransparent
                                            ? "text-white/90 hover:text-white"
                                            : "text-foreground/80 hover:text-primary"
                                    }`}
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`font-medium transition-colors ${
                                        isTransparent
                                            ? "text-white/90 hover:text-white"
                                            : "text-foreground/80 hover:text-primary"
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            )
                        )}

                        <JoinForm
                            trigger={
                                <Button
                                    variant={isTransparent ? "outline" : "earth"}
                                    size="sm"
                                    className={
                                        isTransparent
                                            ? "border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-primary"
                                            : ""
                                    }
                                >
                                    Join Us
                                </Button>
                            }
                        />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle navigation menu"
                        className={`md:hidden p-2 focus:outline-none focus:ring-2 focus:ring-white/70 rounded transition-colors ${
                            isTransparent ? "text-white" : "text-foreground"
                        }`}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden mt-2 border-t border-border/50 py-4 bg-white/95 backdrop-blur-md rounded-b-xl">
                        <div className="flex flex-col gap-3">
                            {navLinks.map((link) =>
                                link.isAnchor ? (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="px-2 py-2 text-foreground/80 font-medium transition-colors hover:text-primary rounded"
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="px-2 py-2 text-foreground/80 font-medium transition-colors hover:text-primary rounded"
                                    >
                                        {link.name}
                                    </Link>
                                )
                            )}

                            <JoinForm
                                trigger={
                                    <Button variant="earth" className="mt-2 w-full">
                                        Join Us
                                    </Button>
                                }
                            />
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
