import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const badges = await db.userBadge.findMany({
      where: { userId: session.user.id },
      orderBy: { earnedAt: "desc" },
    });

    return NextResponse.json({ badges });
  } catch (error) {
    console.error("Badges fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
