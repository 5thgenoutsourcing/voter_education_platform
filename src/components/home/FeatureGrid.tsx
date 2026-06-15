"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Brain, Shield, MapPin, Vote, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface FeatureCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  href: string;
}

const features: FeatureCard[] = [
  {
    id: "ai-learning",
    title: "AI-Powered Learning",
    description:
      "Chat with Elimu AI about elections, candidates, the constitution, and your voting rights. Get instant, accurate answers tailored for Kenyan voters.",
    icon: Brain,
    accent: "#2A9D8F",
    href: "/chat",
  },
  {
    id: "know-rights",
    title: "Know Your Rights",
    description:
      "Explore all 18 constitutional rights and freedoms guaranteed under Kenya's Bill of Rights. Understand what the law protects and how to exercise your rights.",
    icon: Shield,
    accent: "#D62828",
    href: "/learn/rights",
  },
  {
    id: "find-station",
    title: "Find Your Station",
    description:
      "Locate your polling station by county, constituency, or ward. Get directions, opening hours, and a checklist of what to bring on election day.",
    icon: MapPin,
    accent: "#006400",
    href: "/explore/stations",
  },
  {
    id: "practice-voting",
    title: "Practice Voting",
    description:
      "Simulate the 6-ballot general election in a safe, guided environment. Learn how to mark each ballot correctly and avoid common mistakes that spoil votes.",
    icon: Vote,
    accent: "#C8A951",
    href: "/practice-vote",
  },
];

function FeatureCardItem({ feature, index }: { feature: FeatureCard; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={feature.href}
        className={cn(
          "group block h-full p-6 sm:p-8 transition-all duration-500",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
          "hover:border-white/[0.2] hover:bg-white/[0.06] hover:scale-[1.02]",
          "hover:shadow-[0_0_40px_rgba(var(--feature-glow),0.1)]"
        )}
        style={
          {
            "--feature-glow": feature.accent,
          } as React.CSSProperties
        }
      >
        <div className="flex flex-col h-full gap-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className={cn(
              "w-14 h-14 rounded-xl flex items-center justify-center",
              "bg-white/[0.05] border border-white/[0.08]",
              "group-hover:border-current group-hover:shadow-lg transition-all duration-300"
            )}
            style={{ color: feature.accent }}
          >
            <Icon className="h-7 w-7" />
          </motion.div>

          <div className="flex-1">
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white/90 transition-colors">
              {feature.title}
            </h3>
            <p className="text-sm text-white/50 leading-relaxed">
              {feature.description}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-300 group-hover:gap-2.5"
            style={{ color: feature.accent }}
          >
            Learn more
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function FeatureGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 sm:py-32 px-6 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-medium text-[#C8A951] uppercase tracking-[0.2em] mb-3">
            Everything You Need
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Your Election Companion
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            Comprehensive tools and resources designed to help you navigate
            Kenya&apos;s electoral process with confidence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <FeatureCardItem key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
