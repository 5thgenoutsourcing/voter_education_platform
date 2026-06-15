"use client";

import { motion } from "motion/react";
import { User, MapPin, Building2, BadgeCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { CandidateData } from "@/types";

interface CandidateCardProps {
  candidate: CandidateData;
  onSelect?: (candidate: CandidateData) => void;
  selected?: boolean;
}

export default function CandidateCard({ candidate, onSelect, selected = false }: CandidateCardProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onSelect) {
      onSelect(candidate);
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "w-full text-left p-5 rounded-2xl transition-all duration-300",
        "backdrop-blur-2xl bg-white/[0.03] border",
        selected
          ? "border-[#C8A951]/60 shadow-[0_0_25px_rgba(200,169,81,0.2)]"
          : "border-white/[0.08] hover:border-[#C8A951]/40 hover:shadow-[0_0_20px_rgba(200,169,81,0.12)]",
        "shadow-2xl shadow-black/20"
      )}
    >
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          {candidate.photoUrl ? (
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10">
              <div className="w-full h-full bg-gradient-to-br from-[#C8A951]/30 to-[#1D3557]/50 flex items-center justify-center">
                <User className="w-6 h-6 text-white/40" />
              </div>
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C8A951]/20 to-[#1D3557]/40 border-2 border-white/10 flex items-center justify-center">
              <User className="w-6 h-6 text-[#C8A951]/60" />
            </div>
          )}
          {candidate.verified && (
            <BadgeCheck className="absolute -bottom-1 -right-1 w-5 h-5 text-[#C8A951] drop-shadow-lg" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white mb-1.5 leading-tight">
            {candidate.name}
          </h3>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20 text-[#C8A951] text-xs font-medium">
              {candidate.position}
            </span>
            {candidate.party && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-white/60 text-xs">
                <Building2 className="w-3 h-3" />
                {candidate.party.name}
              </span>
            )}
          </div>

          {(candidate.county || candidate.constituency) && (
            <div className="flex items-center gap-1.5 text-white/40 text-xs">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {[candidate.county, candidate.constituency, candidate.ward].filter(Boolean).join(" · ")}
              </span>
            </div>
          )}
        </div>
      </div>

      {candidate.bio && (
        <p className="mt-3 text-white/50 text-sm leading-relaxed line-clamp-2">
          {candidate.bio}
        </p>
      )}
    </motion.button>
  );
}
