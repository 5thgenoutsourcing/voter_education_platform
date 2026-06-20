import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const county = searchParams.get("county")?.toLowerCase();

    const posts = await db.mtaaniPost.findMany({
      where: county
        ? { county: { equals: county, mode: "insensitive" as const } }
        : undefined,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatarUrl: true,
          },
        },
      },
      orderBy: { createdAt: "desc" as const },
    });

    if (posts.length === 0) {
      return NextResponse.json({
        posts: [],
        message: "No mtaani posts found.",
      });
    }

    return NextResponse.json(posts);
  } catch (error) {
    console.error("Mtaani GET error:", error);
    return NextResponse.json(
      { posts: [], error: "Failed to fetch mtaani posts" },
      { status: 500 }
    );
  }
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
    const { content, ward, constituency, county } = body;

    if (!content || !ward || !constituency || !county) {
      return NextResponse.json(
        { error: "content, ward, constituency, and county are required" },
        { status: 400 }
      );
    }

    const post = await db.mtaaniPost.create({
      data: {
        userId: session.user.id,
        content,
        ward,
        constituency,
        county,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatarUrl: true,
          },
        },
      },
    });

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error("Mtaani POST error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
