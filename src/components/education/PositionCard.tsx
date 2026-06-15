"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  MapPin,
  Clock,
  CheckCircle2,
  ListChecks,
  Banknote,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Position } from "@/types";

const levelColors: Record<string, string> = {
  president: "#C8A951",
  governor: "#C8A951",
  senator: "#D62828",
  "women representative": "#7B2D8E",
  "member of parliament": "#006400",
  "member of county assembly": "#2A9D8F",
};

const levelDefaultColor = "#1D3557";

function getLevelColor(position: Position): string {
  const title = position.title.toLowerCase();
  for (const [key, color] of Object.entries(levelColors)) {
    if (title.includes(key)) return color;
  }
  return levelDefaultColor;
}

const sectionIcons: Record<string, LucideIcon> = {
  requirements: ListChecks,
  roles: CheckCircle2,
  salary: Banknote,
  howElected: UserCheck,
};

interface ExpandableSection {
  key: string;
  label: string;
  content: string;
}

export default function PositionCard({ position }: { position: Position }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const borderColor = getLevelColor(position);

  const sections: ExpandableSection[] = [
    { key: "requirements", label: "Requirements", content: position.requirements },
    { key: "roles", label: "Roles & Responsibilities", content: position.roles },
    { key: "salary", label: "Salary & Benefits", content: position.salary },
    { key: "howElected", label: "How Elected", content: position.howElected },
  ];

  if (!position) {
    return (
      <div
        className={cn(
          "p-6 text-center",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl"
        )}
      >
        <p className="text-white/40">Position information unavailable.</p>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className={cn(
        "overflow-hidden transition-all duration-300",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
        "hover:border-white/[0.15]"
      )}
      style={{ borderLeftWidth: "4px", borderLeftColor: borderColor }}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-6 focus:outline-none"
        aria-expanded={isExpanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white mb-2">
              {position.title}
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: `${borderColor}20`,
                  color: borderColor,
                }}
              >
                <MapPin className="h-3 w-3" />
                {position.jurisdiction}
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/40 text-xs">
                <Clock className="h-3 w-3" />
                {position.term}
              </span>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="mt-1"
          >
            <ChevronDown className="h-5 w-5 text-white/40" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-3">
              {sections.map((section, i) => {
                const Icon = sectionIcons[section.key] || ListChecks;
                const content = section.content?.trim();

                if (!content) return null;

                return (
                  <motion.div
                    key={section.key}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    className={cn(
                      "p-4 rounded-xl",
                      "bg-white/[0.02] border border-white/[0.06]"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="h-4 w-4" style={{ color: borderColor }} />
                      <h4 className="text-xs font-semibold text-white/60 uppercase tracking-wider">
                        {section.label}
                      </h4>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {content}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
