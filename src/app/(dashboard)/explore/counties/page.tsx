"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MapPin, AlertTriangle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import CountyGrid from "@/components/explore/CountyGrid";
import type { CountyData } from "@/types";

const flagColors = ["#C8A951", "#D62828", "#006400"];

export default function CountiesPage() {
  const [counties, setCounties] = useState<CountyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchCounties = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/data/counties");
        if (!res.ok) throw new Error("Failed to fetch counties");
        const data: CountyData[] = await res.json();
        if (!cancelled) setCounties(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load counties");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchCounties();
    return () => { cancelled = true; };
  }, []);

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

      {error ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-red-500/5 border border-red-500/10"
          )}
        >
          <AlertTriangle className="w-14 h-14 text-red-400/40 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-red-300/60 mb-2">Failed to load counties</h3>
          <p className="text-white/30 text-sm">{error}</p>
        </motion.div>
      ) : loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#C8A951] animate-spin" />
        </div>
      ) : counties.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <MapPin className="w-14 h-14 text-white/10 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white/60 mb-2">No counties found</h3>
          <p className="text-white/30 text-sm">County data is currently unavailable.</p>
        </motion.div>
      ) : (
        <CountyGrid counties={counties} />
      )}
    </div>
  );
}
