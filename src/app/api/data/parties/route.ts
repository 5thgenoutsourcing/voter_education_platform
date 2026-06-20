import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.toLowerCase();

    const parties = await db.party.findMany({
      where: search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" as const } },
              { slug: { contains: search, mode: "insensitive" as const } },
              { slogan: { contains: search, mode: "insensitive" as const } },
            ],
          }
        : undefined,
      orderBy: { followerCount: "desc" as const },
    });

    if (parties.length === 0) {
      return NextResponse.json({
        parties: [],
        message: "No political parties found. Database may need seeding.",
      });
    }

    return NextResponse.json(parties);
  } catch (error) {
    console.error("Parties endpoint error:", error);
    return NextResponse.json(
      { parties: [], error: "Failed to fetch parties" },
      { status: 500 }
    );
  }
}
