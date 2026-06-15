"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { UserCheck, Search, Vote } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Register & Learn",
    description:
      "Sign up for free and explore our comprehensive voter education resources. Learn about your constitutional rights, the electoral process, and how devolution works in Kenya.",
    icon: UserCheck,
    color: "#006400",
  },
  {
    number: "02",
    title: "Explore Candidates & Parties",
    description:
      "Browse candidates for all 6 elective positions, compare political parties, find your polling station, and discover who represents you at every level of government.",
    icon: Search,
    color: "#D62828",
  },
  {
    number: "03",
    title: "Vote Informed",
    description:
      "Practice voting with our ballot simulator, chat with the AI assistant for last-minute questions, and head to the polls on August 10, 2027 with confidence.",
    icon: Vote,
    color: "#C8A951",
  },
];

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={cn(
        "relative p-6 sm:p-8",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
        "hover:border-white/[0.15] transition-all duration-300"
      )}
    >
      <div
        className="absolute -top-5 -left-3 text-7xl font-bold opacity-[0.04] select-none pointer-events-none"
        style={{ color: step.color }}
      >
        {step.number}
      </div>

      <div className="relative z-10">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
          style={{ backgroundColor: `${step.color}20`, color: step.color }}
        >
          <step.icon className="h-7 w-7" />
        </motion.div>

        <div
          className="text-xs font-bold uppercase tracking-widest mb-2"
          style={{ color: step.color }}
        >
          Step {step.number}
        </div>

        <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>

        <p className="text-white/50 text-sm leading-relaxed">
          {step.description}
        </p>
      </div>

      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-px bg-gradient-to-r from-[#C8A951]/30 to-transparent" />
      )}
    </motion.div>
  );
}

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 sm:py-32 px-6 bg-[#0a0a0f]">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,100,0,0.08) 0%, rgba(42,157,143,0.06) 50%, rgba(200,169,81,0.04) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium text-[#C8A951] uppercase tracking-[0.2em] mb-3">
            Three Simple Steps
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            How It Works
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            Getting election-ready is easier than ever. Follow these three steps
            to become an informed and confident voter.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
