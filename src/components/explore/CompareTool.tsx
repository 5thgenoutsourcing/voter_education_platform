"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, Plus, ArrowLeftRight, User, Building2, GraduationCap, ScrollText, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import CandidateCard from "./CandidateCard";
import type { CandidateData } from "@/types";

interface CompareToolProps {
  candidates: CandidateData[];
  preselected?: CandidateData[];
}

export default function CompareTool({ candidates, preselected = [] }: CompareToolProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    preselected.slice(0, 4).map((c) => c.id)
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedCandidates = useMemo(
    () => candidates.filter((c) => selectedIds.includes(c.id)),
    [candidates, selectedIds]
  );

  const addCandidate = (candidate: CandidateData) => {
    if (selectedIds.length >= 4) return;
    if (!selectedIds.includes(candidate.id)) {
      setSelectedIds([...selectedIds, candidate.id]);
    }
    setSearchOpen(false);
    setSearchQuery("");
  };

  const removeCandidate = (id: string) => {
    setSelectedIds(selectedIds.filter((i) => i !== id));
  };

  const filteredSearch = useMemo(() => {
    if (!searchQuery) return candidates.filter((c) => !selectedIds.includes(c.id));
    const q = searchQuery.toLowerCase();
    return candidates.filter(
      (c) =>
        !selectedIds.includes(c.id) &&
        (c.name.toLowerCase().includes(q) ||
          c.position.toLowerCase().includes(q) ||
          c.party?.name.toLowerCase().includes(q) ||
          c.county?.toLowerCase().includes(q))
    );
  }, [searchQuery, candidates, selectedIds]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <ArrowLeftRight className="w-5 h-5 text-[#C8A951]" />
        <h3 className="text-lg font-semibold text-white">Compare Candidates</h3>
        {selectedIds.length > 0 && (
          <button
            onClick={() => setSelectedIds([])}
            className="text-xs text-white/40 hover:text-white/70 transition-colors ml-auto"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {selectedCandidates.map((candidate) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative"
            >
              <button
                onClick={() => removeCandidate(candidate.id)}
                className="absolute top-3 right-3 z-10 w-6 h-6 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center hover:bg-red-500/40 transition-colors"
              >
                <X className="w-3 h-3 text-red-400" />
              </button>
              <CandidateCard candidate={candidate} />
            </motion.div>
          ))}
        </AnimatePresence>

        {selectedIds.length < 4 && (
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className={cn(
              "flex flex-col items-center justify-center gap-3 p-8 rounded-2xl min-h-[140px]",
              "backdrop-blur-2xl bg-white/[0.02] border border-dashed border-white/[0.12]",
              "hover:border-[#C8A951]/30 hover:bg-white/[0.04] transition-all duration-300"
            )}
          >
            <Plus className="w-8 h-8 text-white/20" />
            <span className="text-white/30 text-sm">Add candidate</span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className={cn(
              "p-5 rounded-2xl space-y-4",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
            )}>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="text"
                  placeholder="Search candidates by name, position, party, or county..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={cn(
                    "w-full pl-10 pr-4 py-2.5 rounded-xl text-white text-sm",
                    "bg-white/[0.05] border border-white/[0.08]",
                    "focus:outline-none focus:border-[#C8A951]/50",
                    "transition-all duration-200"
                  )}
                />
              </div>
              <div className="max-h-[300px] overflow-y-auto space-y-2">
                {filteredSearch.slice(0, 20).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => addCandidate(c)}
                    className={cn(
                      "w-full text-left p-3 rounded-xl flex items-center gap-3",
                      "backdrop-blur-2xl bg-white/[0.02] border border-white/[0.06]",
                      "hover:bg-white/[0.05] hover:border-[#C8A951]/20",
                      "transition-all duration-200"
                    )}
                  >
                    <User className="w-4 h-4 text-white/30 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-white font-medium truncate">{c.name}</div>
                      <div className="text-xs text-white/40 truncate">
                        {c.position}{c.party ? ` · ${c.party.name}` : ""}
                      </div>
                    </div>
                    <Plus className="w-4 h-4 text-[#C8A951] shrink-0" />
                  </button>
                ))}
                {filteredSearch.length === 0 && (
                  <p className="text-center text-white/30 text-sm py-4">No candidates found</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedCandidates.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "overflow-x-auto rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
          )}
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left p-4 text-white/40 font-medium text-xs uppercase tracking-wider">
                  Attribute
                </th>
                {selectedCandidates.map((c) => (
                  <th key={c.id} className="text-left p-4 text-white font-semibold">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> Position
                  </span>
                </td>
                {selectedCandidates.map((c) => (
                  <td key={c.id} className="p-4 text-white/80">{c.position}</td>
                ))}
              </tr>
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> Party
                  </span>
                </td>
                {selectedCandidates.map((c) => (
                  <td key={c.id} className="p-4 text-white/80">
                    {c.party?.name || "Independent"}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> County/Region
                  </span>
                </td>
                {selectedCandidates.map((c) => (
                  <td key={c.id} className="p-4 text-white/80">
                    {[c.county, c.constituency, c.ward].filter(Boolean).join(" · ") || "National"}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <ScrollText className="w-3.5 h-3.5" /> Manifesto
                  </span>
                </td>
                {selectedCandidates.map((c) => (
                  <td key={c.id} className="p-4 text-white/80">
                    {c.manifesto || "Not published"}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-white/[0.02] transition-colors">
                <td className="p-4 text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> Bio
                  </span>
                </td>
                {selectedCandidates.map((c) => (
                  <td key={c.id} className="p-4 text-white/80">
                    {c.bio || "No biography available"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
}
