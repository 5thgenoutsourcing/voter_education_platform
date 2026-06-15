import { NextResponse } from "next/server";
import { positions } from "@/lib/data/positions";

export async function GET() {
  return NextResponse.json(positions);
}
