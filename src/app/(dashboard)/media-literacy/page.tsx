"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, Image, GitCompare, ShieldCheck, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type MediaSection = {
  icon: typeof Search;
  title: string;
  description: string;
  tips: string[];
  example: string;
};

type TrustResource = {
  name: string;
  url: string;
};

const FALLBACK_SECTIONS: MediaSection[] = [
  {
    icon: Search,
    title: "Verify Sources",
    description: "Always check where information comes from before sharing it.",
    tips: [
      "Check if the source is an official IEBC communication. Look for the IEBC logo, official website (www.iebc.or.ke), and verified social media handles (@IEBCKenya).",
      "Verify news with multiple reputable outlets: Daily Nation (www.nation.africa), The Standard (www.standardmedia.co.ke), Citizen TV, KTN, KBC, and other accredited media houses.",
      "Be suspicious of forwarded WhatsApp messages, TikTok videos, and Facebook posts from pages you don't recognise. Use the 'Forwarded many times' label as a red flag.",
      "Check the publication date — old news recycled as current information is a common disinformation tactic during elections.",
    ],
    example: "A WhatsApp message claims 'IEBC has moved the election date to November'. Check IEBC's official website and Twitter — if it's not there, it's fake. The Constitution fixes the election date.",
  },
  {
    icon: Image,
    title: "Check Images",
    description: "Images and videos can be manipulated or taken out of context.",
    tips: [
      "Use reverse image search (Google Images, TinEye) to check if a photo has been used before in a different context. Many election fake news posts use old photos from different elections or countries.",
      "Look for visual inconsistencies: unnatural shadows, mismatched lighting, cut-off text, blurred edges around faces (common in deepfakes), and pixelated areas on what should be official documents.",
      "Check video metadata — when and where was it filmed? Does the background match the claimed location? A video claiming to show 'Nairobi today' with a different skyline or street signs is suspect.",
      "Be wary of AI-generated images of candidates. Look for distorted hands, unnatural facial features, inconsistent backgrounds, or text that doesn't make sense.",
    ],
    example: "A photo circulates showing a ballot box being stuffed with papers. Reverse-image search reveals the same photo was used in a different country's election 5 years ago.",
  },
  {
    icon: GitCompare,
    title: "Cross-Reference Claims",
    description: "Don't rely on a single source — verify claims across multiple trusted channels.",
    tips: [
      "Cross-check candidate claims with their official manifesto published on the IEBC portal. If a candidate makes a promise that contradicts their published manifesto, something is amiss.",
      "Use fact-checking organisations: PesaCheck (www.pesacheck.org), Africa Check (www.africacheck.org), and the IEBC's own Rapid Response Team debunk election misinformation.",
      "Compare statistics cited in political ads with official data from KNBS (www.knbs.or.ke), the World Bank, or the relevant government ministry. Fake statistics without a source are red flags.",
      "If a claim involves the Constitution (e.g., 'the President can postpone elections'), look up the actual constitutional article. The Kenya Law website (www.kenyalaw.org) has the full text.",
    ],
    example: "A candidate claims 'my opponent has 500% more corruption cases'. Check the EACC website (www.eacc.go.ke) — open cases are public record. If no such records exist, the claim is fabricated.",
  },
  {
    icon: ShieldCheck,
    title: "Report Misinformation",
    description: "When you spot fake news, report it. Don't let it spread unchallenged.",
    tips: [
      "Report election misinformation to the IEBC through their official complaints channel, the National Cohesion and Integration Commission (NCIC), or the Directorate of Criminal Investigations (DCI) cybercrime unit.",
      "Use platform reporting tools: Facebook, X, TikTok, YouTube, and WhatsApp all have 'Report Misinformation' buttons. Flag the content, don't engage with it.",
      "Share correct information with your network. If you see fake news spreading in a WhatsApp group, post a polite correction with a link to the verified source.",
      "Educate others: the more Kenyans who know how to spot fake news, the harder it is for disinformation to influence our elections. Share media literacy tips with family and neighbours.",
    ],
    example: "You receive a viral message claiming 'IEBC officials arrested for rigging in Mandera'. Before forwarding, check — if no credible news outlet reports it, report the message as misinformation on WhatsApp and share the correct status with your group.",
  },
];

const FALLBACK_TRUST_LOGOS: TrustResource[] = [
  { name: "PesaCheck", url: "https://pesacheck.org" },
  { name: "IEBC", url: "https://www.iebc.or.ke" },
  { name: "Africa Check", url: "https://africacheck.org" },
  { name: "NCIC", url: "https://www.cohesion.or.ke" },
  { name: "Kenya Law", url: "https://www.kenyalaw.org" },
];

export default function MediaLiteracyPage() {
  const [sections, setSections] = useState<MediaSection[]>(FALLBACK_SECTIONS);
  const [trustLogos, setTrustLogos] = useState<TrustResource[]>(FALLBACK_TRUST_LOGOS);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch("/api/data/media-literacy");
        if (!res.ok) throw new Error("Failed to load content");
        const data = await res.json();
        if (data.sections?.length) setSections(data.sections);
        if (data.trustLogos?.length) setTrustLogos(data.trustLogos);
      } catch {
        // Use fallback data — educational content is static for now
      }
    }
    fetchContent();
  }, []);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Media Literacy</h1>
        <p className="text-white/40">
          Learn how to spot election misinformation, verify claims, and protect Kenya&apos;s information space during the election period.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className={cn(
              "p-6 rounded-2xl",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl",
              "hover:border-white/[0.15] transition-all duration-300"
            )}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#C8A951]/10 border border-[#C8A951]/20 flex items-center justify-center shrink-0">
                <section.icon className="w-6 h-6 text-[#C8A951]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{section.title}</h3>
                <p className="text-white/40 text-sm">{section.description}</p>
              </div>
            </div>

            <div className="space-y-3 mb-5">
              {section.tips.map((tip, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-[#C8A951] mt-1 shrink-0">•</span>
                  <p className="text-white/60 text-sm leading-relaxed">{tip}</p>
                </motion.div>
              ))}
            </div>

            <div
              className={cn(
                "p-4 rounded-xl border-l-2 border-l-[#C8A951]",
                "bg-[#C8A951]/5"
              )}
            >
              <p className="text-xs text-[#C8A951] font-medium mb-1 uppercase tracking-wider">
                Example
              </p>
              <p className="text-white/50 text-sm leading-relaxed">
                {section.example}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className={cn(
          "p-8 rounded-2xl text-center",
          "backdrop-blur-2xl bg-gradient-to-br from-[#C8A951]/10 to-transparent",
          "border border-[#C8A951]/20 shadow-2xl"
        )}
      >
        <h3 className="text-xl font-bold text-[#C8A951] mb-3">
          Ready to put your skills to the test?
        </h3>
        <p className="text-white/50 max-w-md mx-auto mb-6 text-sm">
          Take our interactive Fake News Detector game and practice identifying real vs. fake election information.
        </p>
        <Link
          href="/game/fake-news"
          className={cn(
            "inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium",
            "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
          )}
        >
          Test Your Skills
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>

      <div className={cn(
        "p-6 rounded-2xl",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
      )}>
        <h3 className="text-white font-semibold mb-4">Trusted Fact-Checking Resources</h3>
        <div className="flex flex-wrap gap-4">
          {trustLogos.map((org) => (
            <motion.a
              key={org.name}
              href={org.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className={cn(
                "px-5 py-3 rounded-xl flex items-center gap-2",
                "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.08]",
                "hover:bg-white/[0.08] hover:border-[#C8A951]/30 transition-all duration-300"
              )}
            >
              <span className="text-white/70 text-sm font-medium">{org.name}</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/30" />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
