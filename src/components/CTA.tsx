"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 relative z-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden glass-panel border border-primary/30 p-12 text-center max-w-4xl mx-auto"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Dominate AI Search?
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Join the elite marketing teams who are already securing their brand's future in the LLM era. Start your free trial today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <button className="px-8 py-4 bg-white text-black rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors shadow-xl">
              Get Started for Free <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 glass-panel text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Talk to Sales
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
