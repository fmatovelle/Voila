"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Heart } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-voila-red text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-2xl font-display font-bold mb-2">
              {siteData.brand.name}
            </h3>
            <p className="text-white/80 font-display">
              {siteData.brand.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center gap-6"
          >
            <motion.a
              href={siteData.brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-voila-yellow hover:text-voila-text transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </motion.a>

            <motion.a
              href={siteData.brand.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-voila-yellow hover:text-voila-text transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
          </motion.div>

          <div className="w-full max-w-md h-px bg-white/20" />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center space-y-2"
          >
            <p className="text-white/70 font-display text-sm flex items-center justify-center gap-2">
              © {currentYear} {siteData.brand.name}. All rights reserved.
            </p>
            <p className="text-white/50 font-display text-xs flex items-center justify-center gap-1">
              Made with <Heart className="w-3 h-3 text-voila-yellow fill-voila-yellow" /> for dog lovers in Barcelona
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
