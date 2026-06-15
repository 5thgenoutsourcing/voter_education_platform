import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { parties as staticParties } from "@/lib/data/parties";
import type { PartyData } from "@/types";

type PartyRecord = PartyData;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.toLowerCase();

    let records: PartyRecord[] = [];
    try {
      const dbParties = await db.party.findMany({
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
      records = dbParties as unknown as PartyRecord[];
    } catch {
      records = staticParties as PartyRecord[];
    }

    if (records.length === 0) {
      records = staticParties as PartyRecord[];
    }

    if (search && records.length > 0) {
      records = records.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.slug.toLowerCase().includes(search) ||
          (p.slogan && p.slogan.toLowerCase().includes(search))
      );
    }

    return NextResponse.json(records);
  } catch (error) {
    console.error("Parties endpoint error:", error);

    const { searchParams } = request.nextUrl;
    const search = searchParams.get("search")?.toLowerCase();
    const data = staticParties.filter((p) =>
      search
        ? p.name.toLowerCase().includes(search) ||
          p.slug.toLowerCase().includes(search) ||
          (p.slogan && p.slogan.toLowerCase().includes(search))
        : true
    );

    return NextResponse.json(data);
  }
}
