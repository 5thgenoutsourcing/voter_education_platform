"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { CheckCircle2, MessageCircle, ShieldCheck, BadgeCheck, Gift } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const trustBadges = [
  {
    icon: ShieldCheck,
    label: "Non-Partisan",
    description: "We do not endorse any political party or candidate.",
  },
  {
    icon: BadgeCheck,
    label: "IEBC-Verified Data",
    description: "All electoral information sourced from official IEBC records.",
  },
  {
    icon: Gift,
    label: "Free Forever",
    description: "No paywalls. Every Kenyan deserves access to voter education.",
  },
];

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="relative py-24 sm:py-32 px-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #002d1a 0%, #003d2e 30%, #0a3340 70%, #0a1e2e 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(42,157,143,0.5) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(200,169,81,0.3) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Be an Informed Voter?
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Join thousands of Kenyans preparing for the 2027 elections.
            Understand your rights, know your candidates, and vote with
            confidence.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/register"
            className="group inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-[#C8A951] hover:bg-[#d4b85a] text-[#0a0a0f] font-bold text-base transition-all duration-300 shadow-lg shadow-[#C8A951]/20 hover:shadow-[#C8A951]/30 hover:scale-[1.02] w-full sm:w-auto"
          >
            <CheckCircle2 className="h-5 w-5" />
            Register Free
          </Link>
          <Link
            href="/chat"
            className={cn(
              "group inline-flex items-center gap-2 px-10 py-4 rounded-xl w-full sm:w-auto",
              "backdrop-blur-2xl bg-white/[0.08] border border-white/[0.15]",
              "text-white font-bold text-base transition-all duration-300",
              "hover:bg-white/[0.12] hover:border-white/[0.25] hover:scale-[1.02]"
            )}
          >
            <MessageCircle className="h-5 w-5" />
            Try the AI Chatbot
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {trustBadges.map((badge) => (
            <div
              key={badge.label}
              className={cn(
                "p-4 sm:p-6 text-center rounded-xl transition-all duration-300",
                "backdrop-blur-2xl bg-white/[0.04] border border-white/[0.08]",
                "hover:bg-white/[0.06] hover:border-white/[0.12]"
              )}
            >
              <badge.icon className="h-8 w-8 text-[#2A9D8F] mx-auto mb-3" />
              <h4 className="text-white font-semibold mb-1">{badge.label}</h4>
              <p className="text-white/40 text-sm">{badge.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
