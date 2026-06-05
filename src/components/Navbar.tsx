import { useState, useEffect } from "react";
import { Phone, Stethoscope, Menu, X } from "lucide-react";
import { Link } from "wouter";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 z-50">
          <div className="bg-primary text-white p-2 rounded-lg">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-primary" : "text-primary md:text-white"}`}>
            Shanti Clinic
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    isScrolled ? "text-foreground/80" : "text-white/90"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="tel:7554700385"
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              isScrolled
                ? "bg-primary text-white hover:bg-primary/90 shadow-md hover:shadow-lg"
                : "bg-white text-primary hover:bg-gray-50 shadow-lg"
            }`}
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden z-50 p-2 -mr-2 rounded-full ${isScrolled || mobileMenuOpen ? "text-primary" : "text-primary"}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 pt-24 px-6 pb-6 flex flex-col md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <ul className="flex flex-col gap-6 text-lg font-medium text-foreground">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="block w-full"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto pb-8">
              <a
                href="tel:7554700385"
                className="flex items-center justify-center gap-2 w-full bg-primary text-white px-6 py-4 rounded-xl font-bold text-lg shadow-md"
              >
                <Phone className="w-5 h-5" />
                Call 755 470 0385
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}