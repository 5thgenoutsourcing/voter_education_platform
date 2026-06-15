"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  MapPin,
  Users,
  ArrowUpRight,
  Star,
  Shield,
  Search,
  Clock,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { counties } from "@/lib/data/counties";

const opportunities = [
  {
    id: "vol-001",
    title: "Become an Election Observer",
    organization: "Elections Observation Group (ELOG)",
    location: "Nairobi City",
    date: "August 10, 2027",
    description:
      "Join Kenya's largest domestic election observation mission. Observe polling stations across Nairobi, monitor the counting process, and contribute to free and fair elections. Training provided.",
    featured: true,
    externalUrl: "https://elog.or.ke",
  },
  {
    id: "vol-002",
    title: "Voter Education Facilitator",
    organization: "IEBC — Voter Education Partnership",
    location: "Kisumu",
    date: "July 15 — August 5, 2027",
    description:
      "Conduct voter education sessions at community centres, schools, and places of worship in Kisumu County. Train citizens on the voting process, the six ballot papers, and their constitutional rights.",
    featured: false,
    externalUrl: "https://www.iebc.or.ke",
  },
  {
    id: "vol-003",
    title: "Civic Education Trainer",
    organization: "Katiba Institute",
    location: "Mombasa",
    date: "July — August 2027",
    description:
      "Train community groups in Mombasa on the Constitution, devolution, and citizen participation. Materials and facilitation guide provided. Focus on coastal communities.",
    featured: false,
    externalUrl: "https://katibainstitute.org",
  },
  {
    id: "vol-004",
    title: "Digital Media Monitor",
    organization: "PesaCheck",
    location: "Remote / Online",
    date: "Ongoing",
    description:
      "Monitor social media platforms for election-related misinformation and disinformation. Flag suspicious content, assist with fact-checking, and help maintain Kenya's information integrity during the election period.",
    featured: false,
    externalUrl: "https://pesacheck.org",
  },
  {
    id: "vol-005",
    title: "Peace Ambassador",
    organization: "National Cohesion and Integration Commission (NCIC)",
    location: "Nakuru",
    date: "June — September 2027",
    description:
      "Promote peaceful elections through community dialogue, conflict resolution, and inter-community bridge-building. Work in Nakuru's diverse communities to prevent electoral violence.",
    featured: false,
    externalUrl: "https://www.cohesion.or.ke",
  },
  {
    id: "vol-006",
    title: "Accessibility Support Volunteer",
    organization: "United Disabled Persons of Kenya",
    location: "Kiambu",
    date: "August 9–10, 2027",
    description:
      "Assist persons with disabilities in accessing polling stations, understanding the voting process, and exercising their right to vote independently or with assistance of their choice.",
    featured: false,
    externalUrl: "",
  },
  {
    id: "vol-007",
    title: "Results Transparency Monitor",
    organization: "Kenya Human Rights Commission (KHRC)",
    location: "Uasin Gishu",
    date: "August 10–16, 2027",
    description:
      "Monitor the results transmission and tallying process at constituency and county tallying centres. Document any irregularities, observe the counting process, and contribute to transparency reports.",
    featured: false,
    externalUrl: "https://khrc.or.ke",
  },
  {
    id: "vol-008",
    title: "Women's Voter Mobilisation",
    organization: "FIDA Kenya",
    location: "Kakamega",
    date: "July — August 2027",
    description:
      "Mobilise and educate women voters in Kakamega County about their electoral rights, the positions on the ballot, and the importance of women's participation in the electoral process.",
    featured: false,
    externalUrl: "https://fidakenya.org",
  },
  {
    id: "vol-009",
    title: "Youth Election Ambassador",
    organization: "IEBC Youth Advisory Committee",
    location: "Nairobi City",
    date: "July — September 2027",
    description:
      "Lead youth voter mobilisation campaigns on social media and university campuses. Engage first-time voters, debunk misinformation, and encourage youth participation in Kenya's 2027 election.",
    featured: false,
    externalUrl: "https://www.iebc.or.ke",
  },
  {
    id: "vol-010",
    title: "Post-Election Reconciliation Facilitator",
    organization: "Kenya National Commission on Human Rights (KNCHR)",
    location: "Multiple Counties",
    date: "September — December 2027",
    description:
      "Facilitate post-election reconciliation dialogues in communities affected by electoral tensions. Training in restorative justice, conflict mediation, and trauma-informed approaches provided.",
    featured: false,
    externalUrl: "https://www.knchr.org",
  },
];

export default function VolunteerPage() {
  const [filterCounty, setFilterCounty] = useState("All Counties");

  const filtered = useMemo(() => {
    if (filterCounty === "All Counties") return opportunities;
    return opportunities.filter(
      (o) =>
        o.location.includes(filterCounty) ||
        o.location === "Multiple Counties" ||
        o.location === "Remote / Online"
    );
  }, [filterCounty]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Volunteer Opportunities</h1>
        <p className="text-white/40">
          Contribute to Kenya&apos;s democracy. Find volunteer roles with civil society, IEBC, and community organisations.
        </p>
      </div>

      <div className={cn(
        "p-5 rounded-2xl",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <select
          value={filterCounty}
          onChange={(e) => setFilterCounty(e.target.value)}
          className={cn(
            "px-4 py-2.5 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
            "bg-white/[0.05] border border-white/[0.08]",
            "focus:outline-none focus:border-[#C8A951]/50 transition-all"
          )}
        >
          <option value="All Counties" className="bg-[#1a1a2e]">All Counties</option>
          {counties.map((c) => (
            <option key={c.id} value={c.name} className="bg-[#1a1a2e]">{c.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((opp, i) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className={cn(
              "p-5 rounded-2xl transition-all duration-300 relative overflow-hidden",
              "backdrop-blur-2xl bg-white/[0.03] border shadow-2xl",
              opp.featured
                ? "border-[#C8A951]/40 shadow-[0_0_25px_rgba(200,169,81,0.12)]"
                : "border-white/[0.08] hover:border-white/[0.15]"
            )}
          >
            {opp.featured && (
              <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20">
                <Star className="w-3 h-3 text-[#C8A951]" />
                <span className="text-[#C8A951] text-[10px] font-medium">Featured</span>
              </div>
            )}

            <h3 className="text-white font-bold text-base mb-3 pr-24">
              {opp.title}
            </h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-white/40">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                {opp.organization}
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {opp.location}
              </div>
              <div className="flex items-center gap-2 text-xs text-white/40">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                {opp.date}
              </div>
            </div>

            <p className="text-white/50 text-sm leading-relaxed mb-5">
              {opp.description}
            </p>

            {opp.externalUrl ? (
              <a
                href={opp.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium",
                  "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
                )}
              >
                Sign Up <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium",
                  "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.1] text-white/50",
                  "hover:bg-white/[0.08] transition-colors"
                )}
              >
                Contact for Details
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-12 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <Users className="w-14 h-14 text-white/10 mx-auto mb-4" />
          <p className="text-white/40">
            No volunteer opportunities found for {filterCounty}.
          </p>
        </motion.div>
      )}
    </div>
  );
}
