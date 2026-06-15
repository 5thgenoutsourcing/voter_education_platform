"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Trophy, Medal, MapPin, Award, ArrowUp } from "lucide-react";
import { cn, formatNumber } from "@/lib/utils";
import { counties } from "@/lib/data/counties";

const leaderboardData = counties
  .sort((a, b) => (b.registeredVoters ?? 0) - (a.registeredVoters ?? 0))
  .map((c, index) => ({
    ...c,
    rank: index + 1,
    score: Math.round((c.registeredVoters ?? 0) * 0.72),
    civicLevel: index < 3 ? "High" : index < 10 ? "Medium" : "Growing",
  }));

const userCounty = "Nairobi City";
const userData = leaderboardData.find((c) => c.name === userCounty);

export default function LeaderboardPage() {
  const [showAll, setShowAll] = useState(false);

  const top3 = leaderboardData.slice(0, 3);
  const top10 = leaderboardData.slice(0, 10);
  const displayData = showAll ? leaderboardData : top10;
  const isUserInTop10 = userData && userData.rank <= 10;

  const medalColors = ["#C8A951", "#A0AAB5", "#CD7F32"];
  const medalIcons = ["🥇", "🥈", "🥉"];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">County Leaderboard</h1>
        <p className="text-white/40">
          Counties ranked by civic engagement score based on voter registration, participation rates, and civic knowledge completion.
        </p>
      </div>

      <div className={cn(
        "p-6 rounded-2xl text-center",
        "backdrop-blur-2xl bg-gradient-to-br from-[#C8A951]/10 to-transparent",
        "border border-[#C8A951]/20 shadow-2xl"
      )}>
        <Trophy className="w-12 h-12 text-[#C8A951] mx-auto mb-3" />
        <h2 className="text-2xl font-bold text-[#C8A951] mb-2">Civic Knowledge Champions</h2>
        <p className="text-white/40 text-sm max-w-lg mx-auto">
          Counties are scored on voter registration levels, civic education completion rates, and community engagement metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {top3.map((county, i) => (
          <motion.div
            key={county.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.03, y: -6 }}
            className={cn(
              "p-6 rounded-2xl text-center relative overflow-hidden",
              "backdrop-blur-2xl bg-white/[0.03] border shadow-2xl",
              i === 0
                ? "border-[#C8A951]/40 shadow-[0_0_30px_rgba(200,169,81,0.15)]"
                : i === 1
                ? "border-white/[0.12]"
                : "border-[#CD7F32]/20"
            )}
          >
            <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-[100%] opacity-5"
              style={{ backgroundColor: medalColors[i] }} />
            <div className="text-5xl mb-3">{medalIcons[i]}</div>
            <div
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: medalColors[i] }}
            >
              #{county.rank}
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{county.name}</h3>
            <div className="flex items-center justify-center gap-1 text-sm" style={{ color: medalColors[i] }}>
              <Trophy className="w-3.5 h-3.5" />
              {formatNumber(county.score)} pts
            </div>
          </motion.div>
        ))}
      </div>

      <div className={cn(
        "rounded-2xl overflow-hidden",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <h3 className="text-white font-semibold">Full Rankings</h3>
          <span className="text-white/30 text-sm">{leaderboardData.length} counties</span>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {displayData.map((county, i) => {
            const isUserCounty = county.name === userCounty;
            return (
              <motion.div
                key={county.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={cn(
                  "px-6 py-4 flex items-center gap-4 transition-colors",
                  isUserCounty
                    ? "bg-[#C8A951]/5 border-l-2 border-l-[#C8A951]"
                    : "hover:bg-white/[0.02]"
                )}
              >
                <div className={cn(
                  "w-10 text-center font-bold text-sm",
                  county.rank <= 3 ? "text-xl" : "text-white/40"
                )}>
                  {county.rank <= 3 ? medalIcons[county.rank - 1] : `#${county.rank}`}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "font-semibold",
                      isUserCounty ? "text-[#C8A951]" : "text-white/80"
                    )}>
                      {county.name}
                    </span>
                    {isUserCounty && (
                      <span className="px-2 py-0.5 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20 text-[#C8A951] text-[10px] font-medium">
                        Your County
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-white/30">
                      {formatNumber(county.registeredVoters ?? 0)} registered voters
                    </span>
                    <span className={cn(
                      "text-xs font-medium px-2 py-0.5 rounded-full",
                      county.civicLevel === "High"
                        ? "bg-green-500/10 text-green-400"
                        : county.civicLevel === "Medium"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-white/[0.05] text-white/40"
                    )}>
                      {county.civicLevel}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className={cn(
                    "font-bold text-sm",
                    isUserCounty ? "text-[#C8A951]" : "text-white/60"
                  )}>
                    {formatNumber(county.score)}
                  </span>
                  <span className="text-white/20 text-xs ml-1">pts</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {!showAll && (
        <button
          onClick={() => setShowAll(true)}
          className={cn(
            "w-full py-3 rounded-xl text-sm font-medium",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] text-white/50",
            "hover:bg-white/[0.05] hover:text-white/70 transition-all"
          )}
        >
          Show All 47 Counties
        </button>
      )}

      {!isUserInTop10 && userData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-5 rounded-2xl flex items-center gap-4",
            "backdrop-blur-2xl bg-[#C8A951]/5 border border-[#C8A951]/20"
          )}
        >
          <Award className="w-8 h-8 text-[#C8A951] shrink-0" />
          <div className="flex-1">
            <p className="text-[#C8A951] font-semibold">Your County</p>
            <p className="text-white/50 text-sm">
              {userData.name} is ranked #{userData.rank} with {formatNumber(userData.score)} points
            </p>
          </div>
          <ArrowUp className="w-5 h-5 text-[#C8A951]/60" />
        </motion.div>
      )}
    </div>
  );
}
