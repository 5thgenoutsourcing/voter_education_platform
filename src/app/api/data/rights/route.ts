import { NextResponse } from "next/server";
import {
  politicalParticipationRights,
  fundamentalFreedomsRights,
  electoralRightsList,
} from "@/lib/data/kenya-rights";
import type { RightsCategory } from "@/types";

const categories: RightsCategory[] = [
  {
    id: "political-participation",
    name: "Political Participation",
    icon: "🗳️",
    description:
      "Rights that enable citizens to participate in the political process including voting, standing for election, and joining political parties.",
    color: "#2563EB",
    rights: politicalParticipationRights,
  },
  {
    id: "fundamental-freedoms",
    name: "Fundamental Freedoms",
    icon: "🕊️",
    description:
      "Core freedoms guaranteed by the Constitution including expression, assembly, association, and access to information.",
    color: "#059669",
    rights: fundamentalFreedomsRights,
  },
  {
    id: "electoral-rights",
    name: "Electoral Rights",
    icon: "⚖️",
    description:
      "Rights ensuring free, fair, and transparent elections administered by an independent electoral commission.",
    color: "#7C3AED",
    rights: electoralRightsList,
  },
];

export async function GET() {
  return NextResponse.json(categories);
}
