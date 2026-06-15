"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Award, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Badge } from "@/types";

interface BadgeDisplayProps {
  badges: Badge[];
  earnedBadgeIds: string[];
}

export default function BadgeDisplay({ badges, earnedBadgeIds }: BadgeDisplayProps) {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  const earned = badges.filter((b) => earnedBadgeIds.includes(b.id));
  const unearned = badges.filter((b) => !earnedBadgeIds.includes(b.id));

  return (
    <div className="space-y-8">
      {earned.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-[#C8A951] uppercase tracking-wider mb-4 flex items-center gap-2">
            <Award className="w-4 h-4" /> Earned ({earned.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {earned.map((badge, i) => (
              <motion.button
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                onClick={() => setSelectedBadge(badge)}
                className={cn(
                  "p-5 rounded-2xl text-center transition-all duration-300",
                  "backdrop-blur-2xl bg-white/[0.04] border border-[#C8A951]/30",
                  "shadow-[0_0_25px_rgba(200,169,81,0.15)]",
                  "hover:border-[#C8A951]/50 hover:shadow-[0_0_40px_rgba(200,169,81,0.25)]"
                )}
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <p className="text-white font-medium text-sm leading-tight">
                  {badge.name}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {unearned.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-white/30 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Lock className="w-4 h-4" /> Locked ({unearned.length})
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {unearned.map((badge, i) => (
              <motion.button
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                onClick={() => setSelectedBadge(badge)}
                className={cn(
                  "p-5 rounded-2xl text-center transition-all duration-300 relative overflow-hidden",
                  "backdrop-blur-2xl bg-white/[0.02] border border-white/[0.06]",
                  "hover:bg-white/[0.04]",
                  "grayscale"
                )}
              >
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <Lock className="w-6 h-6 text-white/40" />
                </div>
                <div className="text-4xl mb-2 opacity-40">{badge.icon}</div>
                <p className="text-white/30 font-medium text-sm leading-tight">
                  {badge.name}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {badges.length === 0 && (
        <div className={cn(
          "p-12 text-center rounded-2xl",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
        )}>
          <Award className="w-14 h-14 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">No badges available yet.</p>
        </div>
      )}

      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedBadge(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "p-8 rounded-2xl max-w-md w-full text-center relative",
                "backdrop-blur-2xl bg-[#12121a] border border-white/[0.12] shadow-2xl",
                earnedBadgeIds.includes(selectedBadge.id) && "border-[#C8A951]/40 shadow-[0_0_60px_rgba(200,169,81,0.15)]"
              )}
            >
              <button
                onClick={() => setSelectedBadge(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center hover:bg-white/[0.1] transition-colors"
              >
                <X className="w-4 h-4 text-white/60" />
              </button>

              <div className="text-6xl mb-4">{selectedBadge.icon}</div>
              <h3 className={cn(
                "text-xl font-bold mb-2",
                earnedBadgeIds.includes(selectedBadge.id) ? "text-[#C8A951]" : "text-white/50"
              )}>
                {selectedBadge.name}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">
                {selectedBadge.description}
              </p>

              {earnedBadgeIds.includes(selectedBadge.id) ? (
                <div className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium",
                  "bg-[#C8A951]/10 border border-[#C8A951]/30 text-[#C8A951]"
                )}>
                  <Award className="w-3.5 h-3.5" />
                  Earned
                </div>
              ) : (
                <div className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium",
                  "bg-white/[0.05] border border-white/[0.1] text-white/30"
                )}>
                  <Lock className="w-3.5 h-3.5" />
                  Not Yet Earned
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
