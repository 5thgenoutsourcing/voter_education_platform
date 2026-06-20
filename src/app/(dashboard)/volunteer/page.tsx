"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  MapPin,
  Users,
  ArrowUpRight,
  Star,
  Shield,
  Search,
  Clock,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { counties } from "@/lib/data/counties";

interface VolunteerOpportunity {
  id: string;
  title: string;
  organization: string;
  location: string;
  county: string;
  date: string;
  description: string;
  featured?: boolean;
  url: string | null;
}

function SkeletonCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "p-5 rounded-2xl animate-pulse",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <div className="h-5 w-3/4 bg-white/[0.06] rounded mb-4" />
          <div className="space-y-2 mb-4">
            <div className="h-3 w-1/2 bg-white/[0.04] rounded" />
            <div className="h-3 w-2/5 bg-white/[0.04] rounded" />
            <div className="h-3 w-1/3 bg-white/[0.04] rounded" />
          </div>
          <div className="space-y-1 mb-5">
            <div className="h-3 w-full bg-white/[0.03] rounded" />
            <div className="h-3 w-4/5 bg-white/[0.03] rounded" />
          </div>
          <div className="h-9 w-24 bg-white/[0.06] rounded-xl" />
        </div>
      ))}
    </div>
  );
}

export default function VolunteerPage() {
  const [opportunities, setOpportunities] = useState<VolunteerOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterCounty, setFilterCounty] = useState("All Counties");

  useEffect(() => {
    async function fetchOpportunities() {
      try {
        setLoading(true);
        setError(null);
        const url = filterCounty === "All Counties"
          ? "/api/volunteer"
          : `/api/volunteer?county=${encodeURIComponent(filterCounty)}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to load opportunities");
        const data = await res.json();
        const mapped = data.map((o: VolunteerOpportunity) => ({
          ...o,
          description: o.description || "",
          url: o.url || null,
        }));
        setOpportunities(mapped);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load volunteer opportunities");
      } finally {
        setLoading(false);
      }
    }
    fetchOpportunities();
  }, [filterCounty]);

  const filtered = useMemo(() => {
    if (filterCounty === "All Counties") return opportunities;
    return opportunities.filter(
      (o) =>
        o.location?.includes(filterCounty) ||
        o.location === "Multiple Counties" ||
        o.location === "Remote / Online" ||
        o.county?.toLowerCase() === filterCounty.toLowerCase()
    );
  }, [opportunities, filterCounty]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Volunteer Opportunities</h1>
        <p className="text-white/40">
          Contribute to Kenya&apos;s democracy. Find volunteer roles with civil society, IEBC, and community organisations.
        </p>
      </div>

      <div className={cn(
        "p-5 rounded-2xl",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <select
          value={filterCounty}
          onChange={(e) => setFilterCounty(e.target.value)}
          className={cn(
            "px-4 py-2.5 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
            "bg-white/[0.05] border border-white/[0.08]",
            "focus:outline-none focus:border-[#C8A951]/50 transition-all"
          )}
        >
          <option value="All Counties" className="bg-[#1a1a2e]">All Counties</option>
          {counties.map((c) => (
            <option key={c.id} value={c.name} className="bg-[#1a1a2e]">{c.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <SkeletonCards />
      ) : error ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-red-500/5 border border-red-500/20"
          )}
        >
          <p className="text-red-400 font-medium mb-2">Failed to load opportunities</p>
          <p className="text-white/40 text-sm mb-4">{error}</p>
          <button
            onClick={() => setFilterCounty("All Counties")}
            className="px-4 py-2 rounded-xl text-sm bg-white/[0.05] border border-white/[0.1] text-white/60 hover:bg-white/[0.08] transition-colors"
          >
            Retry
          </button>
        </motion.div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <Users className="w-14 h-14 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">
            No volunteer opportunities found.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((opp, i) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className={cn(
                "p-5 rounded-2xl transition-all duration-300 relative overflow-hidden",
                "backdrop-blur-2xl bg-white/[0.03] border shadow-2xl",
                opp.featured
                  ? "border-[#C8A951]/40 shadow-[0_0_25px_rgba(200,169,81,0.12)]"
                  : "border-white/[0.08] hover:border-white/[0.15]"
              )}
            >
              {opp.featured && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20">
                  <Star className="w-3 h-3 text-[#C8A951]" />
                  <span className="text-[#C8A951] text-[10px] font-medium">Featured</span>
                </div>
              )}

              <h3 className="text-white font-bold text-base mb-3 pr-24">
                {opp.title}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  {opp.organization}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {opp.location}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  {opp.date}
                </div>
              </div>

              <p className="text-white/50 text-sm leading-relaxed mb-5">
                {opp.description}
              </p>

              {opp.url ? (
                <a
                  href={opp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium",
                    "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
                  )}
                >
                  Sign Up <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium",
                    "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.1] text-white/50",
                    "hover:bg-white/[0.08] transition-colors"
                  )}
                >
                  Contact for Details
                </button>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
