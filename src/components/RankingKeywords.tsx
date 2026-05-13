"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";

const keywords = [
  // Primary
  { term: "AI SEO Software", type: "Primary", rank: 1, volume: "12.5K", trend: "+14%" },
  { term: "LLM Optimization", type: "Primary", rank: 2, volume: "8.2K", trend: "+25%" },
  { term: "AI Search Visibility", type: "Primary", rank: 1, volume: "5.4K", trend: "+42%" },
  { term: "Generative Engine Optimization", type: "Primary", rank: 3, volume: "4.1K", trend: "+18%" },
  { term: "ChatGPT SEO", type: "Primary", rank: 2, volume: "15.8K", trend: "+8%" },
  // Long-tail
  { term: "how to rank higher on perplexity ai", type: "Long-tail", rank: 1, volume: "1.2K", trend: "+55%" },
  { term: "best ai search optimization tools 2026", type: "Long-tail", rank: 4, volume: "800", trend: "+12%" },
  { term: "optimize website for claude search", type: "Long-tail", rank: 2, volume: "650", trend: "+30%" },
  { term: "ai visibility vs traditional seo", type: "Long-tail", rank: 1, volume: "1.5K", trend: "+20%" },
  { term: "tracking ai search rankings software", type: "Long-tail", rank: 3, volume: "950", trend: "+15%" },
  // LSI
  { term: "Search Intent AI", type: "LSI", rank: 2, volume: "3.2K", trend: "+5%" },
  { term: "Semantic SEO", type: "LSI", rank: 5, volume: "6.8K", trend: "-2%" },
  { term: "Content Retrieval", type: "LSI", rank: 3, volume: "2.1K", trend: "+10%" },
  { term: "Knowledge Graph", type: "LSI", rank: 4, volume: "4.5K", trend: "+4%" },
  { term: "Entity Optimization", type: "LSI", rank: 2, volume: "5.6K", trend: "+11%" },
];

export function RankingKeywords() {
  return (
    <section className="py-20 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ranking Keywords Hub</h2>
          <p className="text-gray-400 max-w-2xl">Monitor your Primary, Long-tail, and LSI keywords across all major AI engines.</p>
        </div>
        <button className="text-primary hover:text-white flex items-center gap-2 mt-4 md:mt-0 transition-colors">
          View Full Report <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="p-4 text-sm font-semibold text-gray-300">Keyword</th>
                <th className="p-4 text-sm font-semibold text-gray-300">Type</th>
                <th className="p-4 text-sm font-semibold text-gray-300">Avg AI Rank</th>
                <th className="p-4 text-sm font-semibold text-gray-300">Search Vol</th>
                <th className="p-4 text-sm font-semibold text-gray-300">30d Trend</th>
              </tr>
            </thead>
            <tbody>
              {keywords.map((kw, i) => (
                <motion.tr 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="p-4 font-medium text-white">{kw.term}</td>
                  <td className="p-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs ${
                      kw.type === 'Primary' ? 'bg-blue-500/20 text-blue-400' :
                      kw.type === 'Long-tail' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {kw.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-white">
                      <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                        {kw.rank}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-400 text-sm">{kw.volume}</td>
                  <td className="p-4">
                    <span className={`flex items-center gap-1 text-sm ${kw.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {kw.trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : null}
                      {kw.trend}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
