"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Users, MapPin, ChevronDown, Building2, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { counties as countiesData } from "@/lib/data/counties";
import { pollingStations } from "@/lib/data/polling-stations";

interface Representative {
  position: string;
  name: string;
  party: string;
  icon: string;
  color: string;
}

export default function WhoRepresentsMePage() {
  const [selectedCounty, setSelectedCounty] = useState("");
  const [selectedConstituency, setSelectedConstituency] = useState("");
  const [selectedWard, setSelectedWard] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const constituencies = useMemo(() => {
    if (!selectedCounty) return [];
    const countyStations = pollingStations.filter((s) => s.county === selectedCounty);
    return [...new Set(countyStations.map((s) => s.constituency))].sort();
  }, [selectedCounty]);

  const wards = useMemo(() => {
    if (!selectedConstituency) return [];
    const constituencyStations = pollingStations.filter(
      (s) => s.constituency === selectedConstituency
    );
    return [...new Set(constituencyStations.map((s) => s.ward))].sort();
  }, [selectedConstituency]);

  const countyData = useMemo(
    () => countiesData.find((c) => c.name === selectedCounty),
    [selectedCounty]
  );

  const handleSubmit = () => {
    if (selectedCounty) {
      setSubmitted(true);
    }
  };

  const representatives: Representative[] = countyData
    ? [
        {
          position: "Governor",
          name: countyData.governor || "Not available",
          party: "",
          icon: "🏛️",
          color: "#3B82F6",
        },
        {
          position: "Senator",
          name: countyData.senator || "Not available",
          party: "",
          icon: "📜",
          color: "#FBBF24",
        },
        {
          position: "Women Representative",
          name: countyData.womenRep || "Not available",
          party: "",
          icon: "👩‍⚖️",
          color: "#22C55E",
        },
        {
          position: "Member of Parliament",
          name: `MP for ${selectedConstituency || "your constituency"}`,
          party: "Multiple candidates contesting",
          icon: "🏠",
          color: "#D4A574",
        },
        {
          position: "Member of County Assembly",
          name: `MCA for ${selectedWard || "your ward"}`,
          party: "Multiple candidates contesting",
          icon: "📍",
          color: "#EC4899",
        },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Who Represents Me?</h1>
        <p className="text-white/40">
          Enter your county, constituency, and ward to discover your current elected representatives.
        </p>
      </div>

      <div className={cn(
        "p-6 rounded-2xl",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div className="relative">
            <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">
              County
            </label>
            <select
              value={selectedCounty}
              onChange={(e) => {
                setSelectedCounty(e.target.value);
                setSelectedConstituency("");
                setSelectedWard("");
                setSubmitted(false);
              }}
              className={cn(
                "w-full pl-4 pr-10 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 transition-all"
              )}
            >
              <option value="" className="bg-[#1a1a2e]">Select your county...</option>
              {countiesData.map((c) => (
                <option key={c.id} value={c.name} className="bg-[#1a1a2e]">
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-white/30 pointer-events-none" />
          </div>

          <div className="relative">
            <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">
              Constituency
            </label>
            <select
              value={selectedConstituency}
              onChange={(e) => {
                setSelectedConstituency(e.target.value);
                setSelectedWard("");
                setSubmitted(false);
              }}
              disabled={!selectedCounty}
              className={cn(
                "w-full pl-4 pr-10 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 transition-all",
                !selectedCounty && "opacity-40 cursor-not-allowed"
              )}
            >
              <option value="" className="bg-[#1a1a2e]">Select constituency...</option>
              {constituencies.map((c) => (
                <option key={c} value={c} className="bg-[#1a1a2e]">{c}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-white/30 pointer-events-none" />
          </div>

          <div className="relative">
            <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">
              Ward
            </label>
            <select
              value={selectedWard}
              onChange={(e) => {
                setSelectedWard(e.target.value);
                setSubmitted(false);
              }}
              disabled={!selectedConstituency}
              className={cn(
                "w-full pl-4 pr-10 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 transition-all",
                !selectedConstituency && "opacity-40 cursor-not-allowed"
              )}
            >
              <option value="" className="bg-[#1a1a2e]">Select ward...</option>
              {wards.map((w) => (
                <option key={w} value={w} className="bg-[#1a1a2e]">{w}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-white/30 pointer-events-none" />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selectedCounty}
          className={cn(
            "w-full py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors",
            selectedCounty
              ? "bg-[#C8A951] text-black hover:bg-[#D4B55D]"
              : "bg-white/[0.05] text-white/20 cursor-not-allowed"
          )}
        >
          <Search className="w-4 h-4" />
          Find My Representatives
        </button>
      </div>

      <AnimatePresence>
        {!submitted && !selectedCounty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              "p-12 text-center rounded-2xl",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
            )}
          >
            <Users className="w-16 h-16 text-white/10 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white/60 mb-2">
              Enter your details to discover your representatives
            </h3>
            <p className="text-white/30 text-sm max-w-md mx-auto">
              Select your county, constituency, and ward above to see your Governor, Senator, MP, Women Representative, and MCA.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {submitted && countyData && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className={cn(
              "p-4 rounded-xl",
              "backdrop-blur-2xl bg-[#C8A951]/5 border border-[#C8A951]/20"
            )}>
              <p className="text-[#C8A951] text-sm font-medium">
                {countyData.name} County
                {selectedConstituency ? ` · ${selectedConstituency} Constituency` : ""}
                {selectedWard ? ` · ${selectedWard} Ward` : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {representatives.map((rep, i) => (
                <motion.div
                  key={rep.position}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "p-5 rounded-2xl transition-all duration-300",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
                    "hover:border-white/[0.15] shadow-2xl"
                  )}
                  style={{ borderTopWidth: "3px", borderTopColor: rep.color }}
                >
                  <div className="text-2xl mb-3">{rep.icon}</div>
                  <h3
                    className="text-xs font-semibold uppercase tracking-wider mb-2"
                    style={{ color: rep.color }}
                  >
                    {rep.position}
                  </h3>
                  <p className="text-white font-semibold text-sm leading-tight mb-1">
                    {rep.name}
                  </p>
                  {rep.party && (
                    <p className="text-white/30 text-xs">{rep.party}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
