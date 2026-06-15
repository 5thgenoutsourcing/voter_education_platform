import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { openrouter, GEMINI_FLASH, ELIMU_SYSTEM_PROMPT } from "@/lib/openrouter";
import { streamText } from "ai";

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const result = streamText({
      model: openrouter.chat(GEMINI_FLASH),
      system: ELIMU_SYSTEM_PROMPT,
      messages,
      maxOutputTokens: 1024,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
