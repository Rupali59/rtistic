"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import {
  subtleFloat,
  gentlePulse,
  softGlow,
  gentleSlide,
  subtleRotate,
  breathingEffect,
  softBounce,
  gentleFade,
} from "@/lib/animations";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Work" },
    { id: "weddings", label: "Weddings" },
    { id: "corporate", label: "Corporate" },
    { id: "personal", label: "Personal Gifts" },
    { id: "events", label: "Events" },
  ];

  const portfolioItems = [
    {
      id: 1,
      image: "/images/art1.jpeg",
      title: "Elegant Wedding Invitations",
      category: "weddings",
      description:
        "Custom-designed wedding invitation suite with gold foil detailing",
      story:
        "Created for Priya & Rajesh's Mumbai wedding. The couple wanted something elegant yet traditional, so we incorporated gold foil with intricate mandala patterns. 200 invitations delivered in 3 weeks.",
      client: "Priya & Rajesh",
      price: "₹8,500",
      cta: "Order Similar",
    },
    {
      id: 2,
      image: "/images/art2.jpeg",
      title: "Corporate Gift Boxes",
      category: "corporate",
      description: "Premium corporate gift packaging for client appreciation",
      story:
        "Designed for Tata Group's Diwali client gifts. Each box contained premium items wrapped in custom-designed paper with the company logo. 500 boxes delivered across 5 cities.",
      client: "Tata Group",
      price: "₹12,000",
      cta: "Get Corporate Quote",
    },
    {
      id: 3,
      image: "/images/art3.jpeg",
      title: "Birthday Celebration Kit",
      category: "personal",
      description:
        "Personalized birthday celebration paper crafts and decorations",
      story:
        "Made for little Aarav's 5th birthday party. Custom superhero theme with personalized banners, party hats, and favor bags. The birthday boy was thrilled!",
      client: "Aarav's Family",
      price: "₹3,200",
      cta: "Create Birthday Magic",
    },
    {
      id: 4,
      image: "/images/art4.jpeg",
      title: "Festival Greeting Cards",
      category: "personal",
      description:
        "Handcrafted festival greeting cards with traditional motifs",
      story:
        "Custom Diwali cards for a family business. Each card featured traditional rangoli patterns with metallic accents. Sent to 150 clients and business partners.",
      client: "Patel Enterprises",
      price: "₹4,500",
      cta: "Design Festival Cards",
    },
    {
      id: 5,
      image: "/images/art5.jpeg",
      title: "Anniversary Memory Book",
      category: "personal",
      description: "Custom anniversary memory book with photo pockets",
      story:
        "Created for Mr. & Mrs. Sharma's 25th wedding anniversary. The book included photo pockets, handwritten notes, and custom illustrations of their journey together.",
      client: "Sharma Family",
      price: "₹6,800",
      cta: "Create Memory Book",
    },
    {
      id: 6,
      image: "/images/art6.jpeg",
      title: "Corporate Event Materials",
      category: "corporate",
      description: "Complete event branding and paper materials",
      story:
        "Full branding package for Infosys annual conference. Included welcome kits, name tags, program booklets, and branded stationery for 300 attendees.",
      client: "Infosys",
      price: "₹15,000",
      cta: "Plan Corporate Event",
    },
    {
      id: 7,
      image: "/images/art7.jpeg",
      title: "Bridal Shower Favors",
      category: "weddings",
      description: "Beautiful bridal shower favor boxes and tags",
      story:
        "Designed for Ananya's bridal shower. Each favor box contained handmade soaps wrapped in custom-designed paper with personalized thank you tags.",
      client: "Ananya's Bridal Shower",
      price: "₹2,800",
      cta: "Order Bridal Favors",
    },
    {
      id: 8,
      image: "/images/art8.jpeg",
      title: "Baby Shower Decorations",
      category: "events",
      description: "Adorable baby shower paper decorations and banners",
      story:
        "Created a complete nursery theme for Riya's baby shower. Included custom banners, centerpieces, and photo booth props. The mom-to-be was overjoyed!",
      client: "Riya's Baby Shower",
      price: "₹4,200",
      cta: "Design Baby Shower",
    },
    {
      id: 9,
      image: "/images/art9.jpeg",
      title: "Holiday Gift Wrapping",
      category: "personal",
      description: "Festive holiday gift wrapping and tags collection",
      story:
        "Custom Christmas wrapping service for a family of 20. Each gift was wrapped in unique designs with personalized tags. Made the holiday season extra special!",
      client: "Kumar Family",
      price: "₹3,500",
      cta: "Wrap Holiday Gifts",
    },
  ];

  const filteredItems =
    activeCategory === "all"
      ? portfolioItems
      : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-deep-plum">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gold-end mb-6"
            variants={subtleFloat}
            animate="animate"
          >
            Our <span className="gradient-text">Portfolio</span>
          </motion.h2>
          <motion.p
            className="text-xl text-ivory-white/90 max-w-3xl mx-auto"
            variants={gentleFade}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            Explore our collection of beautiful paper craft creations. Each
            piece is carefully crafted with love and attention to detail.
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {categories.map(category => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-gold-start text-ivory-white shadow-lg"
                  : "bg-ivory-white/10 text-ivory-white hover:bg-gold-start/20"
              }`}
              variants={softBounce}
              whileHover="hover"
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              variants={subtleFloat}
              animate="animate"
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-ivory-white shadow-xl card-hover">
                <div className="relative h-64 overflow-hidden">
                  <motion.div
                    variants={gentlePulse}
                    animate="animate"
                    className="h-full w-full"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.title} by RTistic - ${item.description} for ${item.client} in Mumbai`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </motion.div>

                  {/* Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-deep-plum/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6"
                    variants={gentleSlide}
                    initial="initial"
                    whileHover="animate"
                  >
                    <div className="text-ivory-white">
                      <h3 className="text-lg font-semibold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm opacity-90 mb-2">
                        {item.description}
                      </p>
                      <div className="text-xs opacity-80">
                        <div className="mb-1">Client: {item.client}</div>
                        <div className="font-semibold text-gold-start">
                          Price: {item.price}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-deep-plum group-hover:text-gold-start transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-xs bg-gold-start/20 text-gold-start px-3 py-1 rounded-full capitalize">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-charcoal-black/70 text-sm mb-3">
                    {item.description}
                  </p>
                  <div className="text-xs text-charcoal-black/60 mb-4">
                    <div className="mb-1">Client: {item.client}</div>
                    <div className="font-semibold text-gold-start">
                      Price: {item.price}
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="w-full bg-gold-start text-ivory-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gold-end transition-colors inline-block text-center"
                    aria-label={`${item.cta} for ${item.title}`}
                  >
                    {item.cta}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.h3
            className="text-2xl font-semibold text-gold-end mb-4"
            variants={subtleFloat}
            animate="animate"
          >
            Love What You See?
          </motion.h3>
          <motion.p
            className="text-ivory-white/90 mb-6"
            variants={gentleFade}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            Let&apos;s create something beautiful together for your special
            occasion.
          </motion.p>
          <motion.a
            href="#contact"
            className="btn-primary text-lg px-8 py-4 inline-block"
            aria-label="Start your custom paper craft project"
            variants={softBounce}
            whileHover="hover"
          >
            Start Your Project
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
