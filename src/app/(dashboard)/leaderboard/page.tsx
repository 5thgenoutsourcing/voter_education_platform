"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Trophy, Medal, MapPin, Award, ArrowUp } from "lucide-react";
import { cn, formatNumber } from "@/lib/utils";

interface LeaderboardEntry {
  rank: number;
  county: string;
  name: string;
  averageScore: number;
  quizAttempts: number;
  badges: number;
  isCurrentUser?: boolean;
}

function SkeletonRows() {
  return (
    <div className="divide-y divide-white/[0.04]">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="px-6 py-4 flex items-center gap-4 animate-pulse">
          <div className="w-10 h-6 bg-white/[0.06] rounded" />
          <div className="flex-1">
            <div className="h-4 w-32 bg-white/[0.06] rounded mb-2" />
            <div className="h-3 w-24 bg-white/[0.04] rounded" />
          </div>
          <div className="h-4 w-16 bg-white/[0.06] rounded" />
        </div>
      ))}
    </div>
  );
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const userCounty = "Nairobi City";

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/leaderboard");
        if (!res.ok) {
          if (res.status === 401) {
            setEntries([]);
            return;
          }
          throw new Error("Failed to load leaderboard");
        }
        const data = await res.json();
        setEntries(data.entries || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load leaderboard data");
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  const top3 = entries.slice(0, 3);
  const top10 = entries.slice(0, 10);
  const displayData = showAll ? entries : top10;
  const userData = entries.find((e) => e.county === userCounty);
  const isUserInTop10 = userData && userData.rank <= 10;

  const medalColors = ["#C8A951", "#A0AAB5", "#CD7F32"];
  const medalIcons = ["🥇", "🥈", "🥉"];

  const getCivicLevel = (score: number) => {
    if (score >= 7) return "High";
    if (score >= 4) return "Medium";
    return "Growing";
  };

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

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "p-6 rounded-2xl text-center animate-pulse",
                "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
              )}
            >
              <div className="h-12 w-12 bg-white/[0.06] rounded-full mx-auto mb-3" />
              <div className="h-4 w-12 bg-white/[0.06] rounded mx-auto mb-2" />
              <div className="h-5 w-32 bg-white/[0.06] rounded mx-auto mb-1" />
              <div className="h-4 w-16 bg-white/[0.06] rounded mx-auto" />
            </div>
          ))}
        </div>
      ) : entries.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {top3.map((entry, i) => (
            <motion.div
              key={entry.county}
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
                #{entry.rank}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{entry.county}</h3>
              <div className="flex items-center justify-center gap-1 text-sm" style={{ color: medalColors[i] }}>
                <Trophy className="w-3.5 h-3.5" />
                {formatNumber(entry.averageScore)} pts
              </div>
            </motion.div>
          ))}
        </div>
      ) : null}

      <div className={cn(
        "rounded-2xl overflow-hidden",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
          <h3 className="text-white font-semibold">Full Rankings</h3>
          <span className="text-white/30 text-sm">{entries.length} counties</span>
        </div>

        {loading ? (
          <SkeletonRows />
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-red-400 font-medium mb-2">Failed to load leaderboard</p>
            <p className="text-white/40 text-sm mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-xl text-sm bg-white/[0.05] border border-white/[0.1] text-white/60 hover:bg-white/[0.08] transition-colors"
            >
              Retry
            </button>
          </div>
        ) : entries.length === 0 ? (
          <div className="p-12 text-center">
            <Trophy className="w-14 h-14 text-white/10 mx-auto mb-4" />
            <p className="text-white/40 text-lg font-medium mb-1">
              No leaderboard data yet
            </p>
            <p className="text-white/30 text-sm">
              Be the first to climb the ranks!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.04]">
            {displayData.map((entry, i) => {
              const isUserCounty = entry.county === userCounty;
              const civicLevel = getCivicLevel(entry.averageScore);
              return (
                <motion.div
                  key={entry.county}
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
                    entry.rank <= 3 ? "text-xl" : "text-white/40"
                  )}>
                    {entry.rank <= 3 ? medalIcons[entry.rank - 1] : `#${entry.rank}`}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "font-semibold",
                        isUserCounty ? "text-[#C8A951]" : "text-white/80"
                      )}>
                        {entry.county}
                      </span>
                      {isUserCounty && (
                        <span className="px-2 py-0.5 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20 text-[#C8A951] text-[10px] font-medium">
                          Your County
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-white/30">
                        {entry.quizAttempts} quiz attempts
                      </span>
                      <span className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full",
                        civicLevel === "High"
                          ? "bg-green-500/10 text-green-400"
                          : civicLevel === "Medium"
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-white/[0.05] text-white/40"
                      )}>
                        {civicLevel}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={cn(
                      "font-bold text-sm",
                      isUserCounty ? "text-[#C8A951]" : "text-white/60"
                    )}>
                      {formatNumber(entry.averageScore)}
                    </span>
                    <span className="text-white/20 text-xs ml-1">pts</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {!showAll && entries.length > 10 && (
        <button
          onClick={() => setShowAll(true)}
          className={cn(
            "w-full py-3 rounded-xl text-sm font-medium",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] text-white/50",
            "hover:bg-white/[0.05] hover:text-white/70 transition-all"
          )}
        >
          Show All {entries.length} Counties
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
              {userData.county} is ranked #{userData.rank} with {formatNumber(userData.averageScore)} points
            </p>
          </div>
          <ArrowUp className="w-5 h-5 text-[#C8A951]/60" />
        </motion.div>
      )}
    </div>
  );
}
