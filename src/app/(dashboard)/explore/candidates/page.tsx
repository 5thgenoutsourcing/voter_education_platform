"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, ArrowLeftRight, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import CandidateCard from "@/components/explore/CandidateCard";
import { counties } from "@/lib/data/counties";
import type { CandidateData } from "@/types";

const positions = ["All Positions", "President", "Governor", "Senator", "Women Representative", "Member of Parliament", "Member of County Assembly"];

const partyFilters = ["All Parties", "UDA", "ODM", "Jubilee", "Wiper", "FORD-Kenya", "Independent"];

const partySlugMap: Record<string, string> = {
  UDA: "uda",
  ODM: "odm",
  Jubilee: "jubilee",
  Wiper: "wiper",
  "FORD-Kenya": "ford-kenya",
};

export default function CandidatesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [positionFilter, setPositionFilter] = useState("All Positions");
  const [countyFilter, setCountyFilter] = useState("All Counties");
  const [partyFilter, setPartyFilter] = useState("All Parties");
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [candidates, setCandidates] = useState<CandidateData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchCandidates = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (positionFilter !== "All Positions") params.set("position", positionFilter);
        if (countyFilter !== "All Counties") params.set("county", countyFilter);
        if (partyFilter !== "All Parties" && partyFilter !== "Independent") {
          params.set("party", partySlugMap[partyFilter] || partyFilter.toLowerCase());
        }

        const res = await fetch(`/api/data/candidates?${params}`);
        if (!res.ok) throw new Error("Failed to fetch candidates");
        const data: CandidateData[] = await res.json();

        if (!cancelled) {
          let results = data;
          if (partyFilter === "Independent") {
            results = results.filter((c) => !c.party);
          }
          setCandidates(results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load candidates");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchCandidates();
    return () => { cancelled = true; };
  }, [search, positionFilter, countyFilter, partyFilter]);

  const toggleCompare = (candidate: CandidateData) => {
    setSelectedForCompare((prev) =>
      prev.includes(candidate.id)
        ? prev.filter((id) => id !== candidate.id)
        : prev.length < 4
        ? [...prev, candidate.id]
        : prev
    );
  };

  const handleCompare = () => {
    if (selectedForCompare.length >= 2) {
      const params = selectedForCompare.join(",");
      router.push(`/explore/candidates/compare?ids=${params}`);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Candidates Explorer</h1>
        <p className="text-white/40">
          Browse and compare candidates for all six elective positions across Kenya&apos;s 47 counties.
        </p>
      </div>

      <div className={cn(
        "p-5 rounded-2xl space-y-4",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C8A951]/60" />
          <input
            type="text"
            placeholder="Search candidates by name, position, party, or county..."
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

        <div className="flex flex-wrap gap-3">
          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className={cn(
              "px-4 py-2 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
              "bg-white/[0.05] border border-white/[0.08]",
              "focus:outline-none focus:border-[#C8A951]/50 transition-all"
            )}
          >
            {positions.map((p) => (
              <option key={p} value={p} className="bg-[#1a1a2e]">{p}</option>
            ))}
          </select>

          <select
            value={countyFilter}
            onChange={(e) => setCountyFilter(e.target.value)}
            className={cn(
              "px-4 py-2 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
              "bg-white/[0.05] border border-white/[0.08]",
              "focus:outline-none focus:border-[#C8A951]/50 transition-all"
            )}
          >
            <option value="All Counties" className="bg-[#1a1a2e]">All Counties</option>
            {counties.map((c) => (
              <option key={c.id} value={c.name} className="bg-[#1a1a2e]">{c.name}</option>
            ))}
          </select>

          <select
            value={partyFilter}
            onChange={(e) => setPartyFilter(e.target.value)}
            className={cn(
              "px-4 py-2 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
              "bg-white/[0.05] border border-white/[0.08]",
              "focus:outline-none focus:border-[#C8A951]/50 transition-all"
            )}
          >
            {partyFilters.map((p) => (
              <option key={p} value={p} className="bg-[#1a1a2e]">{p}</option>
            ))}
          </select>

          {selectedForCompare.length >= 2 && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={handleCompare}
              className={cn(
                "ml-auto px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2",
                "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
              )}
            >
              <ArrowLeftRight className="w-4 h-4" />
              Compare ({selectedForCompare.length})
            </motion.button>
          )}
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
          <h3 className="text-lg font-semibold text-red-300/60 mb-2">Failed to load candidates</h3>
          <p className="text-white/30 text-sm">{error}</p>
        </motion.div>
      ) : loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className={cn(
                "p-6 rounded-2xl animate-pulse",
                "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.06]"
              )}
            >
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-full bg-white/[0.05]" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 bg-white/[0.05] rounded w-3/4" />
                  <div className="h-4 bg-white/[0.03] rounded w-1/2" />
                  <div className="h-3 bg-white/[0.03] rounded w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : candidates.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <Search className="w-14 h-14 text-white/10 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white/60 mb-2">No candidates found</h3>
          <p className="text-white/30 text-sm">Try adjusting your search or filter criteria.</p>
        </motion.div>
      ) : (
        <>
          <p className="text-white/30 text-sm">
            Showing {candidates.length} candidate{candidates.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                selected={selectedForCompare.includes(candidate.id)}
                onSelect={toggleCompare}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
