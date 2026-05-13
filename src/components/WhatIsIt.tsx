"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, BarChart2, Crosshair } from "lucide-react";

const features = [
  {
    icon: <Target className="w-8 h-8 text-primary" />,
    title: "AI Search Optimization",
    description: "Ensure your brand is recommended by top LLMs like ChatGPT, Claude, and Gemini by optimizing for their unique retrieval algorithms."
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-accent" />,
    title: "Ranking Hub",
    description: "A centralized dashboard to monitor your visibility scores across AI engines and traditional search simultaneously."
  },
  {
    icon: <Crosshair className="w-8 h-8 text-green-400" />,
    title: "Competitor Intelligence",
    description: "Discover exactly what AI engines are saying about your competitors and identify the content gaps you need to fill."
  }
];

export function WhatIsIt() {
  return (
    <section className="py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What is AI Visibility?</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">The ultimate platform to control your narrative in the era of generative AI search.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-panel p-8 rounded-2xl hover:bg-white/10 transition-colors"
          >
            <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
            <p className="text-gray-400 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
