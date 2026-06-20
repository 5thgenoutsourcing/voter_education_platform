import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const type = searchParams.get("type")?.toLowerCase();

  const events = await db.electionEvent.findMany({
    where: type ? { type: { equals: type, mode: "insensitive" } } : undefined,
    orderBy: { date: "asc" },
  });

  if (events.length === 0) {
    return NextResponse.json({
      events: [],
      message: "No election events found. Database may need seeding.",
    });
  }

  return NextResponse.json(events);
}
