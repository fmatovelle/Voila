"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  shopifyUrl: string;
  index: number;
  isInView: boolean;
}

export default function ProductCard({ 
  name, 
  description, 
  price, 
  shopifyUrl, 
  index,
  isInView 
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <div className="relative aspect-[4/5] bg-gradient-to-br from-voila-yellow/30 to-voila-orange/30 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto bg-white/50 rounded-full flex items-center justify-center mb-4">
                <span className="text-6xl">🦴</span>
              </div>
              <p className="text-voila-text/40 font-display text-sm">Product Image</p>
            </div>
          </div>
          <div className="absolute inset-0 bg-voila-text/0 group-hover:bg-voila-text/10 transition-colors duration-300" />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-display font-bold text-voila-text mb-2">
            {name}
          </h3>
          <p className="text-voila-text/70 font-display text-sm mb-4">
            {description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-display font-bold text-voila-red">
              {price}
            </span>
            <motion.a
              href={shopifyUrl}
              className="flex items-center gap-2 text-voila-text hover:text-voila-red transition-colors duration-300 font-display text-sm font-semibold"
              whileHover={{ x: 5 }}
            >
              View <ExternalLink className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
