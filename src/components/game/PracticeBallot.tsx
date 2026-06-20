"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CandidateData } from "@/types";

interface BallotCandidate {
  name: string;
  party: string;
  symbol: string;
}

interface BallotPaper {
  position: string;
  color: string;
  colorHex: string;
  description: string;
  candidates: BallotCandidate[];
}

const POSITIONS = [
  { key: "President", color: "White/Cream", colorHex: "#F5F0E8", description: "Ballot 1 of 6 — The Presidential ballot (Form 34A). Choose Kenya's Head of State and Commander-in-Chief. The President must win 50%+1 nationally and 25% in at least 24 counties." },
  { key: "Governor", color: "Blue", colorHex: "#3B82F6", description: "Ballot 2 of 6 — The Gubernatorial ballot (Form 35A). Elect the Chief Executive of your county government. The Governor oversees county departments, budget, and development." },
  { key: "Senator", color: "Yellow", colorHex: "#FBBF24", description: "Ballot 3 of 6 — The Senator ballot (Form 36A). Elect your county's representative in the Senate. Senators protect county interests and oversee revenue allocation." },
  { key: "Women Representative", color: "Green", colorHex: "#22C55E", description: "Ballot 4 of 6 — The Women Representative ballot (Form 37A). Elect the voice for women and marginalised groups in the National Assembly." },
  { key: "Member of Parliament", color: "Beige/Buff", colorHex: "#D4A574", description: "Ballot 5 of 6 — The MP ballot (Form 38A). Elect your constituency's representative in the National Assembly. MPs make national laws and manage NG-CDF funds." },
  { key: "Member of County Assembly", color: "Pink", colorHex: "#EC4899", description: "Ballot 6 of 6 — The MCA ballot (Form 39A). Elect your ward's representative in the County Assembly. MCAs oversee county legislation, budget, and the County Executive." },
];

const FALLBACK_BALLOTS: BallotPaper[] = [
  {
    position: "President",
    color: "White/Cream",
    colorHex: "#F5F0E8",
    description: "Ballot 1 of 6 — The Presidential ballot (Form 34A). Choose Kenya's Head of State and Commander-in-Chief. The President must win 50%+1 nationally and 25% in at least 24 counties.",
    candidates: [
      { name: "Dr. William Ruto", party: "United Democratic Alliance (UDA)", symbol: "Wheelbarrow" },
      { name: "Raila Odinga", party: "Orange Democratic Movement (ODM)", symbol: "Orange" },
      { name: "Dr. Ekuru Aukot", party: "Thirdway Alliance", symbol: "Fist" },
      { name: "Prof. George Wajackoyah", party: "Roots Party", symbol: "Bhang Leaf" },
    ],
  },
  {
    position: "Governor",
    color: "Blue",
    colorHex: "#3B82F6",
    description: "Ballot 2 of 6 — The Gubernatorial ballot (Form 35A). Elect the Chief Executive of your county government. The Governor oversees county departments, budget, and development.",
    candidates: [
      { name: "Johnson Sakaja", party: "United Democratic Alliance (UDA)", symbol: "Wheelbarrow" },
      { name: "Polycarp Igathe", party: "Jubilee Party", symbol: "Dove" },
      { name: "Esther Waringa", party: "Independent", symbol: "Gazelle" },
    ],
  },
  {
    position: "Senator",
    color: "Yellow",
    colorHex: "#FBBF24",
    description: "Ballot 3 of 6 — The Senator ballot (Form 36A). Elect your county's representative in the Senate. Senators protect county interests and oversee revenue allocation.",
    candidates: [
      { name: "Edwin Sifuna", party: "Orange Democratic Movement (ODM)", symbol: "Orange" },
      { name: "Bishop Margaret Wanjiru", party: "United Democratic Alliance (UDA)", symbol: "Wheelbarrow" },
      { name: "Dennis Onyango", party: "Independent", symbol: "Gazelle" },
    ],
  },
  {
    position: "Women Representative",
    color: "Green",
    colorHex: "#22C55E",
    description: "Ballot 4 of 6 — The Women Representative ballot (Form 37A). Elect the voice for women and marginalised groups in the National Assembly.",
    candidates: [
      { name: "Esther Passaris", party: "Orange Democratic Movement (ODM)", symbol: "Orange" },
      { name: "Millicent Omanga", party: "United Democratic Alliance (UDA)", symbol: "Wheelbarrow" },
      { name: "Faith Ndung'u", party: "Jubilee Party", symbol: "Dove" },
    ],
  },
  {
    position: "Member of Parliament (MP)",
    color: "Beige/Buff",
    colorHex: "#D4A574",
    description: "Ballot 5 of 6 — The MP ballot (Form 38A). Elect your constituency's representative in the National Assembly. MPs make national laws and manage NG-CDF funds.",
    candidates: [
      { name: "Timothy Wanyonyi", party: "Orange Democratic Movement (ODM)", symbol: "Orange" },
      { name: "John Njoroge", party: "United Democratic Alliance (UDA)", symbol: "Wheelbarrow" },
      { name: "Mary Wambui", party: "Independent", symbol: "Gazelle" },
      { name: "Peter Kamau", party: "Wiper Democratic Movement", symbol: "Umbrella" },
    ],
  },
  {
    position: "Member of County Assembly (MCA)",
    color: "Pink",
    colorHex: "#EC4899",
    description: "Ballot 6 of 6 — The MCA ballot (Form 39A). Elect your ward's representative in the County Assembly. MCAs oversee county legislation, budget, and the County Executive.",
    candidates: [
      { name: "Jane Akinyi", party: "Orange Democratic Movement (ODM)", symbol: "Orange" },
      { name: "Peter Otieno", party: "United Democratic Alliance (UDA)", symbol: "Wheelbarrow" },
      { name: "Grace Kemunto", party: "Independent", symbol: "Gazelle" },
    ],
  },
];

function SkeletonBallot() {
  return (
    <div className={cn(
      "p-6 rounded-2xl animate-pulse",
      "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
    )}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-white/[0.06]" />
        <div>
          <div className="h-6 w-40 bg-white/[0.06] rounded mb-1" />
          <div className="h-3 w-24 bg-white/[0.04] rounded" />
        </div>
      </div>
      <div className="h-16 w-full bg-white/[0.03] rounded-xl mb-5" />
      <div className="space-y-2.5 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-16 w-full bg-white/[0.02] rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function PracticeBallot() {
  const [ballotPapers, setBallotPapers] = useState<BallotPaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<(number | null)[]>(
    new Array(6).fill(null)
  );
  const [spoiltWarning, setSpoiltWarning] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showSpoiltEducation, setShowSpoiltEducation] = useState(false);

  useEffect(() => {
    async function fetchBallot() {
      try {
        setLoading(true);
        setLoadError(false);

        const results = await Promise.all(
          POSITIONS.map(async (pos) => {
            try {
              const res = await fetch(
                `/api/data/candidates?position=${encodeURIComponent(pos.key)}`
              );
              if (!res.ok) return null;
              const candidates: CandidateData[] = await res.json();
              if (candidates.length === 0) return null;

              return {
                position: pos.key,
                color: pos.color,
                colorHex: pos.colorHex,
                description: pos.description,
                candidates: candidates.map((c) => ({
                  name: c.name,
                  party: c.party?.name ?? "Independent",
                  symbol: c.party?.slogan ?? "N/A",
                })),
              } as BallotPaper;
            } catch {
              return null;
            }
          })
        );

        const valid = results.filter((b): b is BallotPaper => b !== null);

        if (valid.length >= 6) {
          setBallotPapers(valid);
        } else {
          setBallotPapers(FALLBACK_BALLOTS);
        }
      } catch {
        setLoadError(true);
        setBallotPapers(FALLBACK_BALLOTS);
      } finally {
        setLoading(false);
      }
    }
    fetchBallot();
  }, []);

  const current = ballotPapers[currentStep];
  const progress = ((currentStep + 1) / 6) * 100;

  const handleSelect = (candidateIndex: number) => {
    setSpoiltWarning(false);
    setShowSpoiltEducation(false);
    const newSelections = [...selections];
    newSelections[currentStep] = candidateIndex;
    setSelections(newSelections);
  };

  const handleNext = () => {
    if (selections[currentStep] === null) {
      setSpoiltWarning(true);
      setShowSpoiltEducation(true);
      return;
    }
    setSpoiltWarning(false);
    setShowSpoiltEducation(false);
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setSpoiltWarning(false);
      setShowSpoiltEducation(false);
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setShowCelebration(true);
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setSelections(new Array(6).fill(null));
    setShowSummary(false);
    setShowCelebration(false);
    setSpoiltWarning(false);
    setShowSpoiltEducation(false);
  };

  if (showCelebration) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden p-8 rounded-2xl backdrop-blur-2xl bg-white/[0.03] border border-[#C8A951]/30 shadow-2xl text-center"
      >
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              backgroundColor: ["#C8A951", "#D62828", "#006400", "#3B82F6", "#FBBF24", "#EC4899"][i % 6],
              left: `${Math.random() * 100}%`,
              top: -10,
            }}
            animate={{
              y: ["0vh", "100vh"],
              x: [0, (Math.random() - 0.5) * 200],
              opacity: [1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              delay: Math.random() * 1.5,
              repeat: Infinity,
            }}
          />
        ))}

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.3 }}
        >
          <Trophy className="w-20 h-20 text-[#C8A951] mx-auto mb-4" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-3xl font-bold text-[#C8A951] mb-3"
        >
          Hongera! You&apos;re Ballot Ready!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-white/60 mb-8 max-w-md mx-auto"
        >
          You successfully completed all 6 ballot papers. You now know how each ballot looks, what each position means, and how to mark your vote correctly. Share your knowledge with fellow Kenyans!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <button
            onClick={handleRestart}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium",
              "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
            )}
          >
            Practice Again
          </button>
          <button
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium",
              "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.1] text-white/70",
              "hover:bg-white/[0.08] transition-colors"
            )}
          >
            Share Results
          </button>
        </motion.div>
      </motion.div>
    );
  }

  if (showSummary) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-6 rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
          )}
        >
          <h2 className="text-xl font-bold text-white mb-6">Review Your Votes</h2>
          <div className="space-y-4">
            {ballotPapers.map((ballot, i) => (
              <motion.div
                key={ballot.position}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl",
                  "backdrop-blur-2xl bg-white/[0.02] border border-white/[0.06]"
                )}
              >
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: ballot.colorHex }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{ballot.position}</p>
                  <p className="text-xs text-white/40">{ballot.color} ballot</p>
                </div>
                <div className="text-right">
                  {selections[i] !== null ? (
                    <>
                      <p className="text-white/80 text-sm font-medium">
                        {ballot.candidates[selections[i]!].name}
                      </p>
                      <p className="text-xs text-white/40">
                        {ballot.candidates[selections[i]!].party}
                      </p>
                    </>
                  ) : (
                    <span className="text-red-400 text-sm">Spoilt</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="flex gap-4 justify-between">
          <button
            onClick={() => setShowSummary(false)}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2",
              "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.1] text-white/60",
              "hover:bg-white/[0.08] transition-colors"
            )}
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          <button
            onClick={handleSubmit}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2",
              "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
            )}
          >
            <Trophy className="w-4 h-4" /> Submit Votes
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div
          className={cn(
            "p-4 rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="h-4 w-20 bg-white/[0.06] rounded" />
            <div className="h-4 w-10 bg-white/[0.06] rounded" />
          </div>
          <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
            <div className="h-full rounded-full w-1/6" />
          </div>
        </div>
        <SkeletonBallot />
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "p-4 rounded-2xl",
          "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
        )}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-white/40 text-xs font-medium">
            Ballot {currentStep + 1} of 6
          </span>
          <span className="text-white/30 text-xs">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#C8A951] to-[#D4B55D]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className={cn(
            "p-6 rounded-2xl overflow-hidden relative",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
          )}
        >
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-bl-[100%] opacity-5"
            style={{ backgroundColor: current.colorHex }}
          />

          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold text-white/80"
              style={{ backgroundColor: `${current.colorHex}30`, border: `1px solid ${current.colorHex}50` }}
            >
              {currentStep + 1}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                {current.position}
              </h3>
              <span className="text-xs text-white/40">
                {current.color} Ballot Paper
              </span>
            </div>
          </div>

          <div
            className={cn(
              "p-4 rounded-xl mb-5",
              "bg-white/[0.02] border border-white/[0.06]"
            )}
          >
            <p className="text-white/60 text-sm leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="space-y-2.5 mb-6">
            {current.candidates.map((candidate, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => handleSelect(i)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300",
                  "backdrop-blur-2xl bg-white/[0.02] border",
                  selections[currentStep] === i
                    ? "border-[#C8A951]/60 bg-[#C8A951]/10 shadow-[0_0_15px_rgba(200,169,81,0.1)]"
                    : "border-white/[0.06] hover:border-white/[0.12]"
                )}
              >
                <div
                  className={cn(
                    "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                    selections[currentStep] === i
                      ? "border-[#C8A951] bg-[#C8A951]"
                      : "border-white/20"
                  )}
                >
                  {selections[currentStep] === i && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                    </motion.div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{candidate.name}</p>
                  <p className="text-xs text-white/40">
                    {candidate.party} — {candidate.symbol}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {spoiltWarning && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={cn(
                  "p-4 rounded-xl flex items-start gap-3 mb-4",
                  "bg-red-500/10 border border-red-500/20"
                )}
              >
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-300 font-medium text-sm mb-1">
                    Spoilt Ballot Warning!
                  </p>
                  <p className="text-red-300/70 text-xs leading-relaxed">
                    If you leave a ballot blank or mark multiple candidates, your vote is spoilt.
                    In real elections, you may request ONE replacement ballot from the Presiding Officer.
                    Please select one candidate to proceed.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-3 justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className={cn(
                "px-4 py-2.5 rounded-xl text-sm flex items-center gap-2",
                "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.1] text-white/60",
                "hover:bg-white/[0.08] transition-colors",
                currentStep === 0 && "opacity-30 cursor-not-allowed"
              )}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              onClick={handleNext}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2",
                "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
              )}
            >
              {currentStep < 5 ? "Next" : "Review"} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
