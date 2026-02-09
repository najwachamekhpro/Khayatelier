import { Instagram, MapPin, MessageCircle, Mail, Phone, Facebook } from "lucide-react";
import logoImage from "figma:asset/3a932ab8366102ca0b98c7e13537e7a7639631be.png";

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps = {}) {
  const handleWhatsApp = () => {
    window.open("https://wa.me/33743651028", "_blank");
  };

  const handleInstagram = () => {
    window.open("https://instagram.com/khayatelier", "_blank");
  };

  const handleEmail = () => {
    window.location.href = "mailto:khayatelier@gmail.com";
  };

  return (
    <footer className="bg-[#314528] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <img 
              src={logoImage} 
              alt="KHAYATELIER" 
              className="h-20 w-auto brightness-0 invert"
            />
            <p 
              className="text-white/80 text-sm leading-relaxed"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Artisanat marocain d'exception. Jellabas et caftans sur-mesure, confectionnés avec passion depuis 2010.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={handleInstagram}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </button>
              <button 
                onClick={handleWhatsApp}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 
              className="text-white mb-6"
              style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {["Accueil", "Catalogue", "Atelier", "À propos", "Contact"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate?.(item.toLowerCase().replace(/\s/g, "").replace("à", "a"))}
                    className="text-white/80 hover:text-white transition-colors text-sm"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 
              className="text-white mb-6"
              style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
            >
              Nos Services
            </h4>
            <ul className="space-y-3">
              <li className="text-white/80 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                Sur-mesure personnalisé
              </li>
              <li className="text-white/80 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                Prise de mesures en atelier
              </li>
              <li className="text-white/80 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                Livraison 3-7 jours
              </li>
              <li className="text-white/80 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                Conseil personnalisé
              </li>
              <li className="text-white/80 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                Retouches incluses
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 
              className="text-white mb-6"
              style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-white/80 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
                  Casablanca, Maroc
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a 
                  href="https://wa.me/33743651028" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  +33 7 43 65 10 28
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a 
                  href="mailto:khayatelier@gmail.com"
                  className="text-white/80 hover:text-white text-sm transition-colors"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  khayatelier@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm" style={{ fontFamily: "var(--font-sans)" }}>
              &copy; 2025 KHAYAtelier. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <button 
                className="text-white/60 hover:text-white text-sm transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Mentions légales
              </button>
              <button 
                className="text-white/60 hover:text-white text-sm transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Politique de confidentialité
              </button>
              <button 
                className="text-white/60 hover:text-white text-sm transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                CGV
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}