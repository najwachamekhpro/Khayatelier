import { motion } from "motion/react";
import { Button } from "./ui/button";
import model1 from "figma:asset/30b9fdfdcf8e56a293d2659993c784707020f29f.png";
import model2 from "figma:asset/d3e2e819b93930b95718877029124f63533075ca.png";
import model3 from "figma:asset/5bfacc0c53e7aefe001c074abcf8f8750bfaf47e.png";
import model4 from "figma:asset/46aebf936e0c3d3bab85ab025d884de70f6ed37f.png";
import model5 from "figma:asset/dd772e0b2d3ba45b05dbd6ec1eec96a71fe0c965.png";
import model6 from "figma:asset/9061d28f3b143bf352978a2aed9f74f2d8cefc92.png";
import model7 from "figma:asset/edeb208036191654bbc586c12b31df590fa96c1a.png";
import model8 from "figma:asset/91ed1c8e90d4527b76759fd2aa32276c10dd90a5.png";
import model9 from "figma:asset/48324732ff7195b93bad59ae1b745a5391832839.png";
import model10 from "figma:asset/12713bf2b9660c2b4b66aff6a60aad62cfaa25cc.png";
import model11 from "figma:asset/f9df092f84f094ea72b5fd2cfd08069b79030a54.png";
import model12 from "figma:asset/3ff88581c9f5ae502b4b24b2dd786e5a57063afb.png";
import model13 from "figma:asset/f7b5d42bc6961d691bf60d20245c009d32618284.png";
import model14 from "figma:asset/05aa1fd272ff14705288c14ddf852981bcba0c5b.png";
import model15 from "figma:asset/1e9e9c9b8834dd8f3441e242c172fb2e1d6bec9d.png";

interface CataloguePageProps {
  onNavigate: (page: string) => void;
}

export function CataloguePage({ onNavigate }: CataloguePageProps) {
  const catalogueModels = [
    {
      id: 1,
      name: "Jellaba Sauge Brodée – Modèle 01",
      image: model1,
      description: "Jellaba en tissu gris-vert sauge avec capuche. Finitions brodées argentées sur l'encolure et boutonnière centrale. Coupe ample et confortable.",
      descriptionAr: "جلابة بقماش رمادي-أخضر مع قلنسوة. تطريزات فضية على الياقة والأزرار المركزية. قصة واسعة ومريحة.",
      occasion: "Style moderne • Quotidien raffiné • Broderies délicates"
    },
    {
      id: 2,
      name: "Jellaba Kaki Doublure Perlée – Modèle 02",
      image: model2,
      description: "Jellaba en tissu vert olive avec doublure rose pâle ornée de perles. Broderies ton sur ton, manches amples et finitions soignées.",
      descriptionAr: "جلابة بقماش أخضر زيتوني مع بطانة وردية مزينة باللؤلؤ. تطريزات متناسقة، أكمام واسعة ولمسات نهائية أنيقة.",
      occasion: "Élégance contemporaine • Occasions spéciales • Détails raffinés"
    },
    {
      id: 3,
      name: "Jellaba Blanche Pureté – Modèle 03",
      image: model3,
      description: "Jellaba immaculée en tissu blanc avec manches roses ornées de perles. Encolure délicate, boutonnière perlée et coupe fluide.",
      descriptionAr: "جلابة بيضاء نقية مع أكمام وردية مزينة باللؤلؤ. ياقة رقيقة، أزرار مرصعة باللؤلؤ وقصة انسيابية.",
      occasion: "Pureté & raffinement • Cérémonies • Perlage artisanal"
    },
    {
      id: 4,
      name: "Caftan Prune Batik – Modèle 04",
      image: model4,
      description: "Caftan en tissu prune aux nuances violettes avec effet batik artisanal. Broderies ton sur ton sur la boutonnière centrale et les bordures. Coupe fluide et majestueuse.",
      descriptionAr: "قفطان بقماش بنفسجي بتأثير باتيك حرفي. تطريزات متناسقة على الأزرار المركزية والحواف. قصة انسيابية وملكية.",
      occasion: "Luxe intemporel • Soirées raffinées • Artisanat d'exception"
    },
    {
      id: 5,
      name: "Caftan Champagne Brodé – Modèle 05",
      image: model5,
      description: "Ensemble caftan beige champagne avec veste brodée de motifs géométriques dorés. Passementerie dorée à l'encolure, perles et sfifa délicate. Allure deux pièces sophistiquée.",
      descriptionAr: "طقم قفطان بيج شامبانيا مع سترة مطرزة بزخارف هندسية ذهبية. صفيفة ذهبية على الياقة، لؤلؤ ولمسات راقية. إطلالة فاخرة من قطعتين.",
      occasion: "Grande élégance • Mariages & fêtes • Broderies précieuses"
    },
    {
      id: 6,
      name: "Caftan Velours Noir – Modèle 06",
      image: model6,
      description: "Caftan en velours noir profond avec sfifa argentée et dorée sur l'encolure. Finitions luxueuses, manches longues et tombé impeccable. Raffinement absolu.",
      descriptionAr: "قفطان من المخمل الأسود الفاخر مع صفيفة فضية وذهبية على الياقة. لمسات فاخرة، أكمام طويلة وقصة مثالية. أناقة مطلقة.",
      occasion: "Prestige ultime • Événements d'exception • Velours noble"
    },
    {
      id: 7,
      name: "Jellaba Rose Perlée – Modèle 07",
      image: model7,
      description: "Jellaba en tissu rose nude délicat avec encolure ornée de perles et sfifa argentée. Boutonnière centrale perlée, manches longues et coupe épurée. Élégance minimaliste.",
      descriptionAr: "جلابة وردية رقيقة مع ياقة مزينة باللؤلؤ والصفيفة الفضية. أزرار مرصعة باللؤلؤ، أكمام طويلة وقصة أنيقة. أناقة بسيطة متميزة.",
      occasion: "Raffinement discret • Soirées intimes • Perlage sophistiqué"
    },
    {
      id: 8,
      name: "Caftan Gris Ceinture d'Or – Modèle 08",
      image: model8,
      description: "Ensemble caftan gris en deux pièces avec cape superposée. Broderies ton sur ton, ceinture ornementale dorée majestueuse et passementerie argentée. Allure royale.",
      descriptionAr: "طقم قفطان رمادي من قطعتين مع عباءة علوية. تطريزات متناسقة، حزام ذهبي فخم وصفيفة فضية. إطلالة ملكية.",
      occasion: "Prestige royal • Grandes occasions • Orfèvrerie précieuse"
    },
    {
      id: 9,
      name: "Top Marocain Sfifa Dorée – Beige",
      image: model9,
      description: "Jellaba beige crème avec sfifa dorée perlée sur la boutonnière centrale et aux poignets. Tissu fluide et léger, encolure en V ornée. Style moderne et urbain.",
      descriptionAr: "جلابة بيج كريمي مع صفيفة ذهبية مرصعة على الأزرار المركزية والأساور. قماش انسيابي وخفيف، ياقة على شكل V مزينة. أسلوب عصري وحضري.",
      occasion: "Élégance urbaine • Quotidien chic • Détails dorés raffinés"
    },
    {
      id: 10,
      name: "Caftan Broderies Royales – Modèle 10",
      image: model10,
      description: "Caftan somptueux avec broderies géométriques dorées et argentées intensément travaillées. Col noir contrastant, motifs traditionnels marocains complexes sur tout le vêtement. Opulence artisanale.",
      descriptionAr: "قفطان فاخر مع تطريزات هندسية ذهبية وفضية مشغولة بعناية فائقة. ياقة سوداء متباينة، زخارف مغربية تقليدية معقدة على كامل الثوب. فخامة حرفية استثنائية.",
      occasion: "Luxe impérial • Mariages royaux • Broderies d'art"
    },
    {
      id: 11,
      name: "Jellaba Écrue Motifs Dorés – Modèle 11",
      image: model11,
      description: "Jellaba en lin écru avec broderies dorées formant des motifs marocains traditionnels. Encolure ornée de perles et sfifa, ceinture dorée tressée. Élégance authentique.",
      descriptionAr: "جلابة من الكتان الأصفر الفاتح مع تطريزات ذهبية بزخارف مغربية تقليدية. ياقة مزينة باللؤلؤ والصفيفة، حزام ذهبي مجدول. أناقة أصيلة.",
      occasion: "Tradition & modernité • Événements familiaux • Broderies ancestrales"
    },
    {
      id: 12,
      name: "Caftan Beige Brodé Luxe – Modèle 12",
      image: model12,
      description: "Caftan beige ivoire avec col en V et broderies dorées raffinées. Tissu fluide noble, manches longues élégantes et finitions soignées. Style contemporain et féminin.",
      descriptionAr: "قفطان بيج عاجي مع ياقة على شكل V وتطريزات ذهبية راقية. قماش انسيابي نبيل، أكمام طويلة أنيقة ولمسات نهائية مدروسة. أسلوب عصري أنثوي.",
      occasion: "Élégance moderne • Soirées chics • Raffinement intemporel"
    },
    {
      id: 13,
      name: "Caftan Rose Poudré Perles – Modèle 13",
      image: model13,
      description: "Caftan rose poudré délicat avec broderies argentées et perles sur l'encolure. Coupe moderne, manches fluides et détails raffinés. Douceur et féminité absolue.",
      descriptionAr: "قفطان وردي ناعم رقيق مع تطريزات فضية ولؤلؤ على الياقة. قصة عصرية، أكمام انسيابية وتفاصيل راقية. نعومة وأنوثة مطلقة.",
      occasion: "Romantisme & grâce • Cérémonies élégantes • Perlage délicat"
    },
    {
      id: 14,
      name: "Jellaba Camel Broderies – Modèle 14",
      image: model14,
      description: "Jellaba en tissu camel avec broderies dorées traditionnelles. Encolure ornée, sfifa délicate et ceinture tressée. Coupe droite intemporelle et élégante.",
      descriptionAr: "جلابة بقماش كاميل مع تطريزات ذهبية تقليدية. ياقة مزينة، صفيفة رقيقة وحزام مجدول. قصة مستقيمة خالدة وأنيقة.",
      occasion: "Classique marocain • Quotidien raffiné • Artisanat noble"
    },
    {
      id: 15,
      name: "Jellaba Blanche Florale – Modèle 15",
      image: model15,
      description: "Jellaba blanche immaculée avec broderies florales dorées. Encolure délicate ornée de perles, manches amples et coupe fluide. Pureté et sophistication.",
      descriptionAr: "جلابة بيضاء نقية مع تطريزات زهرية ذهبية. ياقة رقيقة مزينة باللؤلؤ، أكمام واسعة وقصة انسيابية. نقاء وتطور.",
      occasion: "Élégance pure • Mariages & fêtes • Broderies florales"
    },
  ];

  const handleOrderReproduction = () => {
    onNavigate("contact");
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-20 bg-[#F6F2EC]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 
              className="mb-6" 
              style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
            >
              Catalogue KHAYAtelier
            </h1>
            <p 
              className="text-[#1C1C1C]/70"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem", lineHeight: "1.8" }}
            >
              Nos créations authentiques faites main. Chaque pièce est unique et réalisée sur commande avec le plus grand soin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Archive Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {catalogueModels.map((model, index) => (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 bg-white">
                  <div className="relative overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  <div className="p-6 bg-[#F6F2EC]">
                    <h3 
                      className="mb-2 text-center" 
                      style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                    >
                      {model.name}
                    </h3>
                    <p 
                      className="text-center text-sm text-[#1C1C1C]/80 mb-2"
                      style={{ fontFamily: "var(--font-sans)", lineHeight: "1.6" }}
                    >
                      {model.description}
                    </p>
                    <p 
                      className="text-center text-sm text-[#1C1C1C]/70 mb-3"
                      style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.8", direction: "rtl" }}
                    >
                      {model.descriptionAr}
                    </p>
                    <p 
                      className="text-center text-xs text-[#314528]/70 mb-4"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {model.occasion}
                    </p>
                    <div className="border-t border-[#314528]/10 pt-4 mb-4">
                      <p 
                        className="text-center text-xs text-[#1C1C1C]/60 mb-2"
                        style={{ fontFamily: "var(--font-sans)", lineHeight: "1.6" }}
                      >
                        Ce modèle est réalisé uniquement sur commande.
                      </p>
                      <p 
                        className="text-center text-xs text-[#314528]"
                        style={{ fontFamily: "var(--font-sans)", lineHeight: "1.6" }}
                      >
                        Reproduction sur demande – délai 3 à 7 jours ouvrés.
                        <br />
                        Prise de rendez-vous obligatoire pour les mesures.
                      </p>
                    </div>
                    <Button
                      onClick={handleOrderReproduction}
                      className="w-full bg-[#314528] hover:bg-[#314528]/90 text-white rounded-full py-6 transition-all"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      Commander ce modèle
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-[#F6F2EC]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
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
                Comment commander une reproduction ?
              </h2>
              <p 
                className="text-[#1C1C1C]/70 max-w-2xl mx-auto"
                style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem", lineHeight: "1.8" }}
              >
                Tous nos anciens modèles peuvent être reproduits fidèlement. Vous pouvez également 
                personnaliser les tissus, les couleurs et les broderies selon vos préférences.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div 
                    className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#314528] text-white flex items-center justify-center"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}
                  >
                    1
                  </div>
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Choisissez
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Sélectionnez le modèle qui vous plaît
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div 
                    className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#314528] text-white flex items-center justify-center"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}
                  >
                    2
                  </div>
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Personnalisez
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Choisissez vos tissus et détails
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div 
                    className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#314528] text-white flex items-center justify-center"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}
                  >
                    3
                  </div>
                  <h4 
                    className="mb-2" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Recevez
                  </h4>
                  <p 
                    className="text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Votre pièce unique sous 4-6 semaines
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <Button
                  onClick={handleOrderReproduction}
                  className="bg-[#314528] hover:bg-[#314528]/90 text-white px-10 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  Démarrer une commande
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}