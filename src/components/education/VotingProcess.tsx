"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  ClipboardCheck,
  Eye,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { pollingStationGuide } from "@/lib/data/kenya-rights";
import type { PollingGuide, PollingGuideItem } from "@/types";

const tabIcons: Record<string, LucideIcon> = {
  Calendar,
  ClipboardCheck,
  Eye,
};

const tabIndexMap: Record<string, number> = {
  Calendar: 0,
  ClipboardCheck: 1,
  Eye: 2,
};

function GuideItem({
  item,
  index,
}: {
  item: PollingGuideItem;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className={cn(
        "flex gap-4 p-4 sm:p-5 rounded-xl transition-all duration-300",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
        item.important && "border-l-[3px] border-l-[#D62828]",
        item.important
          ? "hover:border-white/[0.12] hover:border-l-[#D62828]"
          : "hover:border-white/[0.12]"
      )}
    >
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold",
          item.important
            ? "bg-[#D62828]/20 text-[#D62828]"
            : "bg-white/[0.06] text-white/50"
        )}
      >
        {index + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <h4 className="text-white font-semibold text-sm">{item.title}</h4>
          {item.important && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D62828]/20 text-[#D62828]">
              <AlertTriangle className="h-3 w-3" />
              Important
            </span>
          )}
        </div>
        <p className="text-white/50 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function VotingProcess() {
  const [activeTab, setActiveTab] = useState(0);

  const guideSections = [
    pollingStationGuide.beforeElectionDay,
    pollingStationGuide.onElectionDay,
    pollingStationGuide.afterVoting,
  ];

  if (!pollingStationGuide || guideSections.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-white/40">No voting guide data available.</p>
      </div>
    );
  }

  const currentGuide = guideSections[activeTab];

  return (
    <section className="py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Voting Process Guide
          </h2>
          <p className="text-white/50">
            Follow this step-by-step guide to navigate Kenya&apos;s electoral
            process from registration to results.
          </p>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {guideSections.map((tab, i) => {
            const Icon = tabIcons[tab.icon] || Calendar;
            return (
              <button
                key={tab.title}
                onClick={() => setActiveTab(i)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300",
                  activeTab === i
                    ? "bg-white/[0.1] text-white border border-white/[0.15]"
                    : "text-white/40 hover:text-white/70 border border-transparent hover:border-white/[0.06]"
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.title}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {currentGuide.items.length === 0 ? (
              <div
                className={cn(
                  "text-center py-16",
                  "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl"
                )}
              >
                <p className="text-white/40">
                  No steps listed for this phase yet.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {currentGuide.items.map((item, i) => (
                  <GuideItem key={i} item={item} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
