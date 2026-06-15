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

    const userId = session.user.id;

    const [quizAttemptsCount, quizAgg, badgesCount, chatSessionsCount] =
      await Promise.all([
        db.quizAttempt.count({ where: { userId } }),
        db.quizAttempt.aggregate({
          where: { userId },
          _avg: { score: true },
          _sum: { score: true },
          _max: { score: true },
          _count: { total: true },
        }),
        db.userBadge.count({ where: { userId } }),
        db.chatSession.count({ where: { userId } }),
      ]);

    const totalCompleted = quizAttemptsCount;
    const averageScore = quizAgg._avg.score
      ? Math.round(quizAgg._avg.score * 10) / 10
      : 0;
    const totalPoints = quizAgg._sum.score || 0;
    const bestScore = quizAgg._max.score || 0;

    return NextResponse.json({
      progress: {
        quizAttemptsCount: totalCompleted,
        averageScore,
        totalPoints,
        bestScore,
        badgesCount,
        chatSessionsCount,
      },
    });
  } catch (error) {
    console.error("Progress fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
