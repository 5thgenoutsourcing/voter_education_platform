"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, ChevronDown, MapPinHouse, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StationData, CountyData } from "@/types";

interface StationsResponse {
  data: StationData[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export default function StationFinder() {
  const [search, setSearch] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [selectedConstituency, setSelectedConstituency] = useState("");
  const [selectedWard, setSelectedWard] = useState("");

  const [counties, setCounties] = useState<CountyData[]>([]);
  const [stations, setStations] = useState<StationData[]>([]);
  const [stationsLoading, setStationsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchCounties = async () => {
      try {
        const res = await fetch("/api/data/counties");
        if (!res.ok) throw new Error("Failed to fetch counties");
        const data: CountyData[] = await res.json();
        if (!cancelled) setCounties(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load counties");
        }
      }
    };
    fetchCounties();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchStations = async () => {
      setStationsLoading(true);
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (selectedCounty) params.set("county", selectedCounty);
        if (selectedConstituency) params.set("constituency", selectedConstituency);
        if (selectedWard) params.set("ward", selectedWard);
        params.set("limit", "200");

        const res = await fetch(`/api/data/stations?${params}`);
        if (!res.ok) throw new Error("Failed to fetch stations");
        const json: StationsResponse = await res.json();
        if (!cancelled) setStations(json.data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load stations");
        }
      } finally {
        if (!cancelled) setStationsLoading(false);
      }
    };
    fetchStations();
    return () => { cancelled = true; };
  }, [search, selectedCounty, selectedConstituency, selectedWard]);

  const constituencies = useMemo(() => {
    if (!selectedCounty) return [];
    const countyStations = stations.filter(
      (s) => s.county?.toLowerCase() === selectedCounty.toLowerCase()
    );
    return [...new Set(countyStations.map((s) => s.constituency))].sort();
  }, [selectedCounty, stations]);

  const wards = useMemo(() => {
    if (!selectedConstituency) return [];
    const constituencyStations = stations.filter(
      (s) => s.constituency?.toLowerCase() === selectedConstituency.toLowerCase()
    );
    return [...new Set(constituencyStations.map((s) => s.ward))].sort();
  }, [selectedConstituency, stations]);

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "p-5 rounded-2xl space-y-4",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
        )}
      >
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C8A951]/60" />
          <input
            type="text"
            placeholder="Search by station name, ward, or constituency..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              "w-full pl-12 pr-4 py-3 rounded-xl text-white placeholder:text-white/30",
              "bg-white/[0.05] border border-white/[0.08]",
              "focus:outline-none focus:border-[#C8A951]/50 focus:ring-1 focus:ring-[#C8A951]/30",
              "transition-all duration-300 text-sm"
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <select
              value={selectedCounty}
              onChange={(e) => {
                setSelectedCounty(e.target.value);
                setSelectedConstituency("");
                setSelectedWard("");
              }}
              className={cn(
                "w-full px-4 py-2.5 rounded-xl text-white/80 text-sm appearance-none",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 cursor-pointer",
                "transition-all duration-300"
              )}
            >
              <option value="" className="bg-[#1a1a2e]">All Counties</option>
              {counties.map((c) => (
                <option key={c.id} value={c.name} className="bg-[#1a1a2e]">
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedConstituency}
              onChange={(e) => {
                setSelectedConstituency(e.target.value);
                setSelectedWard("");
              }}
              disabled={!selectedCounty}
              className={cn(
                "w-full px-4 py-2.5 rounded-xl text-white/80 text-sm appearance-none",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 cursor-pointer",
                "transition-all duration-300",
                !selectedCounty && "opacity-40 cursor-not-allowed"
              )}
            >
              <option value="" className="bg-[#1a1a2e]">All Constituencies</option>
              {constituencies.map((c) => (
                <option key={c} value={c} className="bg-[#1a1a2e]">
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedWard}
              onChange={(e) => setSelectedWard(e.target.value)}
              disabled={!selectedConstituency}
              className={cn(
                "w-full px-4 py-2.5 rounded-xl text-white/80 text-sm appearance-none",
                "bg-white/[0.05] border border-white/[0.08]",
                "focus:outline-none focus:border-[#C8A951]/50 cursor-pointer",
                "transition-all duration-300",
                !selectedConstituency && "opacity-40 cursor-not-allowed"
              )}
            >
              <option value="" className="bg-[#1a1a2e]">All Wards</option>
              {wards.map((w) => (
                <option key={w} value={w} className="bg-[#1a1a2e]">
                  {w}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="max-h-[600px] overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {error ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-12 text-center rounded-2xl",
              "backdrop-blur-2xl bg-red-500/5 border border-red-500/10"
            )}
          >
            <AlertTriangle className="w-16 h-16 text-red-400/40 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-300/60 mb-2">Failed to load stations</h3>
            <p className="text-white/30 text-sm">{error}</p>
          </motion.div>
        ) : stationsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={cn(
                  "p-5 rounded-xl animate-pulse",
                  "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.06]"
                )}
              >
                <div className="h-5 bg-white/[0.05] rounded w-3/4 mb-3" />
                <div className="h-4 bg-white/[0.03] rounded w-1/2 mb-2" />
                <div className="h-3 bg-white/[0.02] rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : stations.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-12 text-center rounded-2xl",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
            )}
          >
            <MapPinHouse className="w-16 h-16 text-white/10 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white/60 mb-2">
              No stations found
            </h3>
            <p className="text-white/30 text-sm max-w-md mx-auto">
              Try adjusting your search terms or filters to find polling stations in your area.
            </p>
          </motion.div>
        ) : (
          <AnimatePresence>
            {stations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className={cn(
                  "p-5 rounded-xl transition-all duration-300",
                  "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
                  "hover:border-white/[0.15] hover:bg-white/[0.05]"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#C8A951]/10 border border-[#C8A951]/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#C8A951]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold mb-1.5">
                      {station.name}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/40">
                      <span>{station.ward}</span>
                      <span className="text-white/20">·</span>
                      <span>{station.constituency}</span>
                      <span className="text-white/20">·</span>
                      <span>{station.county}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
