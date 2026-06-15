import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        county: true,
        constituency: true,
        ward: true,
        avatarUrl: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
        preferences: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const allowedFields = [
      "name",
      "phone",
      "county",
      "constituency",
      "ward",
      "avatarUrl",
    ];
    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "No valid fields to update" },
        { status: 400 }
      );
    }

    if (updates.name && typeof updates.name === "string" && updates.name.length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters" },
        { status: 400 }
      );
    }

    const user = await db.user.update({
      where: { id: session.user.id },
      data: updates,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        county: true,
        constituency: true,
        ward: true,
        avatarUrl: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    const { preferences } = body;
    if (preferences) {
      const prefs = await db.userPreferences.upsert({
        where: { userId: session.user.id },
        create: {
          userId: session.user.id,
          language: preferences.language,
          darkMode: preferences.darkMode,
          smsReminders: preferences.smsReminders,
          whatsappReminders: preferences.whatsappReminders,
          fontSize: preferences.fontSize,
        },
        update: {
          language: preferences.language,
          darkMode: preferences.darkMode,
          smsReminders: preferences.smsReminders,
          whatsappReminders: preferences.whatsappReminders,
          fontSize: preferences.fontSize,
        },
      });

      return NextResponse.json({ user: { ...user, preferences: prefs } });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
