"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "motion/react";
import { Search, Flag, BadgeCheck, AlertTriangle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import PartyCard from "@/components/explore/PartyCard";
import type { PartyData } from "@/types";

export default function PartiesPage() {
  const [search, setSearch] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [parties, setParties] = useState<PartyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchParties = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        const res = await fetch(`/api/data/parties?${params}`);
        if (!res.ok) throw new Error("Failed to fetch parties");
        const data: PartyData[] = await res.json();
        if (!cancelled) setParties(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load parties");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchParties();
    return () => { cancelled = true; };
  }, [search]);

  const filteredParties = useMemo(() => {
    let results = parties;
    if (verifiedOnly) {
      results = results.filter((p) => p.verified);
    }
    return results;
  }, [parties, verifiedOnly]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Political Parties</h1>
        <p className="text-white/40">
          Browse Kenya&apos;s registered political parties, their slogans, candidate counts, and follower bases.
        </p>
      </div>

      <div className={cn(
        "p-5 rounded-2xl space-y-4",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C8A951]/60" />
            <input
              type="text"
              placeholder="Search parties by name or slogan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={cn(
                "w-full pl-12 pr-4 py-3 rounded-xl text-white text-sm placeholder:text-white/30",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 focus:ring-1 focus:ring-[#C8A951]/30",
                "transition-all duration-300"
              )}
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setVerifiedOnly(!verifiedOnly)}
            className={cn(
              "px-5 py-3 rounded-xl text-sm font-medium flex items-center gap-2 shrink-0 transition-all",
              verifiedOnly
                ? "bg-[#C8A951]/10 border border-[#C8A951]/30 text-[#C8A951]"
                : "bg-white/[0.05] border border-white/[0.08] text-white/60 hover:text-white/80"
            )}
          >
            <BadgeCheck className="w-4 h-4" />
            Verified Only
          </motion.button>
        </div>
      </div>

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
          <h3 className="text-lg font-semibold text-red-300/60 mb-2">Failed to load parties</h3>
          <p className="text-white/30 text-sm">{error}</p>
        </motion.div>
      ) : loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#C8A951] animate-spin" />
        </div>
      ) : (
        <>
          <p className="text-white/30 text-sm">
            Showing {filteredParties.length} of {parties.length} parties
          </p>

          {filteredParties.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-12 text-center rounded-2xl",
                "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
              )}
            >
              <Flag className="w-14 h-14 text-white/10 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white/60 mb-2">No parties found</h3>
              <p className="text-white/30 text-sm">Try adjusting your search or filter criteria.</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredParties.map((party, index) => (
                <motion.div
                  key={party.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <PartyCard party={party} />
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
