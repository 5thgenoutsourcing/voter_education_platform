"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import PositionCard from "@/components/education/PositionCard";
import { cn } from "@/lib/utils";
import type { Position } from "@/types";

function SkeletonCard() {
  return (
    <div
      className={cn(
        "p-6 animate-pulse",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
      )}
    >
      <div className="h-6 w-2/3 bg-white/[0.06] rounded mb-2" />
      <div className="h-4 w-1/3 bg-white/[0.04] rounded mb-1" />
      <div className="h-4 w-1/2 bg-white/[0.04] rounded" />
    </div>
  );
}

export default function PositionsPage() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchPositions() {
      try {
        const res = await fetch("/api/data/positions");
        if (!res.ok) {
          throw new Error(`Failed to fetch positions (${res.status})`);
        }
        const data = await res.json();
        if (!cancelled) {
          setPositions(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load positions",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchPositions();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <div>
        <h2 className="text-3xl font-bold text-white">
          Electoral Positions in Kenya
        </h2>
        <p className="text-white/50 mt-2">
          Kenya&apos;s 2027 General Election features 6 ballot papers covering
          1,882 elective positions. Learn about each position below.
        </p>
      </div>

      {error && (
        <div
          className={cn(
            "text-center py-8 px-6 rounded-2xl",
            "bg-[#D62828]/10 border border-[#D62828]/20",
          )}
        >
          <p className="text-[#D62828] text-sm font-medium mb-2">
            Could not load positions data
          </p>
          <p className="text-white/40 text-xs">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : positions.length === 0 && !error ? (
        <div
          className={cn(
            "text-center py-20",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
          )}
        >
          <p className="text-white/40">No positions data available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {positions.map((position, i) => (
            <motion.div
              key={position.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <PositionCard position={position} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
