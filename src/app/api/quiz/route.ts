import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { quizQuestions } from "@/lib/data/quiz-questions";

// NOTE: Quiz questions are still served from the static file.
// TODO: When a QuizQuestion model is added to the database,
//       migrate the GET handler to query db.quizQuestion.findMany().

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category")?.toLowerCase();

  let data = quizQuestions;
  if (category) {
    data = data.filter((q) => q.category.toLowerCase() === category);
  }

  const questions = data.map(({ correctIndex, ...rest }) => rest);
  return NextResponse.json(questions);
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { quizId, score, total, answers } = body;

    if (!quizId || typeof score !== "number" || typeof total !== "number") {
      return NextResponse.json(
        { error: "quizId, score, and total are required" },
        { status: 400 }
      );
    }

    if (score < 0 || score > total) {
      return NextResponse.json(
        { error: "Score must be between 0 and total" },
        { status: 400 }
      );
    }

    const attempt = await db.quizAttempt.create({
      data: {
        userId: session.user.id,
        quizId,
        score,
        total,
        answers: answers || {},
      },
    });

    return NextResponse.json({ attempt }, { status: 201 });
  } catch (error) {
    console.error("Quiz submission error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
