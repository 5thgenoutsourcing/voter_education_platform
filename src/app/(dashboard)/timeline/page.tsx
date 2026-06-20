"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, useInView } from "motion/react";
import {
  Clock,
  MapPin,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ElectionEventData } from "@/types";

const typeConfig: Record<
  string,
  { label: string; color: string; bg: string; border: string }
> = {
  registration: {
    label: "Registration",
    color: "#006400",
    bg: "rgba(0,100,0,0.1)",
    border: "rgba(0,100,0,0.3)",
  },
  nomination: {
    label: "Nomination",
    color: "#C8A951",
    bg: "rgba(200,169,81,0.1)",
    border: "rgba(200,169,81,0.3)",
  },
  campaign: {
    label: "Campaign",
    color: "#D62828",
    bg: "rgba(214,40,40,0.1)",
    border: "rgba(214,40,40,0.3)",
  },
  election: {
    label: "Election",
    color: "#2A9D8F",
    bg: "rgba(42,157,143,0.1)",
    border: "rgba(42,157,143,0.3)",
  },
  results: {
    label: "Results",
    color: "#7B2D8E",
    bg: "rgba(123,45,142,0.1)",
    border: "rgba(123,45,142,0.3)",
  },
  inauguration: {
    label: "Inauguration",
    color: "#E76F51",
    bg: "rgba(231,111,81,0.1)",
    border: "rgba(231,111,81,0.3)",
  },
};

const allTypes = [
  "registration",
  "nomination",
  "campaign",
  "election",
  "results",
  "inauguration",
];

const electionDate = new Date("2027-08-10T06:00:00.000Z");

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function tick() {
      const now = new Date();
      const diff = electionDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const items = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div
      className={cn(
        "p-6 sm:p-8 text-center mb-10",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl"
      )}
    >
      <h3 className="text-sm font-medium text-[#C8A951] uppercase tracking-widest mb-4">
        Countdown to Election Day
      </h3>
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        {items.map((item, i) => (
          <div key={item.label} className="text-center">
            <motion.div
              key={item.value}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tabular-nums text-white"
            >
              {String(item.value).padStart(2, "0")}
            </motion.div>
            <div className="text-xs text-white/30 uppercase tracking-wider mt-1">
              {item.label}
            </div>
          </div>
        ))}
      </div>
      <p className="text-white/40 text-sm mt-4">
        August 10, 2027 — Kenya&apos;s 3rd General Election under the 2010
        Constitution
      </p>
    </div>
  );
}

function TimelineEvent({
  event,
  index,
  isLeft,
}: {
  event: ElectionEventData;
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const config = typeConfig[event.type] ?? typeConfig.registration;

  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -32 : 32 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="w-full"
    >
      <div
        className={cn(
          "p-5 transition-all duration-300",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
          "hover:border-white/[0.15]"
        )}
        style={{
          borderLeftWidth: !isLeft ? "3px" : undefined,
          borderRightWidth: isLeft ? "3px" : undefined,
          borderLeftColor: !isLeft ? config.color : undefined,
          borderRightColor: isLeft ? config.color : undefined,
        }}
      >
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span
            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: config.bg,
              color: config.color,
              border: `1px solid ${config.border}`,
            }}
          >
            {config.label}
          </span>
        </div>

        <h4 className="text-white font-semibold text-sm mb-2">
          {event.title}
        </h4>

        <p className="text-white/50 text-xs leading-relaxed mb-3 line-clamp-3">
          {event.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-white/40">
            <Clock className="h-3 w-3" />
            {formattedDate}
          </span>
          {event.location && (
            <span className="flex items-center gap-1.5 text-white/30">
              <MapPin className="h-3 w-3" />
              {event.location}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function SkeletonTimeline() {
  return (
    <div className="relative space-y-6 lg:space-y-0">
      {Array.from({ length: 5 }).map((_, i) => {
        const isLeft = i % 2 === 0;
        return (
          <div
            key={i}
            className={cn(
              "lg:flex lg:items-start",
              isLeft ? "lg:flex-row" : "lg:flex-row-reverse",
              !isLeft && "lg:mt-[-2rem]"
            )}
          >
            <div className="lg:w-[calc(50%-2rem)]">
              <div
                className={cn(
                  "p-5 rounded-2xl animate-pulse",
                  "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
                )}
              >
                <div className="h-4 w-20 bg-white/[0.06] rounded-full mb-3" />
                <div className="h-4 w-3/4 bg-white/[0.06] rounded mb-2" />
                <div className="h-3 w-full bg-white/[0.04] rounded mb-1" />
                <div className="h-3 w-2/3 bg-white/[0.04] rounded mb-3" />
                <div className="flex gap-3">
                  <div className="h-3 w-28 bg-white/[0.04] rounded" />
                  <div className="h-3 w-20 bg-white/[0.04] rounded" />
                </div>
              </div>
            </div>
            <div className="hidden lg:flex w-16 shrink-0 justify-center relative">
              <div className="w-3.5 h-3.5 rounded-full border-2 border-white/[0.08] mt-5" />
            </div>
            <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
          </div>
        );
      })}
    </div>
  );
}

export default function TimelinePage() {
  const [timelineData, setTimelineData] = useState<ElectionEventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTypes, setActiveTypes] = useState<Set<string>>(
    new Set(allTypes)
  );

  useEffect(() => {
    async function fetchTimeline() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch("/api/data/timeline");
        if (!res.ok) throw new Error("Failed to load timeline");
        const data = await res.json();
        setTimelineData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load timeline data");
      } finally {
        setLoading(false);
      }
    }
    fetchTimeline();
  }, []);

  const filteredEvents = useMemo(
    () => timelineData.filter((e) => activeTypes.has(e.type)),
    [timelineData, activeTypes]
  );

  function toggleType(type: string) {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        next.delete(type);
      } else {
        next.add(type);
      }
      if (next.size === 0) return new Set(allTypes);
      return next;
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <div>
        <h2 className="text-3xl font-bold text-white">Election Timeline</h2>
        <p className="text-white/50 mt-2">
          Key dates and events leading up to and following Kenya&apos;s 2027
          General Election on August 10, 2027.
        </p>
      </div>

      <CountdownTimer />

      <div className="flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-white/30" />
        {allTypes.map((type) => {
          const config = typeConfig[type];
          const isActive = activeTypes.has(type);
          return (
            <button
              key={type}
              onClick={() => toggleType(type)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                isActive
                  ? "text-white border"
                  : "text-white/30 border border-white/[0.06] hover:text-white/60"
              )}
              style={
                isActive
                  ? {
                      backgroundColor: config.bg,
                      borderColor: config.border,
                      color: config.color,
                    }
                  : undefined
              }
            >
              {config.label}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#C8A951]/20 via-[#C8A951]/10 to-transparent" />

        {loading ? (
          <SkeletonTimeline />
        ) : error ? (
          <div className="text-center py-20">
            <div
              className={cn(
                "inline-flex p-6 rounded-2xl flex-col items-center gap-3",
                "backdrop-blur-2xl bg-red-500/5 border border-red-500/20"
              )}
            >
              <p className="text-red-400 font-medium">Failed to load timeline</p>
              <p className="text-white/40 text-sm">{error}</p>
              <button
                onClick={() => {
                  setLoading(true);
                  setError(null);
                  fetch("/api/data/timeline")
                    .then((r) => r.json())
                    .then(setTimelineData)
                    .catch((e) => setError(e.message))
                    .finally(() => setLoading(false));
                }}
                className="px-4 py-2 rounded-xl text-sm bg-white/[0.05] border border-white/[0.1] text-white/60 hover:bg-white/[0.08] transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        ) : timelineData.length === 0 ? (
          <div className="text-center py-20">
            <Clock className="w-14 h-14 text-white/10 mx-auto mb-4" />
            <p className="text-white/40">No timeline events available.</p>
          </div>
        ) : (
          <div className="space-y-6 lg:space-y-0">
            {filteredEvents.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={event.id}
                  className={cn(
                    "lg:flex lg:items-start",
                    isLeft ? "lg:flex-row" : "lg:flex-row-reverse",
                    !isLeft && "lg:mt-[-2rem]"
                  )}
                >
                  <div className="lg:w-[calc(50%-2rem)]">
                    <TimelineEvent event={event} index={i} isLeft={isLeft} />
                  </div>

                  <div className="hidden lg:flex w-16 shrink-0 justify-center relative">
                    <div
                      className="absolute top-0 bottom-0 w-px"
                      style={{
                        backgroundColor: typeConfig[event.type]?.color
                          ? `${typeConfig[event.type].color}20`
                          : "#C8A95120",
                      }}
                    />
                    <div
                      className="w-3.5 h-3.5 rounded-full border-2 relative z-10 mt-5"
                      style={{
                        backgroundColor: typeConfig[event.type]?.bg ?? "transparent",
                        borderColor: typeConfig[event.type]?.color ?? "#C8A951",
                      }}
                    />
                  </div>

                  <div className="hidden lg:block lg:w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        )}

        {!loading && !error && filteredEvents.length === 0 && timelineData.length > 0 && (
          <div className="text-center py-20">
            <p className="text-white/40">
              No events match the selected filters.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
