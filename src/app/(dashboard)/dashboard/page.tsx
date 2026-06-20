"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BookOpen,
  Award,
  MessageSquare,
  Flame,
  ArrowRight,
  Clock,
  Loader2,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

interface DashboardStats {
  quizCompleted: number;
  badgesEarned: number;
  chatSessions: number;
  dailyStreak: number;
  learningProgress: number;
}

interface Activity {
  id: string;
  type: string;
  quizId: string;
  score: number;
  total: number;
  createdAt: string;
  description: string;
}

function ProgressRing({ percentage }: { percentage: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-28 h-28">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="6"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#C8A951"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-white">{percentage}%</span>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string;
  value: string | number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  color: string;
}) {
  return (
    <div
      className={cn(
        "p-4 rounded-xl",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
      )}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="h-9 w-9 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="h-4 w-4" style={{ color }} />
        </div>
        <span className="text-white/40 text-xs uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-2xl font-bold text-white tabular-nums">{value}</div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.user) return;
    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch("/api/dashboard");
        if (!res.ok) throw new Error("Failed to load dashboard");
        const data = await res.json();
        setStats(data.stats);
        setActivity(data.recentActivity || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [session?.user]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-6 w-6 text-[#C8A951] animate-spin" />
      </div>
    );
  }

  const name = session?.user?.name?.split(" ")[0] || "there";

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          Jambo, {name} 👋
        </h2>
        <p className="text-white/50 mt-1">
          {stats
            ? `You've completed ${stats.quizCompleted} quiz${stats.quizCompleted !== 1 ? "zes" : ""} and earned ${stats.badgesEarned} badge${stats.badgesEarned !== 1 ? "s" : ""}. Keep learning!`
            : "Welcome to your voter education dashboard. Start learning about your rights and the electoral process."}
        </p>
      </motion.div>

      {error && (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-[#D62828]/10 border border-[#D62828]/20 text-[#D62828] text-sm">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="p-4 rounded-xl backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] animate-pulse"
            >
              <div className="h-4 w-20 bg-white/[0.06] rounded mb-3" />
              <div className="h-7 w-12 bg-white/[0.06] rounded" />
            </div>
          ))}
        </div>
      ) : stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Quizzes Completed"
            value={stats.quizCompleted}
            icon={BookOpen}
            color="#2A9D8F"
          />
          <StatCard
            label="Badges Earned"
            value={stats.badgesEarned}
            icon={Award}
            color="#C8A951"
          />
          <StatCard
            label="Chat Sessions"
            value={stats.chatSessions}
            icon={MessageSquare}
            color="#1D3557"
          />
          <StatCard
            label="Day Streak"
            value={stats.dailyStreak}
            icon={Flame}
            color="#D62828"
          />
        </div>
      ) : null}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Progress Ring */}
        <div
          className={cn(
            "p-6 rounded-2xl flex flex-col items-center justify-center gap-4",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <h3 className="text-white font-semibold text-sm">Learning Progress</h3>
          {loading ? (
            <div className="w-28 h-28 rounded-full bg-white/[0.03] animate-pulse" />
          ) : (
            <ProgressRing percentage={stats?.learningProgress ?? 0} />
          )}
          <p className="text-white/40 text-xs text-center">
            {stats?.learningProgress ?? 0}% of the voter education curriculum completed
          </p>
        </div>

        {/* Recent Activity */}
        <div
          className={cn(
            "p-6 rounded-2xl lg:col-span-2",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <h3 className="text-white font-semibold text-sm mb-4">Recent Activity</h3>
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 bg-white/[0.03] rounded-lg animate-pulse" />
              ))}
            </div>
          ) : activity.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="h-8 w-8 text-white/20 mx-auto mb-2" />
              <p className="text-white/40 text-sm">No activity yet.</p>
              <p className="text-white/25 text-xs mt-1">
                Complete quizzes, earn badges, and start learning!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
                >
                  <div className="h-8 w-8 rounded-full bg-[#C8A951]/10 flex items-center justify-center shrink-0">
                    <BookOpen className="h-3.5 w-3.5 text-[#C8A951]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/70 text-sm truncate">{item.description}</p>
                    <p className="text-white/30 text-xs">
                      {new Date(item.createdAt).toLocaleDateString("en-KE", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#2A9D8F]">
                    {item.score}/{item.total}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/learn"
          className={cn(
            "group p-5 rounded-2xl flex items-center gap-4 transition-all duration-300",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
            "hover:border-white/[0.15] hover:bg-white/[0.05]"
          )}
        >
          <div className="h-10 w-10 rounded-xl bg-[#006400]/20 flex items-center justify-center shrink-0">
            <BookOpen className="h-5 w-5 text-[#006400]" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-medium text-sm">Continue Learning</h4>
            <p className="text-white/40 text-xs mt-0.5">
              Explore your rights, positions, and the voting process
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-white/50 transition-colors" />
        </Link>
        <Link
          href="/chat"
          className={cn(
            "group p-5 rounded-2xl flex items-center gap-4 transition-all duration-300",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]",
            "hover:border-white/[0.15] hover:bg-white/[0.05]"
          )}
        >
          <div className="h-10 w-10 rounded-xl bg-[#2A9D8F]/20 flex items-center justify-center shrink-0">
            <MessageSquare className="h-5 w-5 text-[#2A9D8F]" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-medium text-sm">Ask Elimu</h4>
            <p className="text-white/40 text-xs mt-0.5">
              Chat with your AI voter education assistant
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-white/50 transition-colors" />
        </Link>
      </div>
    </div>
  );
}
