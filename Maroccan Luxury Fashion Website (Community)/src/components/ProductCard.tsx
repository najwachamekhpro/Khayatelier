import { motion } from "motion/react";
import { Button } from "./ui/button";

interface ProductCardProps {
  name: string;
  image: string;
  onOrder: () => void;
  index?: number;
}

export function ProductCard({ name, image, onOrder, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 bg-white">
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        
        <div className="p-6 bg-[#F6F2EC]">
          <h3 
            className="mb-4 text-center" 
            style={{ fontFamily: "var(--font-serif)", color: "#314528" }}
          >
            {name}
          </h3>
          <Button
            onClick={onOrder}
            className="w-full bg-[#314528] hover:bg-[#314528]/90 text-white rounded-full py-6 transition-all"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Commander ce modèle
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
