"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView } from "motion/react";
import { ChevronDown, Users, MapPin, ScrollText, Briefcase, Clock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const ELECTION_DATE = new Date("2027-08-10T06:00:00+03:00");

function CountdownCard() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const calc = useCallback(() => {
    const now = new Date();
    const diff = ELECTION_DATE.getTime() - now.getTime();

    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }, []);

  useEffect(() => {
    setTimeLeft(calc());
    const timer = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(timer);
  }, [calc]);

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-4",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/30"
      )}
    >
      <Clock className="h-5 w-5 text-[#C8A951] shrink-0" />
      <div className="flex items-center gap-4 sm:gap-6">
        {units.map((unit, i) => (
          <div key={unit.label} className="flex items-center gap-4 sm:gap-6">
            <div className="text-center">
              <div className="text-lg sm:text-2xl font-bold tabular-nums text-white leading-none">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="text-[10px] sm:text-xs text-white/40 uppercase tracking-wider mt-1">
                {unit.label}
              </div>
            </div>
            {i < units.length - 1 && (
              <span className="text-base sm:text-xl text-white/20 font-light leading-none -mt-3">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const stats = [
  { value: 22.1, suffix: "M", label: "Registered Voters", icon: Users },
  { value: 47, suffix: "", label: "Counties", icon: MapPin },
  { value: 6, suffix: "", label: "Ballot Papers", icon: ScrollText },
  { value: 1882, suffix: "", label: "Elective Positions", icon: Briefcase },
];

function AnimatedCounter({
  target,
  suffix,
  isInView,
}: {
  target: number;
  suffix: string;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(increment * step, target);
      setCount(current);
      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);
  const formatted =
    target >= 1000
      ? count.toFixed(count === target && target % 1 === 0 ? 0 : target < 100 ? 1 : 0)
      : target % 1 === 0
        ? Math.round(count).toString()
        : count.toFixed(1);

  return (
    <span>
      {target >= 1000
        ? Math.round(count).toLocaleString("en-KE")
        : target % 1 === 0
          ? Math.round(count).toString()
          : count.toFixed(1)}
      {suffix}
    </span>
  );
}

function StatItem({
  value,
  suffix,
  label,
  icon: Icon,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="flex items-center gap-3 px-4 py-3"
    >
      <Icon className="h-5 w-5 text-[#C8A951] shrink-0" />
      <div>
        <div className="text-2xl font-bold tabular-nums text-white">
          <AnimatedCounter target={value} suffix={suffix} isInView={isInView} />
        </div>
        <div className="text-xs text-white/50 uppercase tracking-wider">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 30%, rgba(214,40,40,0.25), transparent 50%), radial-gradient(ellipse 60% 80% at 80% 20%, rgba(42,157,143,0.2), transparent 50%), radial-gradient(ellipse 70% 70% at 50% 70%, rgba(29,53,87,0.3), transparent 50%), radial-gradient(ellipse 50% 50% at 40% 50%, rgba(200,169,81,0.15), transparent 50%)",
            animation: "meshMove 20s ease-in-out infinite alternate",
          }}
        />
      </div>

      <style>{`
        @keyframes meshMove {
          0% {
            background-position: 0% 0%, 100% 0%, 0% 100%, 100% 100%;
          }
          25% {
            background-position: 30% 10%, 70% 20%, 20% 80%, 80% 90%;
          }
          50% {
            background-position: 60% 0%, 40% 30%, 0% 60%, 100% 70%;
          }
          75% {
            background-position: 20% 20%, 80% 10%, 40% 90%, 60% 80%;
          }
          100% {
            background-position: 10% 5%, 90% 15%, 10% 85%, 90% 95%;
          }
        }
      `}</style>

      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z' fill='none' stroke='%23C8A951' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='4' fill='none' stroke='%23C8A951' stroke-width='0.5'/%3E%3Ccircle cx='30' cy='30' r='12' fill='none' stroke='%23C8A951' stroke-width='0.3'/%3E%3Cpath d='M30 5 Q40 15 30 25 Q20 35 30 45' fill='none' stroke='%23C8A951' stroke-width='0.4'/%3E%3Cpath d='M5 30 Q15 40 25 30 Q35 20 45 30' fill='none' stroke='%23C8A951' stroke-width='0.4'/%3E%3Cpath d='M10 10 Q20 20 15 30' fill='none' stroke='%23D62828' stroke-width='0.3'/%3E%3Cpath d='M50 50 Q40 40 45 30' fill='none' stroke='%23D62828' stroke-width='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: "120px 120px",
        }}
      />

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20 sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs font-medium text-[#C8A951] uppercase tracking-[0.2em] mb-4"
        >
          Kenya&apos;s 2027 General Election
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white mb-6"
        >
          Understand Your Vote.{" "}
          <span className="text-[#C8A951]">Shape Kenya&apos;s Future.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Your comprehensive guide to Kenya&apos;s 2027 General Election — learn
          about your rights, candidates, and the voting process.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mb-10"
        >
          <CountdownCard />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link
            href="/learn"
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#006400] hover:bg-[#007a00] text-white font-semibold text-base transition-all duration-300 shadow-lg shadow-[#006400]/25 hover:shadow-[#006400]/40 hover:scale-[1.02] w-full sm:w-auto"
          >
            Start Learning
            <ChevronDown className="h-4 w-4 rotate-[-90deg] group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/explore/candidates"
            className={cn(
              "inline-flex items-center gap-2 px-8 py-3.5 rounded-xl w-full sm:w-auto",
              "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.12]",
              "text-white/80 hover:text-white font-semibold text-base",
              "transition-all duration-300 hover:bg-white/[0.08] hover:border-white/[0.2] hover:scale-[1.02]"
            )}
          >
            Explore Candidates
            <ChevronDown className="h-4 w-4 rotate-[-90deg] group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className={cn(
              "grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
              "px-8 py-5"
            )}
          >
            {stats.map((stat, i) => (
              <StatItem key={stat.label} {...stat} index={i} />
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
