"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, ShieldCheck, CheckCircle2, X, ChevronDown, Loader2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { counties } from "@/lib/data/counties";

const incidentTypes = [
  "Voter Suppression",
  "BVR Failure",
  "Violence/Intimidation",
  "Vote Buying",
  "Polling Station Issue",
  "Other",
];

const typeMapping: Record<string, string> = {
  "Voter Suppression": "voter-intimidation",
  "BVR Failure": "equipment-failure",
  "Violence/Intimidation": "violence",
  "Vote Buying": "bribery",
  "Polling Station Issue": "ballot-irregularity",
  "Other": "other",
};

const constituenciesByCounty: Record<string, string[]> = {
  "Nairobi City": ["Starehe", "Kibra", "Kamukunji", "Mathare", "Westlands", "Embakasi North", "Embakasi Central", "Lang'ata"],
  Mombasa: ["Mvita", "Changamwe", "Likoni", "Kisauni", "Nyali", "Jomvu"],
  Kisumu: ["Kisumu Central", "Nyakach", "Muhoroni", "Nyando", "Kisumu West"],
};

export default function ReportPage() {
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [county, setCounty] = useState("");
  const [constituency, setConstituency] = useState("");
  const [ward, setWard] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reports] = useState([
    { id: "r-1", type: "BVR Failure", county: "Nairobi City", description: "BVR kit malfunctioning at Kibera Primary School. Queue stalled for 2 hours.", status: "Under Review", timestamp: "2 hours ago" },
    { id: "r-2", type: "Vote Buying", county: "Kisumu", description: "Suspected vote buying near Kondele market. Unknown individuals distributing KES 200 notes.", status: "Investigating", timestamp: "5 hours ago" },
    { id: "r-3", type: "Polling Station Issue", county: "Mombasa", description: "Polling station at Changamwe Primary has no accessible ramp for disabled voters.", status: "Resolved", timestamp: "1 day ago" },
  ]);

  const handleSubmit = async () => {
    if (!type || !description || !county) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const location = [county, constituency, ward].filter(Boolean).join(", ");

      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: typeMapping[type] || "other",
          description,
          location,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Submission failed");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to submit report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setType("");
    setDescription("");
    setCounty("");
    setConstituency("");
    setWard("");
    setSubmitted(false);
    setSubmitError(null);
  };

  const availableConstituencies = county ? constituenciesByCounty[county] || [] : [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Report an Incident</h1>
        <p className="text-white/40">
          Report electoral malpractices, irregularities, or incidents. Your vigilance protects Kenya&apos;s democracy.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "p-10 text-center rounded-2xl",
              "backdrop-blur-2xl bg-white/[0.03] border border-[#C8A951]/30 shadow-2xl"
            )}
          >
            <div className="w-20 h-20 rounded-full bg-[#C8A951]/10 border border-[#C8A951]/20 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-10 h-10 text-[#C8A951]" />
            </div>
            <h2 className="text-2xl font-bold text-[#C8A951] mb-3">Report Submitted</h2>
            <p className="text-white/50 max-w-lg mx-auto mb-6">
              Your civic vigilance helps protect Kenya&apos;s democracy. The relevant authorities will review your report and take appropriate action.
            </p>
            <button
              onClick={handleReset}
              className={cn(
                "px-6 py-3 rounded-xl text-sm font-medium",
                "bg-[#C8A951] text-black hover:bg-[#D4B55D] transition-colors"
              )}
            >
              Submit Another Report
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-6 rounded-2xl space-y-5",
              "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] shadow-2xl"
            )}
          >
            <div className="relative">
              <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">
                Incident Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={cn(
                  "w-full pl-4 pr-10 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
                  "bg-white/[0.05] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/50 transition-all",
                  !type && "text-white/30"
                )}
              >
                <option value="" className="bg-[#1a1a2e]">Select incident type...</option>
                {incidentTypes.map((t) => (
                  <option key={t} value={t} className="bg-[#1a1a2e]">{t}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-white/30 pointer-events-none" />
            </div>

            <div>
              <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened, where, when, and any other relevant details..."
                rows={5}
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-white text-sm placeholder:text-white/30 resize-none",
                  "bg-white/[0.05] border border-white/[0.08]",
                  "focus:outline-none focus:border-[#C8A951]/50 transition-all"
                )}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="relative">
                <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">County</label>
                <select
                  value={county}
                  onChange={(e) => {
                    setCounty(e.target.value);
                    setConstituency("");
                    setWard("");
                  }}
                  className={cn(
                    "w-full pl-4 pr-10 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
                    "bg-white/[0.05] border border-white/[0.08]",
                    "focus:outline-none focus:border-[#C8A951]/50 transition-all",
                    !county && "text-white/30"
                  )}
                >
                  <option value="" className="bg-[#1a1a2e]">Select county...</option>
                  {counties.map((c) => (
                    <option key={c.id} value={c.name} className="bg-[#1a1a2e]">{c.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-white/30 pointer-events-none" />
              </div>

              <div className="relative">
                <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">Constituency</label>
                <select
                  value={constituency}
                  onChange={(e) => {
                    setConstituency(e.target.value);
                    setWard("");
                  }}
                  disabled={!county}
                  className={cn(
                    "w-full pl-4 pr-10 py-3 rounded-xl text-white/80 text-sm appearance-none cursor-pointer",
                    "bg-white/[0.05] border border-white/[0.08]",
                    "focus:outline-none focus:border-[#C8A951]/50 transition-all",
                    !county && "opacity-40 cursor-not-allowed"
                  )}
                >
                  <option value="" className="bg-[#1a1a2e]">Select constituency...</option>
                  {availableConstituencies.map((c) => (
                    <option key={c} value={c} className="bg-[#1a1a2e]">{c}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-white/30 pointer-events-none" />
              </div>

              <div>
                <label className="block text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">Ward</label>
                <input
                  type="text"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  placeholder="Optional"
                  className={cn(
                    "w-full px-4 py-3 rounded-xl text-white text-sm placeholder:text-white/30",
                    "bg-white/[0.05] border border-white/[0.08]",
                    "focus:outline-none focus:border-[#C8A951]/50 transition-all"
                  )}
                />
              </div>
            </div>

            <AnimatePresence>
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-2"
                >
                  <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <p className="text-red-400 text-sm">{submitError}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleSubmit}
              disabled={!type || !description || !county || submitting}
              className={cn(
                "w-full py-3.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-colors",
                type && description && county && !submitting
                  ? "bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30"
                  : "bg-white/[0.05] text-white/20 cursor-not-allowed"
              )}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4" />
                  Submit Report
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        <h3 className="text-white font-semibold">Previous Reports</h3>
        {reports.length === 0 ? (
          <div className={cn(
            "p-8 text-center rounded-2xl",
            "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08]"
          )}>
            <p className="text-white/30">No previous reports.</p>
          </div>
        ) : (
          reports.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "p-4 rounded-xl",
                "backdrop-blur-2xl bg-white/[0.02] border border-white/[0.06]"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-medium",
                    report.status === "Resolved"
                      ? "bg-green-500/10 text-green-400"
                      : report.status === "Investigating"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-blue-500/10 text-blue-400"
                  )}>
                    {report.status}
                  </span>
                  <span className="text-xs text-white/30">{report.timestamp}</span>
                </div>
                <span className="text-xs text-white/40">{report.county}</span>
              </div>
              <p className="text-white/70 text-sm">
                <span className="font-medium text-red-300">{report.type}: </span>
                {report.description}
              </p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
