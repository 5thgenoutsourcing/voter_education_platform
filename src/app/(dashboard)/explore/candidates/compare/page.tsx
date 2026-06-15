"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import CompareTool from "@/components/explore/CompareTool";
import type { CandidateData } from "@/types";

const mockCandidates: CandidateData[] = [
  { id: "c-001", name: "Dr. William Ruto", slug: "william-ruto", position: "President", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Uasin Gishu", verified: true, bio: "Fifth President of Kenya, championing the Bottom-Up Economic Transformation Agenda (BETA).", manifesto: "Bottom-Up Economic Transformation Agenda — focusing on agriculture, MSMEs, housing, healthcare, and digital economy." },
  { id: "c-002", name: "Raila Odinga", slug: "raila-odinga", position: "President", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Kisumu", verified: true, bio: "Former Prime Minister of Kenya and veteran opposition leader.", manifesto: "Azimio La Umoja — One Kenya Coalition: economic justice, social protection, anti-corruption." },
  { id: "c-003", name: "Johnson Sakaja", slug: "johnson-sakaja", position: "Governor", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Nairobi City", verified: true, bio: "Current Governor of Nairobi City County.", manifesto: "Making Nairobi a city of order, dignity, and opportunity." },
  { id: "c-005", name: "Edwin Sifuna", slug: "edwin-sifuna", position: "Senator", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Nairobi City", verified: true },
  { id: "c-007", name: "Esther Passaris", slug: "esther-passaris", position: "Women Representative", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Nairobi City", verified: true },
  { id: "c-012", name: "Kimani Ichung'wah", slug: "kimani-ichungwah", position: "Member of Parliament", partyId: "uda", party: { id: "uda", name: "United Democratic Alliance", slug: "uda", candidateCount: 4850, followerCount: 3420000, verified: true }, county: "Kiambu", constituency: "Kikuyu", verified: true },
  { id: "c-015", name: "Okiya Omtatah", slug: "okiya-omtatah", position: "Senator", partyId: "nopeu", party: { id: "nopeu", name: "National Ordinary People Empowerment Union", slug: "nopeu", candidateCount: 85, followerCount: 61000, verified: true }, county: "Busia", verified: true },
  { id: "c-004", name: "Gladys Wanga", slug: "gladys-wanga", position: "Governor", partyId: "odm", party: { id: "odm", name: "Orange Democratic Movement", slug: "odm", candidateCount: 5100, followerCount: 2890000, verified: true }, county: "Homa Bay", verified: true, bio: "Governor of Homa Bay County." },
];

export default function ComparePage() {
  const searchParams = useSearchParams();
  const ids = searchParams.get("ids")?.split(",") || [];

  const preselected = useMemo(
    () => mockCandidates.filter((c) => ids.includes(c.id)),
    [ids]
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

      <CompareTool candidates={mockCandidates} preselected={preselected} />
    </div>
  );
}
