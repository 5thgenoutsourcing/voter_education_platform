"use client";

import { motion } from "motion/react";
import {
  BookOpen,
  Award,
  MessageSquare,
  Flame,
  ArrowRight,
  Bookmark,
  Brain,
  TrendingUp,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const statCards = [
  {
    label: "Quizzes Completed",
    value: "12",
    icon: BookOpen,
    color: "#2A9D8F",
  },
  {
    label: "Badges Earned",
    value: "5",
    icon: Award,
    color: "#C8A951",
  },
  {
    label: "Chat Sessions",
    value: "24",
    icon: MessageSquare,
    color: "#D62828",
  },
  {
    label: "Learning Streak",
    value: "7 days",
    icon: Flame,
    color: "#E76F51",
  },
];

const recentActivity = [
  {
    type: "quiz",
    title: "Rights & Freedoms Quiz",
    subtitle: "Scored 8/10 — 80%",
    time: "2 hours ago",
    color: "#2A9D8F",
  },
  {
    type: "chat",
    title: "Chat about Presidential candidates",
    subtitle: "Asked about election thresholds",
    time: "5 hours ago",
    color: "#D62828",
  },
  {
    type: "quiz",
    title: "Devolution Basics Quiz",
    subtitle: "Scored 9/10 — 90%",
    time: "Yesterday",
    color: "#006400",
  },
  {
    type: "chat",
    title: "Chat about polling stations",
    subtitle: "Found polling station in Nairobi",
    time: "2 days ago",
    color: "#C8A951",
  },
];

const resumeLearning = [
  {
    title: "Continue: Electoral Positions",
    description: "Learn about the 6 ballot papers you'll receive",
    href: "/learn/positions",
    progress: 60,
    color: "#006400",
  },
  {
    title: "Continue: Voting Process",
    description: "Step-by-step guide to casting your ballot",
    href: "/learn/process",
    progress: 30,
    color: "#D62828",
  },
];

const recommendedNext = [
  {
    title: "Explore Candidates in Your County",
    description: "See who's running for governor, senator, and more",
    href: "/explore/candidates",
    icon: TrendingUp,
    color: "#C8A951",
  },
  {
    title: "Take the Fake News Detector Challenge",
    description: "Test your ability to spot election misinformation",
    href: "/game/fake-news",
    icon: Brain,
    color: "#2A9D8F",
  },
];

function ProgressRing({
  percentage,
  size = 120,
  strokeWidth = 8,
}: {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#C8A951"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-white tabular-nums">
          {Math.round(percentage)}%
        </span>
        <span className="text-[10px] text-white/40 uppercase tracking-wider">
          Complete
        </span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Jambo, {session?.user?.name?.split(" ")[0] ?? "Learner"}!
          </h2>
          <p className="text-white/50 mt-1">
            Continue your journey to becoming an informed voter
          </p>
        </div>
        <ProgressRing percentage={42} size={100} strokeWidth={6} />
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className={cn(
              "p-5",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
              "hover:border-white/[0.15] transition-all duration-300"
            )}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
            >
              <stat.icon className="h-5 w-5" />
            </div>
            <div className="text-2xl font-bold text-white tabular-nums">
              {stat.value}
            </div>
            <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-[#C8A951]" />
              Continue Learning
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resumeLearning.map((item, i) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={cn(
                    "group p-5 transition-all duration-300",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
                    "hover:border-white/[0.15] hover:bg-white/[0.05]"
                  )}
                >
                  <h4 className="text-white font-semibold text-sm mb-1 group-hover:text-white/90">
                    {item.title}
                  </h4>
                  <p className="text-white/40 text-xs mb-3">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                      />
                    </div>
                    <span className="text-xs text-white/30 tabular-nums">
                      {item.progress}%
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#C8A951]" />
              Your Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className={cn(
                    "flex items-center gap-4 p-4 transition-all duration-300",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
                    "hover:border-white/[0.12]"
                  )}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${activity.color}20`,
                      color: activity.color,
                    }}
                  >
                    {activity.type === "quiz" ? (
                      <BookOpen className="h-5 w-5" />
                    ) : (
                      <MessageSquare className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium text-sm">
                      {activity.title}
                    </h4>
                    <p className="text-white/40 text-xs">{activity.subtitle}</p>
                  </div>
                  <span className="text-white/25 text-xs shrink-0">
                    {activity.time}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Next */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Brain className="h-5 w-5 text-[#C8A951]" />
              Recommended Next
            </h3>
            <div className="space-y-3">
              {recommendedNext.map((item, i) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={cn(
                    "group block p-5 transition-all duration-300",
                    "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl",
                    "hover:border-white/[0.15] hover:bg-white/[0.05]"
                  )}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{
                      backgroundColor: `${item.color}20`,
                      color: item.color,
                    }}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-white/40 text-xs mb-3">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C8A951] group-hover:gap-2 transition-all">
                    Start
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Learning tip */}
          <div
            className={cn(
              "p-5",
              "backdrop-blur-2xl bg-[#C8A951]/5 border border-[#C8A951]/10 rounded-2xl"
            )}
          >
            <p className="text-xs text-[#C8A951] font-medium uppercase tracking-wider mb-2">
              Did you know?
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              Kenya uses 6 ballot papers in the general election. Practice with
              our simulator to avoid common mistakes that can spoil your vote.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
