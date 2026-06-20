"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Users, MapPin, Building2, DoorOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const statsData = [
  {
    value: 22100000,
    label: "Registered Voters",
    icon: Users,
    color: "#D62828",
    formatted: "22.1M",
  },
  {
    value: 47,
    label: "Counties",
    icon: MapPin,
    color: "#006400",
    formatted: "47",
  },
  {
    value: 290,
    label: "Constituencies",
    icon: Building2,
    color: "#C8A951",
    formatted: "290",
  },
  {
    value: 24593,
    label: "Polling Stations",
    icon: DoorOpen,
    color: "#2A9D8F",
    formatted: "24,593",
  },
];

function StatCard({
  value,
  label,
  icon: Icon,
  color,
  formatted,
  index,
}: {
  value: number;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  formatted: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const steps = 50;
    const stepTime = duration / steps;
    const increment = value / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCount(Math.min(Math.round(increment * step), value));
      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  const displayValue =
    count === value
      ? formatted
      : value >= 1000000
        ? (count / 1000000).toFixed(1) + "M"
        : count.toLocaleString("en-KE");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "flex-shrink-0 w-[240px] sm:w-auto sm:flex-1 p-6 text-center",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
        "hover:border-white/[0.15] transition-all duration-300"
      )}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
        style={{ backgroundColor: `${color}20`, color }}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div className="text-3xl sm:text-4xl font-bold text-white tabular-nums mb-1">
        {displayValue}
      </div>
      <div className="text-xs text-white/40 uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}

export default function StatsBanner() {
  return (
    <section className="relative py-16 px-6 bg-[#0a0a0f]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,100,0,0.15) 0%, rgba(42,157,143,0.15) 50%, rgba(29,53,87,0.15) 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex gap-4 overflow-x-auto sm:grid sm:grid-cols-4 sm:overflow-visible scrollbar-hide snap-x snap-mandatory pl-6">
          {statsData.map((stat, i) => (
            <div key={stat.label} className="snap-start">
              <StatCard {...stat} index={i} />
            </div>
          ))}
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0a0a0f] to-transparent pointer-events-none sm:hidden" />
      </div>
    </section>
  );
}
