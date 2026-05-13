"use client";

import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";

export function ActionWidget({
  title,
  description,
  buttonText = "Set up",
  delay = 0,
}: {
  title: string;
  description: string;
  buttonText?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-5 rounded-2xl flex flex-col justify-between group hover:bg-white/5 transition-colors border border-white/5 hover:border-primary/30"
    >
      <div>
        <h4 className="font-semibold text-white mb-2 flex items-center justify-between">
          {title}
          <Info className="w-4 h-4 text-gray-500 cursor-help opacity-0 group-hover:opacity-100 transition-opacity" />
        </h4>
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          {description}
        </p>
      </div>
      
      <button className="w-full py-2 bg-primary/20 hover:bg-primary/30 text-primary font-medium rounded-lg transition-colors border border-primary/20">
        {buttonText}
      </button>
    </motion.div>
  );
}
