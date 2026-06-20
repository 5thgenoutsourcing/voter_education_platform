"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  ChevronDown,
  User,
  LogOut,
  Settings,
} from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

interface DropdownItem {
  label: string;
  href: string;
  accent?: string;
}

interface NavDropdown {
  label: string;
  children: DropdownItem[];
}

const learnDropdown: NavDropdown = {
  label: "Learn",
  children: [
    { label: "Rights", href: "/learn/rights", accent: "#D62828" },
    { label: "Positions", href: "/learn/positions", accent: "#006400" },
    { label: "Process", href: "/learn/process", accent: "#C8A951" },
    { label: "Devolution", href: "/learn/devolution", accent: "#2A9D8F" },
  ],
};

const exploreDropdown: NavDropdown = {
  label: "Explore",
  children: [
    { label: "Candidates", href: "/explore/candidates", accent: "#D62828" },
    { label: "Parties", href: "/explore/parties", accent: "#006400" },
    { label: "Counties", href: "/explore/counties", accent: "#C8A951" },
    { label: "Stations", href: "/explore/stations", accent: "#2A9D8F" },
    { label: "Who Represents Me", href: "/explore/who-represents-me", accent: "#D62828" },
    { label: "Town Halls", href: "/explore/town-halls", accent: "#006400" },
  ],
};

const gamesDropdown: NavDropdown = {
  label: "Games",
  children: [
    { label: "Fake News Detector", href: "/game/fake-news", accent: "#D62828" },
    { label: "Rights Quest", href: "/game/quest", accent: "#C8A951" },
    { label: "Practice Vote", href: "/practice-vote", accent: "#006400" },
    { label: "Leaderboard", href: "/leaderboard", accent: "#2A9D8F" },
  ],
};

const communityDropdown: NavDropdown = {
  label: "Community",
  children: [
    { label: "Mtaani", href: "/mtaani", accent: "#D62828" },
    { label: "Media Literacy", href: "/media-literacy", accent: "#006400" },
    { label: "Volunteer", href: "/volunteer", accent: "#C8A951" },
    { label: "Report Issue", href: "/report", accent: "#E76F51" },
  ],
};

const mainLinks = [
  { label: "Chat", href: "/chat" },
  { label: "Timeline", href: "/timeline" },
];

function DropdownMenu({
  dropdown,
  onClose,
}: {
  dropdown: NavDropdown;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.96 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute top-full left-0 mt-2 w-56 backdrop-blur-2xl backdrop-saturate-200 bg-[#0A0A0A]/90 border border-white/10 rounded-xl shadow-2xl shadow-black/50 py-2 overflow-hidden"
    >
      {dropdown.children.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span
            className="h-1.5 w-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: item.accent }}
          />
          {item.label}
        </Link>
      ))}
    </motion.div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line
    setActiveDropdown(null);
    setUserMenuOpen(false);
  }, [pathname]);

  const handleDropdownEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(label);
  };

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleUserMenuEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setUserMenuOpen(true);
  };

  const handleUserMenuLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setUserMenuOpen(false);
    }, 150);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const isDropdownActive = (dropdown: NavDropdown) =>
    dropdown.children.some((c) => isActive(c.href));

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#0A0A0A]/80 border-b border-white/5">
        <nav className="mx-auto max-w-7xl flex items-center justify-between h-16 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="text-xl font-bold tracking-tight">
              <span className="text-[#D62828]">E</span>
              <span className="text-[#006400]">l</span>
              <span className="text-[#C8A951]">i</span>
              <span className="text-[#2A9D8F]">m</span>
              <span className="text-white/90">u</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-0.5" ref={dropdownRef}>
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("learn")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-colors",
                  activeDropdown === "learn" || isDropdownActive(learnDropdown)
                    ? "text-white bg-white/5"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
              >
                Learn
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    activeDropdown === "learn" && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {activeDropdown === "learn" && (
                  <DropdownMenu
                    dropdown={learnDropdown}
                    onClose={() => setActiveDropdown(null)}
                  />
                )}
              </AnimatePresence>
            </div>

            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("explore")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-colors",
                  activeDropdown === "explore" || isDropdownActive(exploreDropdown)
                    ? "text-white bg-white/5"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
              >
                Explore
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    activeDropdown === "explore" && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {activeDropdown === "explore" && (
                  <DropdownMenu
                    dropdown={exploreDropdown}
                    onClose={() => setActiveDropdown(null)}
                  />
                )}
              </AnimatePresence>
            </div>

            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("games")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-colors",
                  activeDropdown === "games" || isDropdownActive(gamesDropdown)
                    ? "text-white bg-white/5"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
              >
                Games
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    activeDropdown === "games" && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {activeDropdown === "games" && (
                  <DropdownMenu
                    dropdown={gamesDropdown}
                    onClose={() => setActiveDropdown(null)}
                  />
                )}
              </AnimatePresence>
            </div>

            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter("community")}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                className={cn(
                  "flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-colors",
                  activeDropdown === "community" || isDropdownActive(communityDropdown)
                    ? "text-white bg-white/5"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
              >
                Community
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    activeDropdown === "community" && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {activeDropdown === "community" && (
                  <DropdownMenu
                    dropdown={communityDropdown}
                    onClose={() => setActiveDropdown(null)}
                  />
                )}
              </AnimatePresence>
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm transition-colors",
                  isActive(link.href)
                    ? "text-[#C8A951] bg-[#C8A951]/5"
                    : "text-white/60 hover:text-white hover:bg-white/5",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2" ref={userMenuRef}>
            {session?.user ? (
              <div
                className="relative"
                onMouseEnter={handleUserMenuEnter}
                onMouseLeave={handleUserMenuLeave}
              >
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[#D62828] to-[#C8A951] flex items-center justify-center text-xs font-bold text-white">
                    {session.user.name?.charAt(0) ?? "U"}
                  </div>
                  <span className="max-w-[100px] truncate">
                    {session.user.name}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3 w-3 transition-transform duration-200",
                      userMenuOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full right-0 mt-2 w-48 backdrop-blur-2xl backdrop-saturate-200 bg-[#0A0A0A]/90 border border-white/10 rounded-xl shadow-2xl shadow-black/50 py-2 overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-white/5">
                        <p className="text-xs font-medium text-white truncate">
                          {session.user.name}
                        </p>
                        <p className="text-xs text-white/40 truncate">
                          {session.user.email}
                        </p>
                      </div>
                      <Link
                        href="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        href="/settings"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        <Settings className="h-4 w-4" />
                        Settings
                      </Link>
                      <button
                        onClick={() => {
                          signOut();
                          setUserMenuOpen(false);
                        }}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#D62828] hover:bg-[#D62828]/10 transition-colors w-full"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm rounded-lg border border-white/10 text-white/80 hover:text-white hover:border-white/20 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm rounded-lg bg-[#D62828] text-white hover:bg-[#D62828]/90 transition-colors"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 -mr-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
