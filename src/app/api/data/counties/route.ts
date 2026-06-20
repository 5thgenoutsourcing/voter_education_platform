import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search")?.toLowerCase();

  const counties = await db.county.findMany({
    where: search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" as const } },
            { slug: { contains: search, mode: "insensitive" as const } },
            { capital: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : undefined,
    orderBy: { name: "asc" as const },
  });

  if (counties.length === 0) {
    return NextResponse.json({
      counties: [],
      message: "No counties found. Database may need seeding.",
    });
  }

  return NextResponse.json(counties);
}
