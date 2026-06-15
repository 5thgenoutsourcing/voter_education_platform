"use client";

import { MapPin, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import StationFinder from "@/components/explore/StationFinder";

export default function StationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Polling Station Finder</h1>
        <p className="text-white/40">
          Find your designated polling station by searching name, ward, constituency, or filtering by county.
        </p>
      </div>

      <div className={cn(
        "p-4 rounded-2xl flex items-start gap-3",
        "backdrop-blur-2xl bg-[#C8A951]/5 border border-[#C8A951]/15"
      )}>
        <Info className="w-5 h-5 text-[#C8A951] shrink-0 mt-0.5" />
        <p className="text-white/50 text-sm">
          You can also verify your polling station by sending your National ID number via SMS to <strong className="text-[#C8A951]">70000</strong> or visiting <strong className="text-[#C8A951]">verify.iebc.or.ke</strong>. This tool uses sample polling station data for demonstration.
        </p>
      </div>

      <StationFinder />
    </div>
  );
}
