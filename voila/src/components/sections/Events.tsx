"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Events() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="events"
      className="py-24 md:py-32 bg-voila-text text-white"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg text-white/70 font-inter max-w-2xl mx-auto">
            Join us for exclusive gatherings celebrating design, creativity, and community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {siteData.events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 hover:border-voila-yellow transition-colors duration-300"
            >
              <div className="relative aspect-video bg-gradient-to-br from-voila-yellow/30 to-voila-red/30">
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-6xl font-playfair text-white/20">
                    VOILÀ
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-voila-yellow text-voila-text px-4 py-2 rounded-full font-inter text-sm font-semibold">
                  Upcoming
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
                  {event.title}
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-white/80 font-inter">
                    <Calendar className="w-5 h-5 text-voila-yellow" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80 font-inter">
                    <Clock className="w-5 h-5 text-voila-yellow" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80 font-inter">
                    <MapPin className="w-5 h-5 text-voila-yellow" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <p className="text-white/70 font-inter leading-relaxed mb-6">
                  {event.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-6 py-3 bg-voila-yellow text-voila-text font-inter rounded-full hover:bg-voila-yellow/90 transition-colors duration-300"
                >
                  Reserve Your Spot
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
