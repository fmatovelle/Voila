"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-voila-cream"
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
            Get in Touch
          </h2>
          <p className="text-lg text-voila-text/70 font-display max-w-2xl mx-auto">
            Have questions? Want to visit? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-display font-semibold text-voila-text mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-voila-yellow/30 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-voila-yellow focus:border-transparent transition-all duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-display font-semibold text-voila-text mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-voila-yellow/30 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-voila-yellow focus:border-transparent transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-display font-semibold text-voila-text mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-voila-yellow/30 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-voila-yellow focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell us about your pup..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-4 bg-voila-red text-white font-display font-semibold rounded-full hover:bg-voila-red/90 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Send Message <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-voila-yellow/20 to-voila-orange/10 rounded-2xl p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-voila-yellow rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-voila-text" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-voila-text mb-1">
                    Email
                  </h3>
                  
                  <a href={`mailto:${siteData.brand.email}`}
                    className="text-voila-text/70 hover:text-voila-red transition-colors duration-300 font-display"
                  >
                    {siteData.brand.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-voila-yellow rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-voila-text" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-voila-text mb-1">
                    Phone
                  </h3>
                  
                  <a href={`tel:${siteData.brand.phone}`}
                    className="text-voila-text/70 hover:text-voila-red transition-colors duration-300 font-display"
                  >
                    {siteData.brand.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-voila-yellow rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-voila-text" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-voila-text mb-1">
                    Location
                  </h3>
                  <p className="text-voila-text/70 font-display">
                    {siteData.brand.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="aspect-video rounded-2xl bg-gradient-to-br from-voila-yellow/40 to-voila-orange/40 flex items-center justify-center shadow-lg">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-voila-red/40 mx-auto mb-2" />
                <p className="text-voila-text/50 font-display text-sm font-semibold">
                  Visit us in Barcelona
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
