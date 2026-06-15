import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const position = searchParams.get("position");
    const county = searchParams.get("county");
    const party = searchParams.get("party");
    const search = searchParams.get("search")?.toLowerCase();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: Record<string, any> = {};
    if (position) where.position = { equals: position, mode: "insensitive" };
    if (county) where.county = { equals: county, mode: "insensitive" };
    if (party) where.partyId = party;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { bio: { contains: search, mode: "insensitive" } },
      ];
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let candidates: any[] = [];
    try {
      candidates = await db.candidate.findMany({
        where,
        include: { party: true },
        orderBy: { name: "asc" },
      });
    } catch {
      candidates = [];
    }

    return NextResponse.json(candidates);
  } catch (error) {
    console.error("Candidates endpoint error:", error);
    return NextResponse.json([]);
  }
}
