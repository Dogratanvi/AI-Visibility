"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

const competitors = [
  { name: "Semrush", seo: true, aiRank: false, sentiment: false },
  { name: "Ahrefs", seo: true, aiRank: false, sentiment: false },
  { name: "BrightEdge", seo: true, aiRank: true, sentiment: false },
  { name: "Perplexity", seo: false, aiRank: true, sentiment: false },
  { name: "AlsoAsked", seo: false, aiRank: false, sentiment: false },
  { name: "Rank Tracker", seo: true, aiRank: false, sentiment: false },
  { name: "AI Visibility", seo: true, aiRank: true, sentiment: true, highlight: true },
];

export function Competitors() {
  return (
    <section className="py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">The Competitive Landscape</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Traditional SEO tools miss the mark. See how we bridge the <span className="text-accent font-semibold">Unka Gap</span> for AI-first search.</p>
      </div>

      <div className="glass-panel rounded-3xl p-8 overflow-x-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-3xl pointer-events-none" />
        
        <table className="w-full text-left min-w-[600px] relative z-10">
          <thead>
            <tr className="border-b border-white/10">
              <th className="p-4 text-gray-400 font-medium">Platform</th>
              <th className="p-4 text-gray-400 font-medium text-center">Traditional SEO</th>
              <th className="p-4 text-gray-400 font-medium text-center">AI Ranking Hub</th>
              <th className="p-4 text-accent font-medium text-center">LLM Sentiment (The Unka Gap)</th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((comp, i) => (
              <motion.tr 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`border-b border-white/5 ${comp.highlight ? 'bg-primary/10' : ''}`}
              >
                <td className={`p-4 font-semibold ${comp.highlight ? 'text-primary text-lg' : 'text-gray-300'}`}>
                  {comp.name}
                </td>
                <td className="p-4 text-center">
                  {comp.seo ? <CheckCircle2 className="w-5 h-5 text-gray-400 mx-auto" /> : <XCircle className="w-5 h-5 text-gray-600 mx-auto" />}
                </td>
                <td className="p-4 text-center">
                  {comp.aiRank ? <CheckCircle2 className="w-5 h-5 text-gray-400 mx-auto" /> : <XCircle className="w-5 h-5 text-gray-600 mx-auto" />}
                </td>
                <td className="p-4 text-center">
                  {comp.sentiment ? (
                    <CheckCircle2 className="w-6 h-6 text-accent mx-auto filter drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-gray-600 mx-auto" />
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
