import { NextResponse } from "next/server";
import {
  rightsCategories,
  pollingStationGuide,
} from "@/lib/data/kenya-rights";

export async function GET() {
  return NextResponse.json({
    categories: rightsCategories,
    pollingGuide: pollingStationGuide,
  });
}
