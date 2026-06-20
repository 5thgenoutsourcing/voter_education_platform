import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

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

  const where: Record<string, unknown> = {};
  if (county) where.county = { equals: county, mode: "insensitive" };
  if (constituency) where.constituency = { equals: constituency, mode: "insensitive" };
  if (ward) where.ward = { equals: ward, mode: "insensitive" };
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { ward: { contains: search, mode: "insensitive" } },
      { constituency: { contains: search, mode: "insensitive" } },
    ];
  }

  const [total, stations] = await Promise.all([
    db.pollingStation.count({ where }),
    db.pollingStation.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { name: "asc" },
    }),
  ]);

  const totalPages = Math.ceil(total / limit);

  if (stations.length === 0) {
    return NextResponse.json({
      data: stations,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: false,
        hasPrev: page > 1,
      },
      message: "No polling stations found. Database may need seeding.",
    });
  }

  return NextResponse.json({
    data: stations,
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
