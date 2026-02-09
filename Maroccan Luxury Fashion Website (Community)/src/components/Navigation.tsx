import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import logoImage from "figma:asset/3a932ab8366102ca0b98c7e13537e7a7639631be.png";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: "home", label: "Accueil" },
    { id: "catalogue", label: "Catalogue" },
    { id: "atelier", label: "Atelier" },
    { id: "about", label: "À propos" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b border-[#314528]/10 shadow-sm transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/60 backdrop-blur-md' 
        : 'bg-white/98 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center touch-manipulation"
            aria-label="Retour à l'accueil de KHAYAtelier"
          >
            <img 
              src={logoImage} 
              alt="KHAYAtelier - Artisanat marocain de luxe, jellabas et caftans sur mesure" 
              className="h-20 md:h-24 lg:h-28 w-auto"
            />
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`transition-colors duration-300 py-2 px-1 text-sm lg:text-base ${
                  currentPage === item.id
                    ? "text-[#314528]"
                    : "text-[#1C1C1C]/70 hover:text-[#314528]"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden min-w-[44px] min-h-[44px] touch-manipulation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" style={{ color: "#314528" }} />
            ) : (
              <Menu className="h-6 w-6" style={{ color: "#314528" }} />
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-3 px-4 rounded-lg transition-colors duration-300 touch-manipulation min-h-[44px] ${
                  currentPage === item.id
                    ? "text-[#314528] bg-[#F6F2EC]"
                    : "text-[#1C1C1C]/70 hover:text-[#314528] hover:bg-[#F6F2EC]/50"
                }`}
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}