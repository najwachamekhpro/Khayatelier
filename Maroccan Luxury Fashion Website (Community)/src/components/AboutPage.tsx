import { motion } from "motion/react";
import interiorImage from "figma:asset/dffc4b46a5e79cf35ac6813b6fa27eccb04acebc.png";

export function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={interiorImage}
            alt="Intérieur marocain luxueux"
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
              className="text-white" 
              style={{ fontFamily: "var(--font-serif)", fontSize: "3.5rem" }}
            >
              Notre Histoire
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="text-center mb-12">
              <h2 
                className="mb-6" 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                KHAYAtelier
              </h2>
              <div className="w-24 h-1 bg-[#314528] mx-auto mb-8" />
            </div>

            <p 
              className="text-[#1C1C1C]/70 leading-relaxed text-center"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
            >
              KHAYAtelier est née d'une passion profonde pour l'artisanat marocain et d'une volonté 
              de perpétuer un savoir-faire ancestral tout en le réinterprétant dans un langage 
              contemporain.
            </p>
            <p 
              className="text-[#1C1C1C]/70 leading-relaxed text-center"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
            >
              Notre nom, <em>KHAYA</em>, signifie "couture" en arabe dialectal marocain. Il évoque l'essence 
              même de notre métier : l'art de coudre, de créer, de donner vie à des pièces uniques 
              qui racontent une histoire.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-[#F6F2EC]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-10 rounded-lg shadow-md"
            >
              <h3 
                className="mb-6" 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Notre vision
              </h3>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Nous croyons que l'élégance marocaine mérite une place de choix dans le monde de la 
                mode contemporaine. Chaque création KHAYAtelier est pensée pour célébrer la richesse 
                culturelle du Maroc tout en répondant aux attentes des femmes modernes qui recherchent 
                l'authenticité et le raffinement.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-10 rounded-lg shadow-md"
            >
              <h3 
                className="mb-6" 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Notre mission
              </h3>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Valoriser le travail des artisans marocains, préserver les techniques traditionnelles 
                et créer des pièces intemporelles qui traversent les générations. Chaque jellaba, 
                chaque caftan est une ode au patrimoine marocain et au savoir-faire transmis de mère 
                en fille depuis des siècles.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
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
              Nos valeurs
            </h2>
            <p 
              className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              Des principes qui guident chacune de nos créations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#314528] flex items-center justify-center">
                <span 
                  className="text-4xl" 
                  style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                >
                  01
                </span>
              </div>
              <h3 
                className="mb-3" 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Authenticité
              </h3>
              <p 
                className="text-[#1C1C1C]/70"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Respect des techniques traditionnelles et des savoir-faire ancestraux
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#314528] flex items-center justify-center">
                <span 
                  className="text-4xl" 
                  style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                >
                  02
                </span>
              </div>
              <h3 
                className="mb-3" 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Excellence
              </h3>
              <p 
                className="text-[#1C1C1C]/70"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Une exigence de qualité à chaque étape de la création
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#314528] flex items-center justify-center">
                <span 
                  className="text-4xl" 
                  style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                >
                  03
                </span>
              </div>
              <h3 
                className="mb-3" 
                style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
              >
                Innovation
              </h3>
              <p 
                className="text-[#1C1C1C]/70"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Une approche moderne qui sublime la tradition
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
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
                Un héritage familial
              </h2>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
              >
                Derrière chaque création KHAYAtelier se cache le talent et la passion d'artisans 
                d'exception. Formés selon les méthodes traditionnelles, nos maîtres couturiers 
                perpétuent un héritage de plusieurs générations.
              </p>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
              >
                Leur expertise, leur œil aiguisé et leur dévouement font de chaque pièce une œuvre 
                unique, porteuse d'une histoire et d'un savoir-faire incomparables.
              </p>
              <p 
                className="text-[#1C1C1C]/70 leading-relaxed"
                style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem" }}
              >
                Nous sommes fiers de travailler avec eux et de contribuer à la valorisation de 
                l'artisanat marocain, un patrimoine précieux que nous chérissons et transmettons 
                avec fierté.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
