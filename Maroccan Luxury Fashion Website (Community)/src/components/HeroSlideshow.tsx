import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroImage1 from "figma:asset/84a8046ac7f12dd60a7c7ed8fed7539f96d57115.png";
import heroImage2 from "figma:asset/39e242a0db42c16b49e41201d5eeae3946ee73bf.png";
import heroImage3 from "figma:asset/4fa771b1a924cccfe67b6c295de364aa308d2a55.png";

interface HeroSlideshowProps {
  onNavigate: (page: string) => void;
}

export function HeroSlideshow({ onNavigate }: HeroSlideshowProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      image: heroImage1,
      title: "Sfifa & Perlage",
      titleAr: "صفيفة و لؤلؤ",
      subtitle: "La délicatesse de la passementerie marocaine",
      subtitleAr: "رقة الزخرفة المغربية التقليدية"
    },
    {
      image: heroImage2,
      title: "Collection Exclusive",
      titleAr: "مجموعة حصرية",
      subtitle: "Caftans et jellabas brodés avec art et passion",
      subtitleAr: "قفاطين وجلابيات مطرزة بفن وشغف"
    },
    {
      image: heroImage3,
      title: "Élégance Intemporelle",
      titleAr: "أناقة خالدة",
      subtitle: "Velours noble et broderie dorée pour un style raffiné",
      subtitleAr: "مخمل فاخر وتطريز ذهبي لأسلوب راقي"
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section 
      className="relative h-[70vh] md:h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slideshow Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent md:from-black/60 md:via-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${currentSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-4 md:space-y-6"
              >
                <motion.h1
                  className="text-white text-4xl md:text-5xl lg:text-6xl"
                  style={{ 
                    fontFamily: "var(--font-serif)", 
                    lineHeight: "1.1",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
                  }}
                >
                  {slides[currentSlide].title}
                </motion.h1>
                
                <motion.p
                  className="text-white/90 text-xl md:text-2xl"
                  style={{ 
                    fontFamily: "Arial, sans-serif",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                    direction: "rtl"
                  }}
                >
                  {slides[currentSlide].titleAr}
                </motion.p>
                
                <motion.p
                  className="text-white/90 text-base md:text-xl"
                  style={{ 
                    fontFamily: "var(--font-sans)",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)"
                  }}
                >
                  {slides[currentSlide].subtitle}
                </motion.p>
                
                <motion.p
                  className="text-white/80 text-sm md:text-lg"
                  style={{ 
                    fontFamily: "Arial, sans-serif",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                    direction: "rtl"
                  }}
                >
                  {slides[currentSlide].subtitleAr}
                </motion.p>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6">
                  <Button
                    onClick={() => onNavigate("catalogue")}
                    className="bg-[#314528] text-white hover:bg-[#314528]/90 px-6 md:px-8 py-5 md:py-6 text-base md:text-lg min-h-[48px] touch-manipulation w-full sm:w-auto"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Découvrir la Collection
                  </Button>
                  <Button
                    onClick={() => onNavigate("contact")}
                    variant="outline"
                    className="bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#314528] px-6 md:px-8 py-5 md:py-6 text-base md:text-lg transition-all duration-300 min-h-[48px] touch-manipulation w-full sm:w-auto"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Prendre Rendez-vous
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 md:p-3 rounded-full transition-all duration-300 min-w-[44px] min-h-[44px] touch-manipulation"
        aria-label="Diapositive précédente"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 md:p-3 rounded-full transition-all duration-300 min-w-[44px] min-h-[44px] touch-manipulation"
        aria-label="Diapositive suivante"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 md:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full min-w-[44px] min-h-[44px] touch-manipulation flex items-center justify-center ${
              currentSlide === index
                ? "w-12 h-3 bg-white"
                : "w-3 h-3 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Aller à la diapositive ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator - Hidden on mobile */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 right-4 md:right-8 z-20 hidden md:flex"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
      >
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "var(--font-sans)" }}>
            Défiler
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-white/70 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}