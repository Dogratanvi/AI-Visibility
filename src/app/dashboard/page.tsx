"use client";

import React from "react";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ActionWidget } from "@/components/dashboard/ActionWidget";
import { Sparkles, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const sparklineData = Array.from({ length: 10 }, () => ({ value: Math.floor(Math.random() * 100) }));

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Top Dual Cards */}
      <div className="grid lg:grid-cols-2 gap-6">
        <MetricCard
          title="AI Search Visibility"
          subtitle="Scope: thedigitalscholar.com"
          glowColor="bg-accent/20"
          delay={0.1}
          metrics={[
            { label: "Overall Visibility", value: "84%", trend: "+12%" },
            { label: "Total Mentions", value: "1,240", trend: "+5%" },
            { label: "Cited Pages", value: "312", trend: "+18%" },
            { label: "ChatGPT Score", value: "92/100", subValue: "High Authority" },
            { label: "Google AI Overview", value: "78/100", subValue: "Medium Auth" },
            { label: "Gemini Score", value: "85/100", subValue: "High Auth", chartData: sparklineData }
          ]}
        />
        
        <MetricCard
          title="Traditional SEO"
          subtitle="Scope: Root Domain | US Desktop"
          glowColor="bg-primary/20"
          delay={0.2}
          metrics={[
            { label: "Authority Score", value: "45", subValue: "Semrush Rank 1.2M" },
            { label: "Organic Traffic", value: "12.5K", trend: "+8%" },
            { label: "Organic Keywords", value: "4,200", trend: "+2%" },
            { label: "Paid Keywords", value: "0", subValue: "Paid Traffic 0" },
            { label: "Ref. Domains", value: "850", trend: "+1.5%", subValue: "Backlinks 4.5K" }
          ]}
        />
      </div>

      {/* Actionable Grid */}
      <h3 className="text-xl font-semibold mt-8 mb-4">Optimization Tools</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ActionWidget
          delay={0.3}
          title="Position Tracking"
          description="Get daily updates on positions in Google's or Bing's top 100 organic and paid search results."
        />
        <ActionWidget
          delay={0.4}
          title="Site Audit"
          description="Detect issues related to crawlability, content, links and coding."
        />
        <ActionWidget
          delay={0.5}
          title="On Page SEO Checker"
          description="Collect ideas on strategy, content, backlinks and more to improve rankings."
        />
        <ActionWidget
          delay={0.6}
          title="Backlink Audit"
          description="Detoxify your backlink portfolio and strengthen your website rankings."
        />
        <ActionWidget
          delay={0.7}
          title="Organic Traffic Insights"
          description="Uncover 'not provided' keywords combining GA, GSC and tool data."
        />
        <ActionWidget
          delay={0.8}
          title="Link Building Tool"
          description="Uncover backlink opportunities in your niche."
        />
      </div>

      {/* Promo Banner */}
      <div className="mt-12 p-8 md:p-12 glass-panel rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between border border-accent/20">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/5 pointer-events-none" />
        
        <div className="relative z-10 md:max-w-xl mb-8 md:mb-0">
          <div className="flex items-center gap-2 text-accent font-semibold mb-4">
            <Sparkles className="w-5 h-5" /> Optimization Hub
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            You're optimizing for rankings — now optimize for visibility everywhere
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            See your SEO and AI search performance combined in one single source of truth.
          </p>
          <button className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
            Upgrade Plan <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* Placeholder Graphic for Banner */}
        <div className="relative z-10 w-full md:w-auto flex justify-end">
          <div className="w-64 h-64 bg-white/5 rounded-full blur-2xl absolute -right-10 -top-10" />
          <div className="w-48 h-48 bg-accent/20 rounded-full blur-2xl absolute right-10 top-10" />
        </div>
      </div>
    </div>
  );
}
