"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, AlertTriangle, Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import CompareTool from "@/components/explore/CompareTool";
import type { CandidateData } from "@/types";

export default function ComparePage() {
  const searchParams = useSearchParams();
  const ids = useMemo(() => searchParams.get("ids")?.split(",") || [], [searchParams]);

  const [candidates, setCandidates] = useState<CandidateData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchCandidates = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/data/candidates?limit=200");
        if (!res.ok) throw new Error("Failed to fetch candidates");
        const data: CandidateData[] = await res.json();
        if (!cancelled) setCandidates(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load candidates");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchCandidates();
    return () => { cancelled = true; };
  }, []);

  const preselected = useMemo(
    () => candidates.filter((c) => ids.includes(c.id)),
    [ids, candidates]
  );

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/explore/candidates"
          className={cn(
            "inline-flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors mb-4"
          )}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Candidates
        </Link>
        <h1 className="text-3xl font-bold text-white mb-2">Compare Candidates</h1>
        <p className="text-white/40">
          Select 2&ndash;4 candidates to compare their positions, parties, manifestos, and backgrounds side by side.
        </p>
      </div>

      {error ? (
        <div className={cn(
          "p-12 text-center rounded-2xl",
          "backdrop-blur-2xl bg-red-500/5 border border-red-500/10"
        )}>
          <AlertTriangle className="w-14 h-14 text-red-400/40 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-red-300/60 mb-2">Failed to load candidates</h3>
          <p className="text-white/30 text-sm">{error}</p>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#C8A951] animate-spin" />
        </div>
      ) : (
        <CompareTool candidates={candidates} preselected={preselected} />
      )}
    </div>
  );
}
