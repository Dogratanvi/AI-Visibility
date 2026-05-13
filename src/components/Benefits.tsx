"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Shield, Globe, Clock, BarChart, Smartphone } from "lucide-react";

const benefits = [
  { icon: <Zap className="w-6 h-6" />, title: "Instant Indexing Insights", desc: "Know the moment an LLM has processed and recommended your new content." },
  { icon: <Shield className="w-6 h-6" />, title: "Brand Protection", desc: "Monitor for AI hallucinations or negative sentiment associated with your brand." },
  { icon: <Globe className="w-6 h-6" />, title: "Global Reach", desc: "Track AI search visibility across different languages and geographic regions." },
  { icon: <Clock className="w-6 h-6" />, title: "Real-time Alerts", desc: "Get notified immediately when your core keywords drop in AI engine rankings." },
  { icon: <BarChart className="w-6 h-6" />, title: "Actionable ROI", desc: "Connect AI visibility metrics directly to traffic and revenue outcomes." },
  { icon: <Smartphone className="w-6 h-6" />, title: "Cross-Device Tracking", desc: "Understand how voice search and mobile AI assistants retrieve your data." },
];

export function Benefits() {
  return (
    <section className="py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose AI Visibility?</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Stop flying blind. Gain the insights you need to turn AI search engines into your biggest traffic drivers.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((benefit, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl glass-panel hover:bg-white/5 transition-colors border border-white/5 hover:border-primary/30 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
              {benefit.icon}
            </div>
            <h3 className="font-semibold text-white mb-2 text-lg">{benefit.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{benefit.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
