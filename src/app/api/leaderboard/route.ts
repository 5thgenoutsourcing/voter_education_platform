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

    const attempts = await db.quizAttempt.groupBy({
      by: ["userId"],
      _avg: { score: true },
      _count: { id: true },
    });

    if (attempts.length === 0) {
      return NextResponse.json({
        entries: [],
        message: "No quiz activity yet. Be the first to climb the leaderboard!",
      });
    }

    const users = await db.user.findMany({
      where: {
        id: { in: attempts.map((a) => a.userId) },
      },
      select: {
        id: true,
        county: true,
        name: true,
      },
    });

    const userMap = new Map(users.map((u) => [u.id, u]));

    const badges = await db.userBadge.groupBy({
      by: ["userId"],
      _count: { id: true },
    });

    const badgeMap = new Map(badges.map((b) => [b.userId, b._count.id]));

    const entries = attempts
      .map((a, i) => {
        const user = userMap.get(a.userId);
        return {
          rank: i + 1,
          county: user?.county || "Unknown",
          name: user?.name || "Anonymous",
          averageScore: Math.round((a._avg.score || 0) * 10) / 10,
          quizAttempts: a._count.id,
          badges: badgeMap.get(a.userId) || 0,
          isCurrentUser: a.userId === session.user.id,
        };
      })
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 20)
      .map((entry, i) => ({ ...entry, rank: i + 1 }));

    const userEntry = entries.find((e) => e.isCurrentUser);

    return NextResponse.json({
      entries,
      userRank: userEntry ? userEntry.rank : null,
    });
  } catch (error) {
    console.error("Leaderboard error:", error);
    return NextResponse.json(
      { error: "Failed to load leaderboard", entries: [] },
      { status: 500 }
    );
  }
}
