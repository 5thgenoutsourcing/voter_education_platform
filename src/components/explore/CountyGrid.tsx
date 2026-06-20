"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, MapPin, Users, Vote, Building2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn, formatNumber } from "@/lib/utils";
import type { CountyData } from "@/types";

interface CountyGridProps {
  counties: CountyData[];
}

export default function CountyGrid({ counties }: CountyGridProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredCounties = useMemo(() => {
    if (!search) return counties;
    const q = search.toLowerCase();
    return counties.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.capital?.toLowerCase().includes(q) ||
        c.governor?.toLowerCase().includes(q)
    );
  }, [search, counties]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C8A951]/60" />
        <input
          type="text"
          placeholder="Search counties by name, capital, or governor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={cn(
            "w-full pl-12 pr-4 py-3.5 rounded-xl text-white placeholder:text-white/30 text-sm",
            "bg-white/[0.05] border border-white/[0.08]",
            "focus:outline-none focus:border-[#C8A951]/50 focus:ring-1 focus:ring-[#C8A951]/30",
            "transition-all duration-300"
          )}
        />
      </div>

      {filteredCounties.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <MapPin className="w-14 h-14 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No counties match your search.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredCounties.map((county, index) => (
              <motion.button
                key={county.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push(`/explore/counties/${county.slug}`)}
                className={cn(
                  "w-full text-left p-5 rounded-2xl transition-all duration-300",
                  "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
                  "hover:border-[#C8A951]/30 hover:bg-white/[0.05]",
                  "shadow-2xl shadow-black/20"
                )}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="w-4 h-4 text-[#C8A951] shrink-0" />
                  <h3 className="text-white font-bold text-base leading-tight">
                    {county.name}
                  </h3>
                </div>

                {county.capital && (
                  <div className="flex items-center gap-1.5 mb-3 text-white/40 text-xs">
                    <MapPin className="w-3 h-3" />
                    Capital: {county.capital}
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  {county.population && (
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <Users className="w-3.5 h-3.5" />
                      <span>Pop: {formatNumber(county.population)}</span>
                    </div>
                  )}
                  {county.registeredVoters && (
                    <div className="flex items-center gap-2 text-xs text-white/50">
                      <Vote className="w-3.5 h-3.5" />
                      <span>Voters: {formatNumber(county.registeredVoters)}</span>
                    </div>
                  )}
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
