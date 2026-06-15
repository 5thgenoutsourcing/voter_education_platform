"use client";

import { motion } from "motion/react";
import { Vote, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import PracticeBallot from "@/components/game/PracticeBallot";

export default function PracticeVotePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Practice Voting — 6 Ballot Simulation
        </h1>
        <p className="text-white/40">
          Walk through all six ballot papers just like on election day. Learn what each position means, what the colour coding is, and how to correctly mark your ballot.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "p-4 rounded-xl flex items-start gap-3",
          "backdrop-blur-2xl bg-[#C8A951]/5 border border-[#C8A951]/15"
        )}
      >
        <HelpCircle className="w-5 h-5 text-[#C8A951] shrink-0 mt-0.5" />
        <div>
          <p className="text-white/60 text-sm font-medium mb-1">Educational Simulation</p>
          <p className="text-white/40 text-xs leading-relaxed">
            This is a practice tool, not a real ballot. On election day, you will receive six colour-coded ballot papers: White (President), Blue (Governor), Yellow (Senator), Green (Women Rep), Beige (MP), and Pink (MCA). You mark ONE candidate per ballot by placing a clear mark in the box next to their name.
          </p>
        </div>
      </motion.div>

      <PracticeBallot />
    </div>
  );
}
