import { motion } from "motion/react";
import { Mail, Phone, MapPin, MessageCircle, Calendar, Package } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function ContactPage() {
  const [orderFormData, setOrderFormData] = useState({
    name: "",
    email: "",
    phone: "",
    modelType: "existing",
    modelName: "",
    message: "",
  });

  const [appointmentFormData, setAppointmentFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Order submitted:", orderFormData);
  };

  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Appointment submitted:", appointmentFormData);
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/33743651028", "_blank");
  };

  return (
    <div className="min-h-screen pt-32">
      {/* Header */}
      <section className="py-16 md:py-20 bg-[#F6F2EC]">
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
              Contactez-nous
            </h1>
            <p 
              className="text-[#1C1C1C]/70 text-lg"
              style={{ fontFamily: "var(--font-sans)", lineHeight: "1.8" }}
            >
              Commandez un modèle existant, une reproduction ou prenez rendez-vous pour une prise de mesures. 
              Nous sommes à votre écoute pour créer la pièce de vos rêves.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Forms - Takes 2 columns */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="order" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-8 bg-[#F6F2EC] p-1 rounded-lg">
                  <TabsTrigger 
                    value="order"
                    className="data-[state=active]:bg-[#314528] data-[state=active]:text-white rounded-md"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <Package className="h-4 w-4 mr-2" />
                    Commander
                  </TabsTrigger>
                  <TabsTrigger 
                    value="appointment"
                    className="data-[state=active]:bg-[#314528] data-[state=active]:text-white rounded-md"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Rendez-vous mesures
                  </TabsTrigger>
                </TabsList>

                {/* Order Form */}
                <TabsContent value="order">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 
                      className="mb-6" 
                      style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                    >
                      Commander un modèle
                    </h3>
                    
                    <form onSubmit={handleOrderSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="order-name">Nom complet</Label>
                          <Input
                            id="order-name"
                            type="text"
                            value={orderFormData.name}
                            onChange={(e) => setOrderFormData({ ...orderFormData, name: e.target.value })}
                            required
                            className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          />
                        </div>

                        <div>
                          <Label htmlFor="order-email">Email</Label>
                          <Input
                            id="order-email"
                            type="email"
                            value={orderFormData.email}
                            onChange={(e) => setOrderFormData({ ...orderFormData, email: e.target.value })}
                            required
                            className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="order-phone">Téléphone</Label>
                        <Input
                          id="order-phone"
                          type="tel"
                          value={orderFormData.phone}
                          onChange={(e) => setOrderFormData({ ...orderFormData, phone: e.target.value })}
                          required
                          className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                        />
                      </div>

                      <div>
                        <Label>Type de commande</Label>
                        <div className="flex gap-4 mt-2">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="modelType"
                              value="existing"
                              checked={orderFormData.modelType === "existing"}
                              onChange={(e) => setOrderFormData({ ...orderFormData, modelType: e.target.value })}
                              className="accent-[#314528]"
                            />
                            <span style={{ fontFamily: "var(--font-sans)" }}>Modèle existant</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="modelType"
                              value="reproduction"
                              checked={orderFormData.modelType === "reproduction"}
                              onChange={(e) => setOrderFormData({ ...orderFormData, modelType: e.target.value })}
                              className="accent-[#314528]"
                            />
                            <span style={{ fontFamily: "var(--font-sans)" }}>Reproduction ancien modèle</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="model-name">Nom du modèle</Label>
                        <Input
                          id="model-name"
                          type="text"
                          value={orderFormData.modelName}
                          onChange={(e) => setOrderFormData({ ...orderFormData, modelName: e.target.value })}
                          placeholder="Ex: Caftan Royal, Jellaba Élégance..."
                          className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                        />
                      </div>

                      <div>
                        <Label htmlFor="order-message">Détails de votre commande</Label>
                        <Textarea
                          id="order-message"
                          value={orderFormData.message}
                          onChange={(e) => setOrderFormData({ ...orderFormData, message: e.target.value })}
                          required
                          rows={6}
                          className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          placeholder="Parlez-nous de vos préférences (couleurs, tissus, broderies, etc.)"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-[#314528] hover:bg-[#314528]/90 text-white py-6 rounded-full shadow-md hover:shadow-lg transition-all"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        Envoyer la commande
                      </Button>
                    </form>
                  </motion.div>
                </TabsContent>

                {/* Appointment Form */}
                <TabsContent value="appointment">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h3 
                      className="mb-6" 
                      style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                    >
                      Prendre rendez-vous mesures
                    </h3>
                    
                    <form onSubmit={handleAppointmentSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="apt-name">Nom complet</Label>
                          <Input
                            id="apt-name"
                            type="text"
                            value={appointmentFormData.name}
                            onChange={(e) => setAppointmentFormData({ ...appointmentFormData, name: e.target.value })}
                            required
                            className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          />
                        </div>

                        <div>
                          <Label htmlFor="apt-email">Email</Label>
                          <Input
                            id="apt-email"
                            type="email"
                            value={appointmentFormData.email}
                            onChange={(e) => setAppointmentFormData({ ...appointmentFormData, email: e.target.value })}
                            required
                            className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="apt-phone">Téléphone</Label>
                        <Input
                          id="apt-phone"
                          type="tel"
                          value={appointmentFormData.phone}
                          onChange={(e) => setAppointmentFormData({ ...appointmentFormData, phone: e.target.value })}
                          required
                          className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="apt-date">Date préférée</Label>
                          <Input
                            id="apt-date"
                            type="date"
                            value={appointmentFormData.preferredDate}
                            onChange={(e) => setAppointmentFormData({ ...appointmentFormData, preferredDate: e.target.value })}
                            required
                            className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          />
                        </div>

                        <div>
                          <Label htmlFor="apt-time">Heure préférée</Label>
                          <Input
                            id="apt-time"
                            type="time"
                            value={appointmentFormData.preferredTime}
                            onChange={(e) => setAppointmentFormData({ ...appointmentFormData, preferredTime: e.target.value })}
                            required
                            className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="apt-message">Message (optionnel)</Label>
                        <Textarea
                          id="apt-message"
                          value={appointmentFormData.message}
                          onChange={(e) => setAppointmentFormData({ ...appointmentFormData, message: e.target.value })}
                          rows={4}
                          className="mt-2 bg-[#F6F2EC] border-transparent focus:border-[#314528]"
                          placeholder="Des précisions à nous communiquer ?"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-[#314528] hover:bg-[#314528]/90 text-white py-6 rounded-full shadow-md hover:shadow-lg transition-all"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        Réserver le rendez-vous
                      </Button>
                    </form>
                  </motion.div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Contact Info - Takes 1 column */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 
                  className="mb-6" 
                  style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
                >
                  Informations
                </h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: "#314528" }}
                    >
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 
                        className="mb-1" 
                        style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                      >
                        Email
                      </h4>
                      <p 
                        className="text-[#1C1C1C]/70 text-sm"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        khayatelier@gmail.com
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: "#314528" }}
                    >
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 
                        className="mb-1" 
                        style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                      >
                        WhatsApp / Téléphone
                      </h4>
                      <p 
                        className="text-[#1C1C1C]/70 text-sm"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        +33 7 43 65 10 28
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: "#314528" }}
                    >
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 
                        className="mb-1" 
                        style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                      >
                        Atelier
                      </h4>
                      <p 
                        className="text-[#1C1C1C]/70 text-sm"
                        style={{ fontFamily: "var(--font-sans)" }}
                      >
                        Casablanca, Maroc
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="mt-8 bg-gradient-to-br from-[#25D366]/10 to-[#25D366]/5 border-2 border-[#25D366] rounded-lg p-6 shadow-md">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageCircle className="h-8 w-8" style={{ color: "#25D366" }} />
                    <h4 
                      style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                    >
                      Commander via WhatsApp
                    </h4>
                  </div>
                  <p 
                    className="text-[#1C1C1C]/70 mb-4 text-sm"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    Commandez rapidement et directement via WhatsApp pour une réponse immédiate.
                  </p>
                  <Button
                    onClick={handleWhatsApp}
                    className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-full py-6 shadow-md hover:shadow-lg transition-all"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Commander via WhatsApp
                  </Button>
                </div>

                {/* Opening Hours */}
                <div className="mt-6 bg-white border border-[#314528]/10 rounded-lg p-6 shadow-sm">
                  <h4 
                    className="mb-4" 
                    style={{ fontFamily: "var(--font-sans)", color: "#314528" }}
                  >
                    Horaires
                  </h4>
                  <div 
                    className="space-y-2 text-sm text-[#1C1C1C]/70"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    <div className="flex justify-between">
                      <span>Lun - Ven</span>
                      <span>9h - 18h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Samedi</span>
                      <span>10h - 16h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dimanche</span>
                      <span>Fermé</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#314528] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 
              className="mb-6 text-white" 
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Créations sur mesure
            </h2>
            <p 
              className="mb-8 text-white/90"
              style={{ fontFamily: "var(--font-sans)", fontSize: "1.125rem", lineHeight: "1.8" }}
            >
              Chaque commande personnalisée nécessite 4 à 6 semaines de confection. 
              Nos artisans prennent le temps nécessaire pour créer une pièce parfaite qui vous ressemble.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}