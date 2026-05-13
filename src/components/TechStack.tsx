"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Database, Cpu, Server } from "lucide-react";

export function TechStack() {
  return (
    <section className="py-20 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Scale & Speed</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">A modern architecture separating a lightning-fast frontend from a heavy-lifting AI backend.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Frontend */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
          <div className="flex items-center gap-4 mb-8 relative z-10">
            <div className="p-3 bg-primary/20 text-primary rounded-lg">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Frontend Experience</h3>
          </div>
          
          <ul className="space-y-4 relative z-10">
            {[
              { name: "React 18 + Next.js", desc: "SSR for flawless SEO" },
              { name: "TailwindCSS", desc: "Dynamic, utility-first styling" },
              { name: "Recharts / D3.js", desc: "Interactive data visualization" },
              { name: "React Query", desc: "Intelligent API state management" }
            ].map((item, i) => (
              <li key={i} className="flex flex-col">
                <span className="text-white font-medium">{item.name}</span>
                <span className="text-gray-500 text-sm">{item.desc}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Backend */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-3xl rounded-full" />
          <div className="flex items-center gap-4 mb-8 relative z-10">
            <div className="p-3 bg-accent/20 text-accent rounded-lg">
              <Server className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Backend Powerhouse</h3>
          </div>
          
          <ul className="space-y-4 relative z-10">
            {[
              { name: "Node.js + Express", desc: "High-performance REST API" },
              { name: "FastAPI (Python)", desc: "Dedicated ML & AI task processing" },
              { name: "PostgreSQL + Redis", desc: "Persistent storage and fast caching" },
              { name: "Supabase", desc: "Authentication and realtime DB" }
            ].map((item, i) => (
              <li key={i} className="flex flex-col">
                <span className="text-white font-medium">{item.name}</span>
                <span className="text-gray-500 text-sm">{item.desc}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
