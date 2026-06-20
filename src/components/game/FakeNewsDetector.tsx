"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Share2,
  ArrowRight,
  Trophy,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsScenario {
  id: number;
  headline: string;
  source: string;
  isReal: boolean;
  explanation: string;
  redFlags: string[];
}

// TODO: In the future, fetch scenarios from `/api/game/fake-news`
// const scenarios = await fetch("/api/game/fake-news").then(r => r.json());
const scenarios: NewsScenario[] = [
  {
    id: 1,
    headline: "IEBC Chairperson announces that all polling stations will use ONLY electronic voting with no manual backup for the 2027 election.",
    source: "Shared on WhatsApp group — 'Breaking News Kenya'",
    isReal: false,
    explanation:
      "This is FAKE. Under Article 86 of the Constitution and the Elections Act, the IEBC is required to have a complementary manual mechanism that is simple, accurate, verifiable, secure, accountable, and transparent. Kenya's electoral system uses both electronic (KIEMS/BVR) and manual systems. There is always a paper trail — Form 34A is a physical document signed by agents and posted at the polling station.",
    redFlags: [
      "No official IEBC press release or website confirmation",
      "Claims of 'ONLY electronic voting' contradict Article 86 of the Constitution",
      "Shared on unverified WhatsApp groups rather than official channels",
      "Uses sensational language ('Breaking News') to trigger emotional response",
    ],
  },
  {
    id: 2,
    headline: "IEBC confirms that the 2027 General Election will be held on Tuesday, August 10, 2027, as stipulated by the Constitution.",
    source: "IEBC Official Press Release — www.iebc.or.ke",
    isReal: true,
    explanation:
      "This is REAL. Under Article 101(1) of the Constitution, a general election of Members of Parliament shall be held on the second Tuesday of August in every fifth year. Counting from August 2022, the next general election falls on Tuesday, August 10, 2027. The IEBC has indeed published this date in their election operations plan.",
    redFlags: [],
  },
  {
    id: 3,
    headline: "If you don't vote, the government will fine you KES 50,000 and revoke your National ID card for 5 years.",
    source: "Facebook post — 'Kenya Political Updates'",
    isReal: false,
    explanation:
      "This is FAKE. Voting is a constitutional RIGHT, not a legal obligation in Kenya. Article 38(3) gives every adult citizen the right to vote — it does not impose a penalty for not voting. The government does not fine non-voters, nor does it revoke ID cards. Your ID card is issued under the Registration of Persons Act and cannot be revoked for failure to vote. This is misinformation designed to intimidate voters.",
    redFlags: [
      "Creates fear and intimidation about voting",
      "No such provision exists in the Constitution, Elections Act, or any Kenyan law",
      "Posted by an unverified Facebook page, not the IEBC or government",
      "False legal claims — rights cannot be revoked for non-exercise in a democracy",
    ],
  },
  {
    id: 4,
    headline: "The IEBC has removed over 1 million deceased voters from the voter register following an audit by the Kenya National Bureau of Statistics and the Registrar of Persons.",
    source: "Daily Nation — www.nation.africa",
    isReal: true,
    explanation:
      "This is REAL. The IEBC regularly conducts audits of the voter register to remove deceased voters, duplicate entries, and ineligible registrants. Under the Elections Act, the IEBC works with the Registrar of Persons (who issues death certificates) and the Kenya National Bureau of Statistics to verify the register. Major cleaning exercises were conducted before the 2022 election and are repeated each election cycle.",
    redFlags: [],
  },
  {
    id: 5,
    headline: "Voters registered with one political party can be forced to vote for their party's candidate by their employer or landlord.",
    source: "TikTok video by @Kenyapolitics247",
    isReal: false,
    explanation:
      "This is FAKE. Article 38(3) guarantees the right to vote by secret ballot, free from intimidation. No person — employer, landlord, chief, or anyone else — can compel you to vote for any candidate. The ballot is secret. Your employer cannot see who you voted for. Under the Election Offences Act, voter intimidation, undue influence, and coercion are criminal offences punishable by fines up to KES 2 million and imprisonment up to 6 years.",
    redFlags: [
      "Contradicts the constitutional right to secret ballot (Article 38)",
      "Source is a random TikTok account, not a verified news or legal source",
      "Voter intimidation is a criminal offence under Kenyan law",
      "Employers and landlords have no legal authority over your vote",
    ],
  },
  {
    id: 6,
    headline: "IEBC announces that registered voters can check their polling station details by sending their ID number via SMS to 70000.",
    source: "IEBC Official Twitter/X — @IEBCKenya",
    isReal: true,
    explanation:
      "This is REAL. The IEBC has operated the 70000 SMS shortcode for multiple elections. Registered voters can text their National ID number to 70000 and receive an automated response with their polling station name, ward, constituency, county, and voter registration details. This is an official IEBC service. Always verify you are texting from a registered Safaricom/Airtel/Telkom number.",
    redFlags: [],
  },
  {
    id: 7,
    headline: "BREAKING: IEBC servers at Bomas of Kenya have been hacked by foreign agents. All results will now be calculated manually.",
    source: "Forwarded many times — WhatsApp chain message",
    isReal: false,
    explanation:
      "This is FAKE. The IEBC results transmission system is an air-gapped system (not connected to the public internet) with end-to-end encryption and multiple layers of security. Results are transmitted from polling stations via the KIEMS kit to constituency and national tallying centres on a Virtual Private Network (VPN). The IEBC conducts pre-election security audits and penetration testing. Claims of 'hacking' are a common election disinformation trope used to delegitimise results. Always verify with the IEBC directly.",
    redFlags: [
      "Uses 'BREAKING' in all caps for sensationalism",
      "No official IEBC confirmation on their website, Twitter, or press releases",
      "Chain message forwarded multiple times with no original source",
      "Exploits existing fears about election technology and results manipulation",
      "Foreign agent narrative designed to create xenophobic reaction and distrust",
    ],
  },
  {
    id: 8,
    headline: "The President, as the Head of State, has the constitutional power to postpone a general election by 90 days in case of a national emergency.",
    source: "Published by 'PoaPress Kenya' blog",
    isReal: false,
    explanation:
      "This is FAKE. Under Article 101(4) of the Constitution, only the IEBC has the power to postpone an election — and only for a specific constituency where a candidate has died during the election period. The President has NO constitutional power to postpone or delay a general election. The election date is set by the Constitution itself (second Tuesday of August every fifth year). A President cannot override the Constitution — this would be a constitutional coup.",
    redFlags: [
      "Attributing illegal/extra-constitutional powers to the President",
      "No such power is found in the Constitution or any Act of Parliament",
      "Source is a blog, not a verifiable news outlet",
      "Designed to create uncertainty about whether elections will happen on time",
    ],
  },
  {
    id: 9,
    headline: "The IEBC has gazetted 1,450 wards across all 47 counties for the election of Members of County Assembly (MCA).",
    source: "Kenya Gazette Notice — Official Government Publication",
    isReal: true,
    explanation:
      "This is REAL. Under the First Schedule to the Constitution, Kenya has 1,450 wards distributed across the 47 counties. Each ward elects one MCA to the County Assembly. The IEBC is responsible for delimiting wards under Article 89 and publishes the boundaries in the Kenya Gazette. The current ward boundaries were gazetted by the IEBC and used in the 2022 election and will similarly be used for 2027.",
    redFlags: [],
  },
  {
    id: 10,
    headline: "Kenyans abroad (diaspora) are not allowed to vote because they don't pay taxes in Kenya.",
    source: "Shared on X (Twitter) — @KenyaNews_Updates",
    isReal: false,
    explanation:
      "This is FAKE. Article 82(1)(e) of the Constitution specifically provides for the progressive realisation of the right of Kenyan citizens residing outside Kenya to vote. The IEBC has conducted diaspora voting in select countries (East African Community, UK, USA, Canada, UAE, South Africa, South Sudan, Qatar, Germany). Diaspora registration and voting is a constitutional right, not dependent on tax payment. Tax payment is NOT a voting requirement — the Constitution only requires citizenship and age (18+).",
    redFlags: [
      "False linking of tax payment to voting rights — unconstitutional",
      "Ignores Article 82(1)(e) which guarantees diaspora voting rights",
      "Designed to discourage diaspora voter registration and participation",
      "Source is an unverified X account, not IEBC or government",
    ],
  },
];

export default function FakeNewsDetector() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userVerdict, setUserVerdict] = useState<boolean | null>(null);
  const [gameComplete, setGameComplete] = useState(false);

  const current = scenarios[currentIndex];
  const progress = ((currentIndex + 1) / scenarios.length) * 100;

  const handleVote = (isReal: boolean) => {
    if (answered) return;
    setUserVerdict(isReal);
    setAnswered(true);
    if (isReal === current.isReal) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setUserVerdict(null);
    } else {
      setGameComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setUserVerdict(null);
    setGameComplete(false);
  };

  if (gameComplete) {
    const percentage = Math.round((score / scenarios.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-8 rounded-2xl backdrop-blur-2xl bg-white/[0.03] border border-[#C8A951]/30 shadow-2xl text-center"
      >
        <Trophy className="w-16 h-16 text-[#C8A951] mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Game Complete!</h2>
        <p className="text-4xl font-bold text-[#C8A951] mb-1">{score}/{scenarios.length}</p>
        <p className="text-white/50 mb-6">
          {percentage >= 80
            ? "Media Literacy Champion! You can spot fake news like a pro."
            : percentage >= 50
            ? "Good effort! Keep learning to spot disinformation better."
            : "Keep practising! Media literacy takes time to develop."}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={handleRestart}
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium",
              "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors",
              "flex items-center gap-2"
            )}
          >
            <RefreshCw className="w-4 h-4" /> Play Again
          </button>
          <button
            className={cn(
              "px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2",
              "backdrop-blur-2xl bg-white/[0.05] border border-white/[0.1] text-white/70",
              "hover:bg-white/[0.08] transition-colors"
            )}
          >
            <Share2 className="w-4 h-4" /> Share Results
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className={cn(
        "p-4 rounded-2xl",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
      )}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-white/40 text-xs">Question {currentIndex + 1} of {scenarios.length}</span>
          <span className="text-[#C8A951] text-xs font-medium">Score: {score}/{scenarios.length}</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#C8A951] to-[#D4B55D]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          className="space-y-4"
        >
          <div className={cn(
            "p-6 rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
          )}>
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-[#C8A951] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-white/30 uppercase tracking-wider mb-2">
                  Evaluate This Claim
                </p>
                <h3 className="text-lg font-semibold text-white leading-relaxed">
                  &ldquo;{current.headline}&rdquo;
                </h3>
                <p className="text-xs text-white/30 mt-2">
                  Source: {current.source}
                </p>
              </div>
            </div>

            {!answered ? (
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleVote(true)}
                  className={cn(
                    "flex-1 p-4 rounded-xl flex items-center justify-center gap-3",
                    "backdrop-blur-2xl bg-green-500/5 border border-green-500/20",
                    "hover:bg-green-500/10 hover:border-green-500/40",
                    "transition-all duration-300"
                  )}
                >
                  <ThumbsUp className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-medium">Real News</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleVote(false)}
                  className={cn(
                    "flex-1 p-4 rounded-xl flex items-center justify-center gap-3",
                    "backdrop-blur-2xl bg-red-500/5 border border-red-500/20",
                    "hover:bg-red-500/10 hover:border-red-500/40",
                    "transition-all duration-300"
                  )}
                >
                  <ThumbsDown className="w-5 h-5 text-red-400" />
                  <span className="text-red-400 font-medium">Fake News</span>
                </motion.button>
              </div>
            ) : null}
          </div>

          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div
                  className={cn(
                    "p-5 rounded-2xl border",
                    userVerdict === current.isReal
                      ? "bg-green-500/5 border-green-500/30"
                      : "bg-red-500/5 border-red-500/30"
                  )}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {userVerdict === current.isReal ? (
                      <>
                        <CheckCircle2 className="w-6 h-6 text-green-400" />
                        <span className="text-green-400 font-semibold">Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6 text-red-400" />
                        <span className="text-red-400 font-semibold">Incorrect</span>
                      </>
                    )}
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {current.explanation}
                  </p>
                </div>

                {current.redFlags.length > 0 && (
                  <div
                    className={cn(
                      "p-5 rounded-2xl",
                      "backdrop-blur-2xl bg-white/[0.02] border border-[#C8A951]/20"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb className="w-5 h-5 text-[#C8A951]" />
                      <h4 className="text-[#C8A951] font-semibold text-sm">
                        How to Spot This Fake News
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {current.redFlags.map((flag, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-2 text-white/50 text-sm"
                        >
                          <span className="text-[#C8A951] mt-1">•</span>
                          {flag}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  onClick={handleNext}
                  className={cn(
                    "w-full py-3.5 rounded-xl flex items-center justify-center gap-2",
                    "bg-[#C8A951] text-black font-medium",
                    "hover:bg-[#D4B55D] transition-colors"
                  )}
                >
                  {currentIndex < scenarios.length - 1 ? "Next Question" : "See Results"}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
