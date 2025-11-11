"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { siteData } from "@/data/siteData";

export default function Collaborations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="collaborations"
      className="py-24 md:py-32 bg-gradient-to-b from-voila-yellow/10 to-voila-white"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-voila-text mb-4">
            Our Partners
          </h2>
          <p className="text-lg text-voila-text/70 font-inter max-w-2xl mx-auto">
            We collaborate with talented artisans and innovative brands who share our passion for exceptional design
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {siteData.collaborations.map((collab, index) => (
            <motion.div
              key={collab.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 aspect-square flex items-center justify-center border border-gray-100 hover:border-voila-yellow">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-voila-yellow/30 to-voila-red/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-playfair font-bold text-voila-text">
                      {collab.name.charAt(0)}
                    </span>
                  </div>
                  <p className="text-sm font-inter text-voila-text/70 group-hover:text-voila-text transition-colors duration-300">
                    {collab.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-voila-text/70 font-inter mb-6">
            Interested in collaborating with us?
          </p>
          <a href="#contact" className="inline-block px-8 py-4 bg-voila-red text-white font-inter rounded-full hover:bg-voila-red/90 transition-colors duration-300">
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
