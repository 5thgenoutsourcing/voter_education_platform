import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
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
    const { messages, sessionId } = body;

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

    const stream = result.toTextStreamResponse();

    if (!stream.body) {
      return new Response("Stream unavailable", { status: 500 });
    }

    const reader = stream.body.getReader();
    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        let fullContent = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            fullContent += new TextDecoder().decode(value, { stream: true });
            controller.enqueue(value);
          }
        } finally {
          controller.close();

          if (fullContent && session.user) {
            const assistantMsg = { role: "assistant", content: fullContent };
            const allMsgs = [...messages, assistantMsg];

            const title =
              allMsgs.find((m: { role: string }) => m.role === "user")?.content?.slice(0, 60) || "New Chat";

            try {
              if (sessionId) {
                const existing = await db.chatSession.findFirst({
                  where: { id: sessionId, userId: session.user.id },
                });
                if (existing) {
                  await db.chatSession.update({
                    where: { id: sessionId },
                    data: { messages: allMsgs },
                  });
                }
              } else {
                await db.chatSession.create({
                  data: {
                    userId: session.user.id,
                    title,
                    messages: allMsgs,
                  },
                });
              }
            } catch {
              // Silently fail — the chat still works even if saving fails
            }
          }
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
