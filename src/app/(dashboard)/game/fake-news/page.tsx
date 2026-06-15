"use client";

import { motion } from "motion/react";
import { AlertTriangle, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import FakeNewsDetector from "@/components/game/FakeNewsDetector";

export default function FakeNewsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Fake News Detector — Test Your Media Literacy
        </h1>
        <p className="text-white/40">
          Can you tell real IEBC announcements from common election misinformation? Test your skills with 10 scenarios.
        </p>
      </div>

      <div className={cn(
        "p-4 rounded-xl flex items-start gap-3",
        "backdrop-blur-2xl bg-red-500/5 border border-red-500/15"
      )}>
        <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <p className="text-red-300/80 text-sm leading-relaxed">
          During Kenya&apos;s elections, misinformation can spread rapidly on WhatsApp, Facebook, TikTok, and X. Learning to verify sources and spot fake news is a crucial civic skill for every voter.
        </p>
      </div>

      <FakeNewsDetector />
    </div>
  );
}
