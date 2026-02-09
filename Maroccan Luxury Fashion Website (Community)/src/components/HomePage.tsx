import { motion } from "motion/react";
import { Scissors, Heart, Sparkles, Calendar, Ruler, Award, Clock, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { HeroSlideshow } from "./HeroSlideshow";
import bestseller1 from "figma:asset/d3e2e819b93930b95718877029124f63533075ca.png";
import bestseller2 from "figma:asset/91ed1c8e90d4527b76759fd2aa32276c10dd90a5.png";
import bestseller3 from "figma:asset/1e9e9c9b8834dd8f3441e242c172fb2e1d6bec9d.png";
import favorite1 from "figma:asset/12713bf2b9660c2b4b66aff6a60aad62cfaa25cc.png";
import favorite2 from "figma:asset/3ff88581c9f5ae502b4b24b2dd786e5a57063afb.png";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const bestSellers = [
    {
      id: 1,
      name: "Jellaba élégance 2 pièces",
      image: bestseller1,
    },
    {
      id: 2,
      name: "Caftan Royal Randa",
      image: bestseller2,
    },
    {
      id: 3,
      name: "Caftan Prestige",
      image: bestseller3,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Slideshow Section */}
      <HeroSlideshow onNavigate={onNavigate} />

      {/* Value Propositions Section - NEW */}
      <section className="py-16 md:py-24 bg-white border-b border-[#314528]/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 
              className="mb-4" 
              style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
            >
              L'Excellence à Votre Service
            </h2>
            <p 
              className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Quatre piliers qui font de KHAYAtelier votre partenaire de confiance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Pillar 1: Sur-mesure */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="group text-center p-8 rounded-lg bg-[#F6F2EC] hover:bg-[#314528] hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Ruler className="h-8 w-8 text-[#314528]" />
              </div>
              <h3 
                className="mb-3 group-hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                100% Sur-Mesure
              </h3>
              <p 
                className="text-[#1C1C1C]/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Prise de mesures personnalisée en atelier pour un ajustement parfait à votre morphologie
              </p>
            </motion.div>

            {/* Pillar 2: Artisanat d'exception */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group text-center p-8 rounded-lg bg-[#F6F2EC] hover:bg-[#314528] hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Award className="h-8 w-8 text-[#314528]" />
              </div>
              <h3 
                className="mb-3 group-hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Artisanat d'Exception
              </h3>
              <p 
                className="text-[#1C1C1C]/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Chaque pièce est réalisée à la main par nos maîtres artisans avec des tissus nobles
              </p>
            </motion.div>

            {/* Pillar 3: Livraison rapide */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group text-center p-8 rounded-lg bg-[#F6F2EC] hover:bg-[#314528] hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Clock className="h-8 w-8 text-[#314528]" />
              </div>
              <h3 
                className="mb-3 group-hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Délai 3-7 Jours
              </h3>
              <p 
                className="text-[#1C1C1C]/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Fabrication rapide sans compromis sur la qualité pour vos événements importants
              </p>
            </motion.div>

            {/* Pillar 4: Service personnalisé */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group text-center p-8 rounded-lg bg-[#F6F2EC] hover:bg-[#314528] hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Phone className="h-8 w-8 text-[#314528]" />
              </div>
              <h3 
                className="mb-3 group-hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Accompagnement Complet
              </h3>
              <p 
                className="text-[#1C1C1C]/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Conseil personnalisé du choix du tissu aux finitions pour réaliser votre vision
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rest of the content */}
      <div className="pt-0">{/* Removed extra spacing */}</div>

      {/* Best Sellers Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 
              className="mb-4" 
              style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
            >
              Nos best-sellers
            </h2>
            <p 
              className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Découvrez nos créations les plus appréciées
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {bestSellers.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => onNavigate("catalogue")}
              >
                <div className="relative overflow-hidden rounded-lg mb-4 shadow-md hover:shadow-xl transition-all duration-500">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 
                  className="text-center mb-2" 
                  style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                >
                  {item.name}
                </h4>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              onClick={() => onNavigate("catalogue")}
              variant="outline"
              className="border-2 border-[#314528] text-[#314528] hover:bg-[#314528] hover:text-white px-8 py-6 rounded-full transition-all"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Voir toute la collection
            </Button>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-24 bg-[#F6F2EC]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1612353318597-702ae55258cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwaGFuZHMlMjBzZXdpbmd8ZW58MXx8fHwxNzYzMDU4Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Artisan au travail"
                className="w-full h-[600px] object-cover rounded-lg shadow-xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Artisanat & Savoir-faire
              </h2>
              <p 
                className="text-[#1C1C1C]/80 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Chaque pièce KHAYAtelier est le fruit d'un travail minutieux réalisé par nos artisans 
                experts. De la sélection des tissus les plus nobles à la réalisation de broderies 
                délicates, nous perpétuons un héritage séculaire avec passion.
              </p>
              <p 
                className="text-[#1C1C1C]/80 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Notre atelier est le cœur battant de notre marque, où tradition et modernité se 
                rencontrent pour créer des pièces d'exception qui traversent le temps.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="text-center">
                  <Scissors className="h-10 w-10 mx-auto mb-3 text-[#314528]" />
                  <p 
                    className="text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Fait main
                  </p>
                </div>
                <div className="text-center">
                  <Heart className="h-10 w-10 mx-auto mb-3 text-[#314528]" />
                  <p 
                    className="text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Avec passion
                  </p>
                </div>
                <div className="text-center">
                  <Sparkles className="h-10 w-10 mx-auto mb-3 text-[#314528]" />
                  <p 
                    className="text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Excellence
                  </p>
                </div>
              </div>

              <Button
                onClick={() => onNavigate("atelier")}
                className="bg-[#314528] hover:bg-[#314528]/90 text-white px-8 py-6 rounded-full mt-8"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Découvrir notre atelier
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* New Arrivals / Favorites */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 
              className="mb-4" 
              style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
            >
              Coups de cœur
            </h2>
            <p 
              className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Des créations uniques qui célèbrent l'art de la couture marocaine
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group cursor-pointer"
              onClick={() => onNavigate("catalogue")}
            >
              <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-500">
                <img
                  src={favorite1}
                  alt="Caftan broderies détaillées"
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p 
                    className="text-white"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}
                  >
                    Broderies artisanales
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
              onClick={() => onNavigate("catalogue")}
            >
              <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-500">
                <img
                  src={favorite2}
                  alt="Jellaba perles et détails raffinés"
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p 
                    className="text-white"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}
                  >
                    Détails raffinés
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials & Social Proof Section - NEW */}
      <section className="py-24 bg-[#F6F2EC]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 
              className="mb-4" 
              style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
            >
              Ils Nous Font Confiance
            </h2>
            <p 
              className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Des moments précieux, des créations inoubliables
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div 
                className="text-5xl mb-2"
                style={{ fontFamily: "var(--font-serif)", color: "#314528", fontWeight: "600" }}
              >
                500+
              </div>
              <p 
                className="text-[#1C1C1C]/70 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Pièces créées
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div 
                className="text-5xl mb-2"
                style={{ fontFamily: "var(--font-serif)", color: "#314528", fontWeight: "600" }}
              >
                98%
              </div>
              <p 
                className="text-[#1C1C1C]/70 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Clients satisfaits
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div 
                className="text-5xl mb-2"
                style={{ fontFamily: "var(--font-serif)", color: "#314528", fontWeight: "600" }}
              >
                15+
              </div>
              <p 
                className="text-[#1C1C1C]/70 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Années d'expertise
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div 
                className="text-5xl mb-2"
                style={{ fontFamily: "var(--font-serif)", color: "#314528", fontWeight: "600" }}
              >
                100%
              </div>
              <p 
                className="text-[#1C1C1C]/70 text-sm"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Fait main
              </p>
            </motion.div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-[#314528]" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p 
                className="text-[#1C1C1C]/80 mb-6 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
              >
                "Une jellaba magnifique pour mon mariage ! L'ajustement était parfait et la qualité exceptionnelle. L'équipe a su comprendre exactement ce que je voulais."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#314528]/10 flex items-center justify-center">
                  <span 
                    className="text-[#314528]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
                  >
                    S
                  </span>
                </div>
                <div>
                  <p 
                    className="text-[#314528]"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: "500" }}
                  >
                    Salma K.
                  </p>
                  <p 
                    className="text-[#1C1C1C]/60 text-sm"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Casablanca
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-[#314528]" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p 
                className="text-[#1C1C1C]/80 mb-6 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
              >
                "J'ai commandé un caftan pour l'Aïd et je suis ravie du résultat. Le délai a été respecté et les finitions sont impeccables. Je recommande vivement !"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#314528]/10 flex items-center justify-center">
                  <span 
                    className="text-[#314528]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
                  >
                    L
                  </span>
                </div>
                <div>
                  <p 
                    className="text-[#314528]"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: "500" }}
                  >
                    Laila M.
                  </p>
                  <p 
                    className="text-[#1C1C1C]/60 text-sm"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Rabat
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-[#314528]" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p 
                className="text-[#1C1C1C]/80 mb-6 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem" }}
              >
                "Un savoir-faire exceptionnel ! Les broderies sont d'une finesse remarquable. C'est un vrai plaisir de porter une pièce aussi bien confectionnée."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#314528]/10 flex items-center justify-center">
                  <span 
                    className="text-[#314528]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
                  >
                    Y
                  </span>
                </div>
                <div>
                  <p 
                    className="text-[#314528]"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: "500" }}
                  >
                    Yasmine A.
                  </p>
                  <p 
                    className="text-[#1C1C1C]/60 text-sm"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Marrakech
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#314528] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <Calendar className="h-16 w-16 mx-auto mb-6 text-white" />
            <h2 
              className="mb-6 text-white" 
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Créez votre pièce unique
            </h2>
            <p 
              className="mb-10 text-white/90"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem", lineHeight: "1.8" }}
            >
              Prenez rendez-vous dans notre atelier pour une prise de mesures personnalisée 
              et créons ensemble la jellaba ou le caftan de vos rêves.
            </p>
            <Button
              onClick={() => onNavigate("contact")}
              className="bg-white text-[#314528] hover:bg-white/90 px-10 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Prendre rendez-vous
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}