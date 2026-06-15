import Link from "next/link";
import { MessageCircle, Mail } from "lucide-react";

const learnLinks = [
  { label: "Your Rights", href: "/learn/rights" },
  { label: "Positions", href: "/learn/positions" },
  { label: "Electoral Process", href: "/learn/process" },
  { label: "Devolution", href: "/learn/devolution" },
];

const exploreLinks = [
  { label: "Candidates", href: "/explore/candidates" },
  { label: "Parties", href: "/explore/parties" },
  { label: "Counties", href: "/explore/counties" },
  { label: "Polling Stations", href: "/explore/stations" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/5">
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, #D62828 0%, #D62828 25%, #006400 50%, #C8A951 75%, #2A9D8F 100%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight mb-4"
            >
              <span className="text-[#D62828]">E</span>
              <span className="text-[#006400]">l</span>
              <span className="text-[#C8A951]">i</span>
              <span className="text-[#2A9D8F]">m</span>
              <span className="text-white">u</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mt-3">
              Empowering Kenyan voters with accessible, engaging, and
              comprehensive civic education. Know your rights, understand the
              process, and make your voice count.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Learn
            </h3>
            <ul className="space-y-2.5">
              {learnLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#C8A951] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#2A9D8F] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
              Connect
            </h3>
            <div className="space-y-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <span className="p-1.5 rounded-md bg-white/5 group-hover:bg-white/10 transition-colors">
                  <span className="text-sm font-bold">𝕏</span>
                </span>
                Twitter / X
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <span className="p-1.5 rounded-md bg-white/5 group-hover:bg-white/10 transition-colors">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </span>
                Facebook
              </a>
              <a
                href="mailto:hello@elimu.co.ke"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <span className="p-1.5 rounded-md bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                hello@elimu.co.ke
              </a>
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              >
                <span className="p-1.5 rounded-md bg-white/5 group-hover:bg-white/10 transition-colors">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>
            &copy; {new Date().getFullYear()} Elimu &mdash; Voter Education
            Platform. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-white/50 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white/50 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
