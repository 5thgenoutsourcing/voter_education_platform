"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  GraduationCap,
  Compass,
  MessageSquare,
  Vote,
  Calendar,
  Gamepad2,
  Trophy,
  Users,
  AlertTriangle,
  ShieldCheck,
  HeartHandshake,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LogOut,
  User,
  Settings,
  Ellipsis,
} from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

interface NavGroup {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children?: { label: string; href: string; icon?: React.ComponentType<{ className?: string }> }[];
}

const sidebarNav: NavGroup[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Learn",
    icon: GraduationCap,
    children: [
      { label: "Rights", href: "/learn/rights" },
      { label: "Positions", href: "/learn/positions" },
      { label: "Process", href: "/learn/process" },
      { label: "Devolution", href: "/learn/devolution" },
    ],
  },
  {
    label: "Explore",
    icon: Compass,
    children: [
      { label: "Candidates", href: "/explore/candidates" },
      { label: "Parties", href: "/explore/parties" },
      { label: "Counties", href: "/explore/counties" },
      { label: "Stations", href: "/explore/stations" },
      { label: "Who Represents Me", href: "/explore/who-represents-me" },
      { label: "Town Halls", href: "/explore/town-halls" },
    ],
  },
  {
    label: "AI Chat",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    label: "Practice Vote",
    href: "/practice-vote",
    icon: Vote,
  },
  {
    label: "Timeline",
    href: "/timeline",
    icon: Calendar,
  },
  {
    label: "Games",
    icon: Gamepad2,
    children: [
      { label: "Fake News Detector", href: "/game/fake-news" },
      { label: "Rights Quest", href: "/game/quest" },
    ],
  },
  {
    label: "Leaderboard",
    href: "/leaderboard",
    icon: Trophy,
  },
  {
    label: "Mtaani Community",
    href: "/mtaani",
    icon: Users,
  },
  {
    label: "Report Issue",
    href: "/report",
    icon: AlertTriangle,
  },
  {
    label: "Media Literacy",
    href: "/media-literacy",
    icon: ShieldCheck,
  },
  {
    label: "Volunteer",
    href: "/volunteer",
    icon: HeartHandshake,
  },
];

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/learn": "Voter Education",
  "/learn/rights": "Constitutional Rights",
  "/learn/positions": "Electoral Positions",
  "/learn/process": "Voting Process",
  "/learn/devolution": "Devolution",
  "/chat": "AI Chat",
  "/practice-vote": "Practice Vote",
  "/timeline": "Election Timeline",
  "/leaderboard": "Leaderboard",
  "/mtaani": "Mtaani Community",
  "/report": "Report Issue",
  "/media-literacy": "Media Literacy",
  "/volunteer": "Volunteer",
  "/profile": "Profile",
  "/settings": "Settings",
  "/explore/candidates": "Candidates",
  "/explore/parties": "Parties",
  "/explore/counties": "Counties",
  "/explore/stations": "Polling Stations",
  "/explore/who-represents-me": "Who Represents Me",
  "/explore/town-halls": "Town Halls",
  "/game/fake-news": "Fake News Detector",
  "/game/quest": "Rights Quest",
};

function getPageTitle(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  for (const [path, title] of Object.entries(pageTitles)) {
    if (pathname.startsWith(path) && path !== "/dashboard") return title;
  }
  return "Dashboard";
}

const bottomTabLinks = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Learn", href: "/learn", icon: GraduationCap },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Chat", href: "/chat", icon: MessageSquare },
  { label: "More", href: "#", icon: Ellipsis },
];

const moreMenuGroups = [
  {
    label: "Games",
    children: [
      { label: "Fake News Detector", href: "/game/fake-news" },
      { label: "Rights Quest", href: "/game/quest" },
    ],
  },
  { label: "Timeline", href: "/timeline" },
  { label: "Practice Vote", href: "/practice-vote" },
  { label: "Leaderboard", href: "/leaderboard" },
  { label: "Mtaani Community", href: "/mtaani" },
  { label: "Report Issue", href: "/report" },
  { label: "Media Literacy", href: "/media-literacy" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Profile", href: "/profile" },
];

function SidebarLink({
  href,
  icon: Icon,
  label,
  isActive,
  isChild,
}: {
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  isActive: boolean;
  isChild?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
        isChild && "pl-10",
        isActive
          ? "bg-[#C8A951]/10 text-[#C8A951] font-medium border-l-[3px] border-l-[#C8A951]"
          : "text-white/50 hover:text-white hover:bg-white/[0.04] border-l-[3px] border-l-transparent"
      )}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      <span className="truncate">{label}</span>
    </Link>
  );
}

function NavGroupItem({
  group,
  pathname,
}: {
  group: NavGroup;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);

  const hasChildren = !!group.children?.length;
  const isActive = group.href
    ? pathname === group.href || pathname.startsWith(group.href + "/")
    : group.children?.some(
        (c) => pathname === c.href || pathname.startsWith(c.href + "/")
      );

  useEffect(() => {
    if (isActive) setOpen(true);
  }, [isActive]);

  if (!hasChildren && group.href) {
    return (
      <SidebarLink
        href={group.href}
        icon={group.icon}
        label={group.label}
        isActive={isActive ?? false}
      />
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
          isActive
            ? "text-[#C8A951] font-medium"
            : "text-white/50 hover:text-white hover:bg-white/[0.04]"
        )}
      >
        <group.icon className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left truncate">{group.label}</span>
        <motion.div
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="py-1 space-y-1">
              {group.children?.map((child) => (
                <SidebarLink
                  key={child.href}
                  href={child.href}
                  label={child.label}
                  isActive={
                    pathname === child.href ||
                    pathname.startsWith(child.href + "/")
                  }
                  isChild
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    setSidebarOpen(false);
    setMoreMenuOpen(false);
  }, [pathname]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <div className="flex flex-col items-center gap-4">
          <svg
            className="animate-spin h-8 w-8 text-[#C8A951]"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <p className="text-white/40 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session?.user) return null;

  const pageTitle = getPageTitle(pathname);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <div className="gradient-mesh fixed inset-0 pointer-events-none" />

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 border-r border-white/[0.06] backdrop-blur-2xl bg-[#0a0a0f]/80">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-white/[0.06]">
            <Link href="/dashboard">
              <span className="text-xl font-bold tracking-tight">
                <span className="text-[#D62828]">E</span>
                <span className="text-[#006400]">l</span>
                <span className="text-[#C8A951]">i</span>
                <span className="text-[#2A9D8F]">m</span>
                <span className="text-white/90">u</span>
              </span>
            </Link>
          </div>

          <nav
            className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 sidebar-scroll"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(255,255,255,0.08) transparent",
            }}
          >
            {sidebarNav.map((group) => (
              <NavGroupItem
                key={group.label}
                group={group}
                pathname={pathname}
              />
            ))}
          </nav>

                  <div className="border-t border-white/[0.06] bg-white/[0.015] px-3 py-4 space-y-1">
            <Link
              href="/profile"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                pathname === "/profile"
                  ? "bg-[#C8A951]/10 text-[#C8A951] font-medium border-l-[3px] border-l-[#C8A951]"
                  : "text-white/50 hover:text-white hover:bg-white/[0.04] border-l-[3px] border-l-transparent"
              )}
            >
              <User className="h-4 w-4" />
              Profile
            </Link>
            <Link
              href="/settings"
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                pathname === "/settings"
                  ? "bg-[#C8A951]/10 text-[#C8A951] font-medium border-l-[3px] border-l-[#C8A951]"
                  : "text-white/50 hover:text-white hover:bg-white/[0.04] border-l-[3px] border-l-transparent"
              )}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
            <button
              onClick={() => signOut()}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-[#D62828] hover:bg-[#D62828]/5 transition-all duration-200 border-l-[3px] border-l-transparent"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen lg:pl-0">
          {/* Header */}
          <header className="lg:hidden sticky top-0 z-40 backdrop-blur-2xl bg-[#0a0a0f]/80 border-b border-white/[0.06]">
            <div className="flex items-center justify-between px-6 py-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 -ml-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h1 className="text-lg font-bold text-white">{pageTitle}</h1>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#D62828] to-[#C8A951] flex items-center justify-center text-xs font-bold text-white">
                {session.user.name?.charAt(0) ?? "U"}
              </div>
            </div>
          </header>

          {/* Desktop header */}
          <header className="hidden lg:flex items-center justify-between px-8 py-5 border-b border-white/[0.06]">
            <h1 className="text-2xl font-bold text-white">{pageTitle}</h1>
            <div className="flex items-center gap-4">
              <Link
                href="/profile"
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D62828] to-[#C8A951] flex items-center justify-center text-xs font-bold text-white">
                  {session.user.name?.charAt(0) ?? "U"}
                </div>
                <span className="max-w-[120px] truncate hidden xl:block">
                  {session.user.name}
                </span>
              </Link>
            </div>
          </header>

          {/* Mobile sidebar overlay */}
          <AnimatePresence>
            {sidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
                  onClick={() => setSidebarOpen(false)}
                />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="fixed top-0 left-0 bottom-0 z-50 w-72 max-w-[85vw] backdrop-blur-2xl bg-[#0a0a0f]/95 border-r border-white/[0.06] lg:hidden overflow-y-auto sidebar-scroll"
                  style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.08) transparent" }}
                >
                  <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
                    <Link href="/dashboard">
                      <span className="text-xl font-bold tracking-tight">
                        <span className="text-[#D62828]">E</span>
                        <span className="text-[#006400]">l</span>
                        <span className="text-[#C8A951]">i</span>
                        <span className="text-[#2A9D8F]">m</span>
                        <span className="text-white/90">u</span>
                      </span>
                    </Link>
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                      aria-label="Close sidebar"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <nav className="px-3 py-4 space-y-1.5">
                    {sidebarNav.map((group) => (
                      <NavGroupItem
                        key={group.label}
                        group={group}
                        pathname={pathname}
                      />
                    ))}
                  </nav>

          <div className="border-t border-white/[0.06] bg-white/[0.015] px-3 py-4 space-y-1">
                    <Link
                      href="/profile"
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                        pathname === "/profile"
                          ? "bg-[#C8A951]/10 text-[#C8A951] font-medium border-l-[3px] border-l-[#C8A951]"
                          : "text-white/50 hover:text-white hover:bg-white/[0.04] border-l-[3px] border-l-transparent"
                      )}
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                        pathname === "/settings"
                          ? "bg-[#C8A951]/10 text-[#C8A951] font-medium border-l-[3px] border-l-[#C8A951]"
                          : "text-white/50 hover:text-white hover:bg-white/[0.04] border-l-[3px] border-l-transparent"
                      )}
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        signOut();
                        setSidebarOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-[#D62828] hover:bg-[#D62828]/5 transition-all duration-200 border-l-[3px] border-l-transparent"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Page content */}
          <main className="flex-1 px-6 py-6 max-lg:pb-24">{children}</main>
        </div>
      </div>

      {/* Mobile bottom tab bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-2xl bg-[#0a0a0f]/90 border-t border-white/[0.06]">
        <div className="flex items-center justify-around px-2 py-1.5">
          {bottomTabLinks.map((tab) => {
            const isMore = tab.label === "More";
            const isActive = tab.href === "#"
              ? moreMenuOpen
              : tab.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(tab.href);

            if (isMore) {
              return (
                <button
                  key="more"
                  onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                  className={cn(
                    "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-xs transition-colors min-w-0",
                    isActive
                      ? "text-[#C8A951]"
                      : "text-white/40 hover:text-white/60"
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-xs transition-colors min-w-0",
                  isActive
                    ? "text-[#C8A951]"
                    : "text-white/40 hover:text-white/60"
                )}
              >
                <tab.icon className="h-4 w-4" />
                <span className="truncate">{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* More menu overlay */}
      <AnimatePresence>
        {moreMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setMoreMenuOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 z-50 max-h-[70vh] overflow-y-auto rounded-t-2xl backdrop-blur-2xl bg-[#0a0a0f]/95 border-t border-white/[0.06]"
              style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(255,255,255,0.08) transparent" }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
                <h2 className="text-lg font-bold text-white">More</h2>
                <button
                  onClick={() => setMoreMenuOpen(false)}
                  className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="px-3 py-4 space-y-3">
                {moreMenuGroups.map((item, i) => {
                  if ("children" in item && item.children) {
                    return (
                      <div key={item.label}>
                        <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-2 px-3">
                          {item.label}
                        </p>
                        <div className="space-y-1">
                          {(item as { label: string; children: { label: string; href: string }[] }).children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMoreMenuOpen(false)}
                              className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                                pathname === child.href || pathname.startsWith(child.href + "/")
                                  ? "bg-[#C8A951]/10 text-[#C8A951] font-medium"
                                  : "text-white/70 hover:text-white hover:bg-white/[0.04]"
                              )}
                            >
                              <Gamepad2 className="h-4 w-4" />
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  const link = item as { label: string; href: string };
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMoreMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                        pathname === link.href || pathname.startsWith(link.href + "/")
                          ? "bg-[#C8A951]/10 text-[#C8A951] font-medium"
                          : "text-white/70 hover:text-white hover:bg-white/[0.04]"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="pb-8" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
