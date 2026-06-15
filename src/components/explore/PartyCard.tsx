"use client";

import { motion } from "motion/react";
import { Flag, Users, Heart, BadgeCheck } from "lucide-react";
import { formatNumber, cn } from "@/lib/utils";
import type { PartyData } from "@/types";

const partyColors: Record<string, string> = {
  uda: "#FBBF24",
  odm: "#F97316",
  jubilee: "#EF4444",
  wiper: "#3B82F6",
  anc: "#22C55E",
  "ford-kenya": "#8B5CF6",
  kanu: "#EC4899",
  "dap-k": "#06B6D4",
  "chama-cha-kazi": "#F59E0B",
  "agano-party": "#84CC16",
  "maendeleo-chap-chap": "#14B8A6",
  safina: "#6366F1",
};

interface PartyCardProps {
  party: PartyData;
}

export default function PartyCard({ party }: PartyCardProps) {
  const accentColor = partyColors[party.slug] || "#C8A951";

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className={cn(
        "p-5 rounded-2xl transition-all duration-300 overflow-hidden relative",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
        "hover:border-white/[0.15] shadow-2xl shadow-black/20",
        "hover:shadow-[0_0_25px_rgba(200,169,81,0.12)]"
      )}
      style={{ borderLeftWidth: "4px", borderLeftColor: accentColor }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-xl shrink-0 flex items-center justify-center border border-white/10"
          style={{ backgroundColor: `${accentColor}15` }}
        >
          {party.logoUrl ? (
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ color: accentColor }}>
              {party.name.charAt(0)}
            </div>
          ) : (
            <Flag className="w-6 h-6" style={{ color: accentColor }} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-bold text-white leading-tight truncate">
              {party.name}
            </h3>
            {party.verified && (
              <BadgeCheck className="w-4 h-4 text-[#C8A951] shrink-0" />
            )}
          </div>

          {party.slogan && (
            <p className="text-white/40 text-sm italic mb-3 line-clamp-1">
              &ldquo;{party.slogan}&rdquo;
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
              <Users className="w-3.5 h-3.5" />
              {formatNumber(party.candidateCount)} candidates
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
              <Heart className="w-3.5 h-3.5" />
              {formatNumber(party.followerCount)} followers
            </span>
          </div>
        </div>
      </div>

      <div
        className="absolute top-0 right-0 w-20 h-20 rounded-bl-[100%] opacity-10"
        style={{ backgroundColor: accentColor }}
      />
    </motion.div>
  );
}
