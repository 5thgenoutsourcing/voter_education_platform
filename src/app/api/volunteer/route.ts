import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const county = searchParams.get("county")?.toLowerCase();

    const opportunities = await db.volunteerOpportunity.findMany({
      where: county
        ? { county: { equals: county, mode: "insensitive" as const } }
        : undefined,
      orderBy: { date: "asc" as const },
    });

    if (opportunities.length === 0) {
      return NextResponse.json({
        opportunities: [],
        message: "No volunteer opportunities found. Database may need seeding.",
      });
    }

    return NextResponse.json(opportunities);
  } catch (error) {
    console.error("Volunteer endpoint error:", error);
    return NextResponse.json(
      { opportunities: [], error: "Failed to fetch volunteer opportunities" },
      { status: 500 }
    );
  }
}
