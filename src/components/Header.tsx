import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-royal/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gold flex items-center justify-center">
              <span className="text-navy font-heading font-bold text-lg md:text-xl">R</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gold font-heading font-bold text-lg md:text-xl leading-tight">
                RRP Enterprises
              </span>
              <span className="text-silver text-[10px] md:text-xs hidden sm:block">
                Fast • Reliable • Professional
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-silver hover:text-gold transition-colors duration-300 font-medium text-sm"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="nav"
              onClick={() => scrollToSection("#contact")}
              className="flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Get Service Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-silver hover:text-gold transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-royal/20 animate-fade-in">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-silver hover:text-gold hover:bg-royal/10 transition-all duration-300 font-medium text-left py-3 px-4 rounded-lg"
                >
                  {link.name}
                </button>
              ))}
              <Button
                variant="nav"
                onClick={() => scrollToSection("#contact")}
                className="mt-4 w-full flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Get Service Now
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
