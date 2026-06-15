import { NextRequest, NextResponse } from "next/server";
import { counties } from "@/lib/data/counties";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search")?.toLowerCase();

  let data = counties;

  if (search) {
    data = data.filter(
      (c) =>
        c.name.toLowerCase().includes(search) ||
        c.slug.toLowerCase().includes(search) ||
        (c.capital && c.capital.toLowerCase().includes(search))
    );
  }

  return NextResponse.json(data);
}
