import { NextRequest, NextResponse } from "next/server";
import { pollingStations } from "@/lib/data/polling-stations";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const county = searchParams.get("county")?.toLowerCase();
  const constituency = searchParams.get("constituency")?.toLowerCase();
  const ward = searchParams.get("ward")?.toLowerCase();
  const search = searchParams.get("search")?.toLowerCase();
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(
    100,
    Math.max(1, parseInt(searchParams.get("limit") || "50", 10))
  );

  let filtered = pollingStations;

  if (county) {
    filtered = filtered.filter((s) => s.county.toLowerCase() === county);
  }
  if (constituency) {
    filtered = filtered.filter(
      (s) => s.constituency.toLowerCase() === constituency
    );
  }
  if (ward) {
    filtered = filtered.filter((s) => s.ward.toLowerCase() === ward);
  }
  if (search) {
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        s.ward.toLowerCase().includes(search) ||
        s.constituency.toLowerCase().includes(search)
    );
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return NextResponse.json({
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  });
}
