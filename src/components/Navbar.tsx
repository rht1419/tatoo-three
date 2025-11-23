import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { STUDIO_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const prevScrollY = useRef(0);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Update scrolled state for background changes
      setIsScrolled(currentScrollY > 20);
      
      // Handle navbar visibility based on scroll direction
      if (currentScrollY > prevScrollY.current && currentScrollY > 100) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else if (currentScrollY < prevScrollY.current) {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      
      prevScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/portfolio", label: "Portfolio" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || !isHome ? "bg-gradient-to-r from-orange-900/90 via-red-900/90 to-pink-900/90 backdrop-blur-md border-b border-orange-500/30" : "bg-gradient-to-r from-orange-900/70 via-red-900/70 to-pink-900/70",
        !isVisible && "transform -translate-y-full"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="text-2xl md:text-3xl font-semibold text-orange-200">
            {STUDIO_CONFIG.name}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "font-cormorant text-lg transition-colors hover:text-orange-300",
                  location.pathname === link.href ? "text-orange-300 font-medium" : "text-orange-100"
                )}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Book Now Button */}
            <Link 
              to="/contact"
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-black font-cormorant font-bold text-xl italic rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-orange-500/30"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-orange-200 hover:text-orange-300 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-orange-500/30">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "font-cormorant text-xl transition-colors hover:text-orange-300",
                    location.pathname === link.href ? "text-orange-300 font-medium" : "text-orange-100"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Buttons */}
              <div className="flex flex-col space-y-3 pt-4 border-t border-orange-500/20">
                <Link 
                  to="/contact"
                  className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-black font-cormorant font-bold text-xl italic rounded-lg transition-all duration-300 text-center"
                  onClick={() => setIsOpen(false)}
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};