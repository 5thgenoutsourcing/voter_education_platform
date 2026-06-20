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

    const [quizCompleted, badgesEarned, chatSessions, recentAttempts, allAttempts, totalBadges] =
      await Promise.all([
        db.quizAttempt.count({ where: { userId } }),
        db.userBadge.count({ where: { userId } }),
        db.chatSession.count({ where: { userId } }),
        db.quizAttempt.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
          take: 5,
          select: { id: true, quizId: true, score: true, total: true, createdAt: true },
        }),
        db.quizAttempt.findMany({
          where: { userId },
          orderBy: { createdAt: "asc" },
          select: { createdAt: true },
        }),
        db.userBadge.findMany({
          where: { userId },
          select: { badgeId: true },
        }),
      ]);

    const totalQuizzes = 40;
    const learningProgress = quizCompleted > 0 ? Math.round((quizCompleted / totalQuizzes) * 100) : 0;

    let dailyStreak = 0;
    if (allAttempts.length > 0) {
      const dates = allAttempts.map((a) =>
        new Date(a.createdAt).toISOString().split("T")[0]
      );
      const uniqueDates = [...new Set(dates)].sort().reverse();
      const today = new Date().toISOString().split("T")[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];

      if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
        dailyStreak = 1;
        for (let i = 1; i < uniqueDates.length; i++) {
          const prev = new Date(uniqueDates[i - 1]);
          const curr = new Date(uniqueDates[i]);
          const diffDays = (prev.getTime() - curr.getTime()) / 86400000;
          if (Math.round(diffDays) === 1) {
            dailyStreak++;
          } else {
            break;
          }
        }
      }
    }

    const recentActivity = recentAttempts.map((a) => ({
      id: a.id,
      type: "quiz" as const,
      quizId: a.quizId,
      score: a.score,
      total: a.total,
      createdAt: a.createdAt.toISOString(),
      description: `Scored ${a.score}/${a.total} on quiz`,
    }));

    return NextResponse.json({
      stats: {
        quizCompleted,
        badgesEarned,
        chatSessions,
        dailyStreak,
        learningProgress,
      },
      recentActivity,
      badges: totalBadges.map((b) => b.badgeId),
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { error: "Failed to load dashboard stats" },
      { status: 500 }
    );
  }
}
