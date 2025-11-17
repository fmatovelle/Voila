"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Shop() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="shop"
      className="py-24 md:py-32 bg-gradient-to-b from-voila-cream to-voila-yellow/20"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-voila-red mb-4">
            Our Products
          </h2>
          <p className="text-lg text-voila-text/70 font-display max-w-2xl mx-auto">
            Premium treats, accessories, and experiences for your beloved pup
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteData.products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <div className="relative aspect-[4/5] bg-gradient-to-br from-voila-yellow/30 to-voila-orange/30 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl">🦴</span>
                  </div>
                  <div className="absolute inset-0 bg-voila-text/0 group-hover:bg-voila-text/10 transition-colors duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-voila-text mb-2">
                    {product.name}
                  </h3>
                  <p className="text-voila-text/70 font-display text-sm mb-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-display font-bold text-voila-red">
                      {product.price}
                    </span>
                    <motion.a
                      href={product.shopifyUrl}
                      className="flex items-center gap-2 text-voila-text hover:text-voila-red transition-colors duration-300 font-display text-sm"
                      whileHover={{ x: 5 }}
                    >
                      View <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href={siteData.brand.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-voila-red text-white font-display font-semibold rounded-full hover:bg-voila-red/90 transition-colors duration-300"
          >
            View Full Collection
          </a>
        </motion.div>
      </div>
    </section>
  );
}
