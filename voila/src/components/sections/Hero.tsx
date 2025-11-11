"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-voila-yellow/20 via-voila-white to-voila-red/10"
    >
      <motion.div
        className="absolute inset-0 opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-voila-yellow rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-voila-red rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="w-32 h-32 mx-auto mb-6 bg-voila-text rounded-full flex items-center justify-center">
            <span className="text-4xl font-playfair font-bold text-white">V</span>
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-voila-text mb-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {siteData.brand.name}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl lg:text-3xl font-playfair italic text-voila-text/80 mb-12"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {siteData.brand.tagline}
        </motion.p>

        <motion.a
          href="#about"
          className="inline-block"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="px-8 py-4 bg-voila-red text-white font-inter rounded-full hover:bg-voila-red/90 transition-colors duration-300 inline-flex items-center gap-2">
            Discover Our Story
            <ChevronDown className="w-5 h-5" />
          </span>
        </motion.a>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-voila-text/50" />
      </motion.div>
    </section>
  );
}
