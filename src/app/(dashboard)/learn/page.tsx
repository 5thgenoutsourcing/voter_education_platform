"use client";

import { motion } from "motion/react";
import {
  Shield,
  Briefcase,
  ClipboardCheck,
  Landmark,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const topics = [
  {
    title: "Your Constitutional Rights",
    description:
      "Explore all 18 rights and freedoms guaranteed under Kenya's Bill of Rights. Understand what the law protects and how to exercise your rights as a voter.",
    href: "/learn/rights",
    icon: Shield,
    color: "#D62828",
    progress: 0,
  },
  {
    title: "Electoral Positions",
    description:
      "Learn about all 6 elective positions — President, Governor, Senator, Women Rep, MP, and MCA — including their roles and how they're elected.",
    href: "/learn/positions",
    icon: Briefcase,
    color: "#006400",
    progress: 0,
  },
  {
    title: "The Voting Process",
    description:
      "Step-by-step guide through the entire voting journey — from registering as a voter to casting your ballot and understanding how results are tallied.",
    href: "/learn/process",
    icon: ClipboardCheck,
    color: "#C8A951",
    progress: 0,
  },
  {
    title: "Understanding Devolution",
    description:
      "Discover how Kenya's two-tier system of government works. Learn which services are provided by national vs. county governments.",
    href: "/learn/devolution",
    icon: Landmark,
    color: "#2A9D8F",
    progress: 0,
  },
];

export default function LearnPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div>
        <h2 className="text-3xl font-bold text-white">Voter Education</h2>
        <p className="text-white/50 mt-2 max-w-2xl">
          Everything you need to know to become an informed and confident
          Kenyan voter. Start with the fundamentals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {topics.map((topic, i) => (
          <motion.div
            key={topic.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Link
              href={topic.href}
              className={cn(
                "group flex flex-col h-full p-6 sm:p-8 transition-all duration-300",
                "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
                "hover:border-white/[0.15] hover:bg-white/[0.06] hover:scale-[1.02]"
              )}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{
                  backgroundColor: `${topic.color}20`,
                  color: topic.color,
                }}
              >
                <topic.icon className="h-7 w-7" />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/90 transition-colors">
                {topic.title}
              </h3>

              <p className="text-white/50 text-sm leading-relaxed mb-6 flex-1">
                {topic.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex-1 w-24 h-1 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: topic.color }}
                      initial={{ width: "0%" }}
                      animate={{ width: `${topic.progress}%` }}
                      transition={{ duration: 0.8, delay: i * 0.15 }}
                    />
                  </div>
                  <span className="text-xs text-white/25 tabular-nums">
                    {topic.progress}%
                  </span>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 text-sm font-medium group-hover:gap-2.5 transition-all"
                  style={{ color: topic.color }}
                >
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
