"use client";

import React from "react";
import { motion } from "framer-motion";

const apis = [
  { name: "OpenAI", color: "bg-green-500", desc: "ChatGPT Search Insights" },
  { name: "Anthropic", color: "bg-orange-500", desc: "Claude Retrieval Metrics" },
  { name: "Perplexity", color: "bg-cyan-500", desc: "Direct Answer Rankings" },
  { name: "Google Search Console", color: "bg-blue-500", desc: "Traditional SERP Data" },
  { name: "Bing", color: "bg-teal-500", desc: "Copilot/Bing AI Rankings" },
  { name: "SerpAPI", color: "bg-indigo-500", desc: "Aggregated Search Parsing" },
  { name: "Ahrefs", color: "bg-red-500", desc: "Backlink & Authority Sync" },
  { name: "Custom LLMs", color: "bg-purple-500", desc: "Enterprise RAG Tracking" },
];

export function ApiEcosystem() {
  return (
    <section className="py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Integrated API Ecosystem</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">We connect to 8 powerful APIs to aggregate the most accurate AI visibility data in real-time.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {apis.map((api, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 100, delay: index * 0.1 }}
            className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-all cursor-default"
          >
            <div className={`w-12 h-12 rounded-full mb-4 ${api.color} flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform`}>
              {api.name[0]}
            </div>
            <h3 className="font-semibold text-white mb-2">{api.name}</h3>
            <p className="text-xs text-gray-400">{api.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
