import { NextRequest, NextResponse } from "next/server";
import { timeline } from "@/lib/data/election-timeline";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const type = searchParams.get("type")?.toLowerCase();

  let data = timeline;

  if (type) {
    data = data.filter((e) => e.type.toLowerCase() === type);
  }

  data.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return NextResponse.json(data);
}
