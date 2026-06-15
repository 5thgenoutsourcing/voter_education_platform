"use client";

import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import CountyGrid from "@/components/explore/CountyGrid";

const flagColors = ["#C8A951", "#D62828", "#006400"];

export default function CountiesPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-4">
          {flagColors.map((color, i) => (
            <motion.div
              key={i}
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="h-1 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">47 Counties of Kenya</h1>
        <p className="text-white/40">
          Explore all 47 counties — discover demographics, leadership, registered voters, and devolved governance structures.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "p-5 rounded-2xl flex items-center gap-4",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
        )}
      >
        <div className="w-12 h-12 rounded-xl bg-[#C8A951]/10 border border-[#C8A951]/20 flex items-center justify-center shrink-0">
          <MapPin className="w-6 h-6 text-[#C8A951]" />
        </div>
        <div>
          <p className="text-white/70 text-sm font-medium">
            Constitution of Kenya, First Schedule &mdash; Article 6
          </p>
          <p className="text-white/40 text-xs">
            Kenya is divided into 47 counties, each with a county government consisting of a County Assembly and a County Executive.
          </p>
        </div>
      </motion.div>

      <CountyGrid />
    </div>
  );
}
