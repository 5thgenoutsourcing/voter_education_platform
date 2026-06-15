"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Search, ArrowLeftRight, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import CandidateCard from "@/components/explore/CandidateCard";
import { counties } from "@/lib/data/counties";
import type { CandidateData } from "@/types";

const mockCandidates: CandidateData[] = [
  { id: "c-001", name: "Dr. William Ruto", slug: "william-ruto", position: "President", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Uasin Gishu", verified: true, bio: "Fifth President of Kenya, championing the Bottom-Up Economic Transformation Agenda (BETA).", manifesto: "Bottom-Up Economic Transformation Agenda — focusing on agriculture, MSMEs, housing, healthcare, and digital economy." },
  { id: "c-002", name: "Raila Odinga", slug: "raila-odinga", position: "President", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Kisumu", verified: true, bio: "Former Prime Minister of Kenya and veteran opposition leader. AU High Representative for Infrastructure.", manifesto: "Azimio La Umoja — One Kenya Coalition: economic justice, social protection, anti-corruption, and constitutional reforms." },
  { id: "c-003", name: "Johnson Sakaja", slug: "johnson-sakaja", position: "Governor", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Nairobi City", verified: true, bio: "Current Governor of Nairobi City County. Former Senator for Nairobi.", manifesto: "Making Nairobi a city of order, dignity, and opportunity through structured governance." },
  { id: "c-004", name: "Gladys Wanga", slug: "gladys-wanga", position: "Governor", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Homa Bay", verified: true, bio: "Governor of Homa Bay County. Former Women Representative for Homa Bay.", manifesto: "Transforming Homa Bay through agribusiness, infrastructure, and youth empowerment." },
  { id: "c-005", name: "Edwin Sifuna", slug: "edwin-sifuna", position: "Senator", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Nairobi City", verified: true, bio: "Senator for Nairobi City County and ODM Secretary-General." },
  { id: "c-006", name: "Susan Kihika", slug: "susan-kihika", position: "Governor", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Nakuru", verified: true, bio: "Governor of Nakuru County. Former Senator for Nakuru." },
  { id: "c-007", name: "Esther Passaris", slug: "esther-passaris", position: "Women Representative", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Nairobi City", verified: true, bio: "Women Representative for Nairobi City County. Social entrepreneur and activist." },
  { id: "c-008", name: "Anne Waiguru", slug: "anne-waiguru", position: "Governor", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Kirinyaga", verified: true, bio: "Governor of Kirinyaga County. Former Cabinet Secretary for Devolution." },
  { id: "c-009", name: "Anyang' Nyong'o", slug: "anyang-nyongo", position: "Governor", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Kisumu", verified: true, bio: "Governor of Kisumu County. Former Senator and Minister. Academic and author." },
  { id: "c-010", name: "Wavinya Ndeti", slug: "wavinya-ndeti", position: "Governor", partyId: "wiper", party: { id: "wiper", name: "Wiper Democratic Movement", slug: "wiper", candidateCount: 1800, followerCount: 1240000, verified: true }, county: "Machakos", verified: true, bio: "Governor of Machakos County. Former MP and Assistant Minister." },
  { id: "c-011", name: "Kanini Kega", slug: "kanini-kega", position: "Member of Parliament", partyId: "jubilee", party: { id: "jubilee", name: "Jubilee Party", slug: "jubilee", candidateCount: 3200, followerCount: 1870000, verified: true }, county: "Nyeri", constituency: "Kieni", verified: true },
  { id: "c-012", name: "Kimani Ichung'wah", slug: "kimani-ichungwah", position: "Member of Parliament", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Kiambu", constituency: "Kikuyu", verified: true, bio: "MP for Kikuyu and Leader of Majority in the National Assembly." },
  { id: "c-013", name: "Sabina Chege", slug: "sabina-chege", position: "Member of Parliament", partyId: "jubilee", party: { id: "jubilee", name: "Jubilee Party", slug: "jubilee", candidateCount: 3200, followerCount: 1870000, verified: true }, county: "Murang'a", constituency: "Women Rep", verified: true },
  { id: "c-014", name: "Cecily Mbarire", slug: "cecily-mbarire", position: "Governor", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Embu", verified: true, bio: "Governor of Embu County. Former Nominated Senator." },
  { id: "c-015", name: "Okiya Omtatah", slug: "okiya-omtatah", position: "Senator", partyId: "nopeu", party: { id: "nopeu", name: "National Ordinary People Empowerment Union", slug: "nopeu", candidateCount: 85, followerCount: 61000, verified: true }, county: "Busia", verified: true, bio: "Senator for Busia County. Renowned rights activist and public interest litigator." },
  { id: "c-016", name: "Millicent Omanga", slug: "millicent-omanga", position: "Women Representative", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Nairobi City", verified: true },
];

const positions = ["All Positions", "President", "Governor", "Senator", "Women Representative", "Member of Parliament", "Member of County Assembly"];

const partyFilters = ["All Parties", "UDA", "ODM", "Jubilee", "Wiper", "FORD-Kenya", "Independent"];

export default function CandidatesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [positionFilter, setPositionFilter] = useState("All Positions");
  const [countyFilter, setCountyFilter] = useState("All Counties");
  const [partyFilter, setPartyFilter] = useState("All Parties");
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);
  const [loading] = useState(false);

  const filteredCandidates = useMemo(() => {
    let results = mockCandidates;
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.position.toLowerCase().includes(q) ||
          c.party?.name.toLowerCase().includes(q) ||
          c.county?.toLowerCase().includes(q)
      );
    }
    if (positionFilter !== "All Positions") {
      results = results.filter((c) => c.position === positionFilter);
    }
    if (countyFilter !== "All Counties") {
      results = results.filter((c) => c.county === countyFilter);
    }
    if (partyFilter !== "All Parties") {
      if (partyFilter === "Independent") {
        results = results.filter((c) => !c.party);
      } else {
        results = results.filter((c) => c.party?.name === partyFilter);
      }
    }
    return results;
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

      {loading ? (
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
      ) : filteredCandidates.length === 0 ? (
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
            Showing {filteredCandidates.length} candidate{filteredCandidates.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCandidates.map((candidate) => (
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
