import { motion } from "motion/react";
import { Scissors, Sparkles, Package, Heart } from "lucide-react";

export function AtelierPage() {
  const steps = [
    {
      number: "01",
      title: "Sélection des tissus",
      description: "Nous choisissons méticuleusement les plus beaux tissus nobles : soie, brocart, velours. Chaque matière est sélectionnée pour sa qualité exceptionnelle.",
      icon: Sparkles,
    },
    {
      number: "02",
      title: "Conception & design",
      description: "Nos créateurs dessinent chaque modèle en alliant tradition marocaine et modernité. Chaque ligne, chaque courbe est pensée pour sublimer.",
      icon: Scissors,
    },
    {
      number: "03",
      title: "Confection artisanale",
      description: "Nos maîtres artisans réalisent chaque pièce à la main avec une attention méticuleuse aux détails. Les broderies sont exécutées selon les techniques ancestrales.",
      icon: Heart,
    },
    {
      number: "04",
      title: "Finitions & livraison",
      description: "Les dernières touches sont apportées avec soin. Chaque pièce est inspectée avant un emballage élégant et une livraison sécurisée.",
      icon: Package,
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1612353318597-702ae55258cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwaGFuZHMlMjBzZXdpbmd8ZW58MXx8fHwxNzYzMDU4Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Atelier artisanal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#314528]/70 via-[#314528]/50 to-[#314528]/70" />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 
              className="text-white mb-4" 
              style={{ fontFamily: "var(--font-serif)", fontSize: "3.5rem" }}
            >
              Notre Atelier
            </h1>
            <p 
              className="text-white/95 max-w-2xl mx-auto" 
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.25rem", lineHeight: "1.8" }}
            >
              Le cœur battant de KHAYAtelier, où tradition et excellence se rencontrent
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h2 
              style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
            >
              Un savoir-faire d'exception
            </h2>
            <p 
              className="text-[#1C1C1C]/70 leading-relaxed"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
            >
              Notre atelier est le lieu où la magie opère. C'est ici que les tissus nobles 
              se transforment en créations uniques grâce au talent de nos artisans passionnés.
            </p>
            <p 
              className="text-[#1C1C1C]/70 leading-relaxed"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
            >
              Chaque étape de la confection est réalisée avec soin et précision, respectant 
              les traditions séculaires de l'artisanat marocain tout en intégrant une vision 
              moderne et raffinée.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-[#F6F2EC]">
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
              Processus de création
            </h2>
            <p 
              className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              De l'idée initiale à la pièce finie, chaque étape garantit une qualité irréprochable
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center shadow-md"
                      style={{ backgroundColor: "#314528" }}
                    >
                      <step.icon className="h-7 w-7 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div 
                      className="mb-2 tracking-wider text-sm" 
                      style={{ color: "#314528", fontFamily: "var(--font-sans)" }}
                    >
                      ÉTAPE {step.number}
                    </div>
                    <h3 
                      className="mb-3" 
                      style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                    >
                      {step.title}
                    </h3>
                    <p 
                      className="text-[#1C1C1C]/70"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Des matériaux nobles
              </h2>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Nous sélectionnons avec le plus grand soin les tissus qui composeront nos créations. 
                Soie, brocart, velours... chaque matière est choisie pour sa qualité exceptionnelle 
                et sa capacité à sublimer les coupes et les broderies.
              </p>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Les fils utilisés pour les broderies sont également choisis avec attention, 
                garantissant des couleurs éclatantes et une tenue parfaite dans le temps.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-[#F6F2EC] p-6 rounded-lg shadow-sm">
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Soie naturelle
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/60"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Douceur et éclat
                  </p>
                </div>
                <div className="bg-[#F6F2EC] p-6 rounded-lg shadow-sm">
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Brocart
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/60"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Richesse et élégance
                  </p>
                </div>
                <div className="bg-[#F6F2EC] p-6 rounded-lg shadow-sm">
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Velours
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/60"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Profondeur et luxe
                  </p>
                </div>
                <div className="bg-[#F6F2EC] p-6 rounded-lg shadow-sm">
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Coton fin
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/60"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Confort et légèreté
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1762360411005-863ffdaa7691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFicmljJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjI5OTIxNDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tissus nobles"
                className="w-full h-[600px] object-cover rounded-lg shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Details */}
      <section className="py-20 bg-[#F6F2EC]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img
                src="https://images.unsplash.com/photo-1709237104643-3e11922ce515?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JvY2NhbiUyMGVtYnJvaWRlcnklMjBnb2xkfGVufDF8fHx8MTc2MzA1ODc5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Broderie artisanale"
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
                L'art de la broderie
              </h2>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                La broderie est l'âme de nos créations. Chaque motif est réalisé à la main par 
                nos artisans experts, qui maîtrisent les techniques ancestrales transmises de 
                génération en génération.
              </p>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Qu'il s'agisse de motifs géométriques traditionnels ou de compositions plus 
                contemporaines, chaque broderie raconte une histoire et apporte une touche 
                unique à la pièce.
              </p>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Le temps consacré à chaque création varie selon la complexité du motif. 
                Certaines pièces nécessitent plusieurs semaines de travail minutieux, 
                témoignant de notre engagement envers l'excellence.
              </p>

              <div className="bg-white p-6 rounded-lg shadow-md mt-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#314528] flex items-center justify-center">
                    <Heart className="h-6 w-6 text-white" />
                  </div>
                  <h4 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Fait avec amour
                  </h4>
                </div>
                <p 
                  className="text-sm text-[#1C1C1C]/70"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Chaque pièce est créée avec passion et dévouement, 
                  portant en elle l'histoire et le talent de nos artisans.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
