"use client";

import React from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

type MetricItem = {
  label: string;
  value: string | number;
  trend?: string;
  subValue?: string;
  chartData?: any[];
};

export function MetricCard({
  title,
  subtitle,
  metrics,
  delay = 0,
  glowColor = "bg-primary/10"
}: {
  title: string;
  subtitle?: string;
  metrics: MetricItem[];
  delay?: number;
  glowColor?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col h-full"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${glowColor} blur-3xl rounded-full pointer-events-none`} />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            {title}
            <Info className="w-4 h-4 text-gray-500 cursor-help" />
          </h3>
          {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 flex-1 relative z-10">
        {metrics.map((m, i) => (
          <div key={i} className="flex flex-col">
            <span className="text-sm text-gray-400 mb-1 flex items-center justify-between">
              {m.label}
              <Info className="w-3 h-3 text-gray-600 cursor-help" />
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl md:text-3xl font-bold text-white">{m.value}</span>
              {m.trend && (
                <span className={`text-xs font-medium ${m.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                  {m.trend}
                </span>
              )}
            </div>
            {m.subValue && <span className="text-xs text-gray-500 mt-1">{m.subValue}</span>}
            
            {/* Optional Sparkline */}
            {m.chartData && (
              <div className="h-8 mt-2 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={m.chartData}>
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
