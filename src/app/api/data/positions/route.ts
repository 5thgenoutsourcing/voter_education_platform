import { NextResponse } from "next/server";
import { positions } from "@/lib/data/positions";

// NOTE: This endpoint still serves from the static positions file.
// Positions are constitutional and do not change frequently.
// TODO: If a Position model is added to the database in the future,
//       migrate this endpoint to query db.position.findMany() instead.

export async function GET() {
  return NextResponse.json(positions);
}
