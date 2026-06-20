"use client";

import { useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { X, User, LogOut, Settings, LayoutDashboard } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  href?: string;
  children?: { label: string; href: string; accent?: string }[];
}

const navigation: NavLink[] = [
  {
    label: "Learn",
    children: [
      { label: "Rights", href: "/learn/rights", accent: "#D62828" },
      { label: "Positions", href: "/learn/positions", accent: "#006400" },
      { label: "Process", href: "/learn/process", accent: "#C8A951" },
      { label: "Devolution", href: "/learn/devolution", accent: "#2A9D8F" },
    ],
  },
  {
    label: "Explore",
    children: [
      { label: "Candidates", href: "/explore/candidates", accent: "#D62828" },
      { label: "Parties", href: "/explore/parties", accent: "#006400" },
      { label: "Counties", href: "/explore/counties", accent: "#C8A951" },
      { label: "Stations", href: "/explore/stations", accent: "#2A9D8F" },
      { label: "Who Represents Me", href: "/explore/who-represents-me", accent: "#D62828" },
      { label: "Town Halls", href: "/explore/town-halls", accent: "#006400" },
    ],
  },
  {
    label: "Games",
    children: [
      { label: "Fake News Detector", href: "/game/fake-news", accent: "#D62828" },
      { label: "Rights Quest", href: "/game/quest", accent: "#C8A951" },
      { label: "Practice Vote", href: "/practice-vote", accent: "#006400" },
      { label: "Leaderboard", href: "/leaderboard", accent: "#2A9D8F" },
    ],
  },
  {
    label: "Community",
    children: [
      { label: "Mtaani", href: "/mtaani", accent: "#D62828" },
      { label: "Media Literacy", href: "/media-literacy", accent: "#006400" },
      { label: "Volunteer", href: "/volunteer", accent: "#C8A951" },
      { label: "Report Issue", href: "/report", accent: "#E76F51" },
    ],
  },
  { label: "Chat", href: "/chat" },
  { label: "Timeline", href: "/timeline" },
];

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const { data: session } = useSession();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  const sidebarVariants = {
    closed: { x: "100%", opacity: 0 },
    open: {
      x: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 300, damping: 30 },
    },
    exit: {
      x: "100%",
      opacity: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 30 },
    },
  };

  const overlayVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.3 },
    }),
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <motion.div
            className="absolute inset-0 backdrop-blur-3xl bg-[#0A0A0A]/95"
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="exit"
            onClick={onClose}
          />

          <motion.nav
            className="absolute right-0 top-0 h-full w-[85vw] max-w-sm bg-[#0A0A0A]/95 border-l border-white/10 flex flex-col"
            variants={sidebarVariants}
            initial="closed"
            animate="open"
            exit="exit"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <Link
                href="/"
                className="text-xl font-bold tracking-tight"
                onClick={onClose}
              >
                <span className="text-[#D62828]">E</span>
                <span className="text-[#006400]">l</span>
                <span className="text-[#C8A951]">i</span>
                <span className="text-[#2A9D8F]">m</span>
                <span className="text-white">u</span>
              </Link>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-1">
              {navigation.map((item, idx) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  custom={idx}
                >
                  {item.children ? (
                    <div className="mb-2">
                      <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-2 px-2">
                        {item.label}
                      </p>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          <span
                            className="h-2 w-2 rounded-full flex-shrink-0"
                            style={{ backgroundColor: child.accent }}
                          />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      href={item.href!}
                      onClick={onClose}
                      className={cn(
                        "flex items-center px-3 py-2.5 rounded-lg text-sm transition-colors",
                        "text-white/70 hover:text-white hover:bg-white/5",
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="border-t border-white/10 px-6 py-4 space-y-2">
              {session?.user ? (
                <>
                  <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D62828] to-[#C8A951] flex items-center justify-center text-xs font-bold">
                      {session.user.name?.charAt(0) ?? "U"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {session.user.name}
                      </p>
                      <p className="text-xs text-white/40 truncate">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                  <Link
                    href="/profile"
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </Link>
                  <Link
                    href="/settings"
                    onClick={onClose}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      onClose();
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#D62828] hover:bg-[#D62828]/10 transition-colors w-full"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link
                    href="/login"
                    onClick={onClose}
                    className="flex-1 py-2.5 text-center text-sm rounded-lg border border-white/10 text-white/80 hover:text-white hover:border-white/20 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    onClick={onClose}
                    className="flex-1 py-2.5 text-center text-sm rounded-lg bg-[#D62828] text-white hover:bg-[#D62828]/90 transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
