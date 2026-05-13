"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search, Activity, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-20 pb-32 flex flex-col items-center justify-center text-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8"
      >
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-gray-300">Next-Gen Search Intelligence</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
      >
        AI Visibility <br />
        <span className="text-gradient">Optimization & Ranking</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10"
      >
        Dominate the AI-first search landscape. Track, analyze, and optimize your presence across LLMs and traditional search engines from a single command center.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10"
      >
        <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]">
          Start Optimizing <ArrowRight className="w-5 h-5" />
        </button>
        <button className="px-8 py-4 glass-panel text-white rounded-lg font-semibold hover:bg-white/10 transition-all">
          View Demo
        </button>
      </motion.div>

      {/* Floating Pills */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] glass-panel px-4 py-2 rounded-full flex items-center gap-2"
        >
          <Search className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium">ChatGPT Search</span>
        </motion.div>
        
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 right-[15%] glass-panel px-4 py-2 rounded-full flex items-center gap-2"
        >
          <Activity className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium">Rank #1 in Perplexity</span>
        </motion.div>
      </div>
    </section>
  );
}
