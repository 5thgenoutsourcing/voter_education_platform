import { NextResponse } from "next/server";
import { db } from "@/lib/db";

const leaderboardMock = [
  {
    rank: 1,
    county: "Nyeri",
    averageScore: 87.5,
    quizAttempts: 1250,
    badges: 340,
    registeredVoters: 483164,
  },
  {
    rank: 2,
    county: "Kiambu",
    averageScore: 85.3,
    quizAttempts: 3840,
    badges: 1020,
    registeredVoters: 1275842,
  },
  {
    rank: 3,
    county: "Nakuru",
    averageScore: 83.1,
    quizAttempts: 2920,
    badges: 780,
    registeredVoters: 1058780,
  },
  {
    rank: 4,
    county: "Kirinyaga",
    averageScore: 82.9,
    quizAttempts: 980,
    badges: 260,
    registeredVoters: 376001,
  },
  {
    rank: 5,
    county: "Meru",
    averageScore: 81.7,
    quizAttempts: 1890,
    badges: 510,
    registeredVoters: 775827,
  },
  {
    rank: 6,
    county: "Murang'a",
    averageScore: 81.2,
    quizAttempts: 1620,
    badges: 430,
    registeredVoters: 620929,
  },
  {
    rank: 7,
    county: "Nairobi City",
    averageScore: 79.8,
    quizAttempts: 6150,
    badges: 1640,
    registeredVoters: 2415652,
  },
  {
    rank: 8,
    county: "Embu",
    averageScore: 79.4,
    quizAttempts: 760,
    badges: 210,
    registeredVoters: 309468,
  },
  {
    rank: 9,
    county: "Uasin Gishu",
    averageScore: 78.6,
    quizAttempts: 1340,
    badges: 360,
    registeredVoters: 506138,
  },
  {
    rank: 10,
    county: "Kisumu",
    averageScore: 77.9,
    quizAttempts: 1480,
    badges: 390,
    registeredVoters: 606754,
  },
  {
    rank: 11,
    county: "Kakamega",
    averageScore: 76.8,
    quizAttempts: 2150,
    badges: 570,
    registeredVoters: 844551,
  },
  {
    rank: 12,
    county: "Bomet",
    averageScore: 76.5,
    quizAttempts: 920,
    badges: 250,
    registeredVoters: 376985,
  },
  {
    rank: 13,
    county: "Nandi",
    averageScore: 76.2,
    quizAttempts: 1010,
    badges: 280,
    registeredVoters: 406288,
  },
  {
    rank: 14,
    county: "Makueni",
    averageScore: 75.8,
    quizAttempts: 1180,
    badges: 310,
    registeredVoters: 479401,
  },
  {
    rank: 15,
    county: "Homa Bay",
    averageScore: 74.9,
    quizAttempts: 1320,
    badges: 350,
    registeredVoters: 551071,
  },
  {
    rank: 16,
    county: "Siaya",
    averageScore: 74.3,
    quizAttempts: 1280,
    badges: 340,
    registeredVoters: 534456,
  },
  {
    rank: 17,
    county: "Bungoma",
    averageScore: 73.7,
    quizAttempts: 1590,
    badges: 420,
    registeredVoters: 646598,
  },
  {
    rank: 18,
    county: "Mombasa",
    averageScore: 72.5,
    quizAttempts: 1650,
    badges: 440,
    registeredVoters: 650545,
  },
  {
    rank: 19,
    county: "Machakos",
    averageScore: 72.1,
    quizAttempts: 1580,
    badges: 410,
    registeredVoters: 640149,
  },
  {
    rank: 20,
    county: "Kisii",
    averageScore: 71.8,
    quizAttempts: 1350,
    badges: 360,
    registeredVoters: 546580,
  },
  {
    rank: 21,
    county: "Nyandarua",
    averageScore: 71.4,
    quizAttempts: 890,
    badges: 240,
    registeredVoters: 362717,
  },
  {
    rank: 22,
    county: "Kericho",
    averageScore: 71.1,
    quizAttempts: 1050,
    badges: 280,
    registeredVoters: 428617,
  },
  {
    rank: 23,
    county: "Trans-Nzoia",
    averageScore: 70.5,
    quizAttempts: 980,
    badges: 260,
    registeredVoters: 398571,
  },
  {
    rank: 24,
    county: "Kitui",
    averageScore: 70.2,
    quizAttempts: 1320,
    badges: 350,
    registeredVoters: 532877,
  },
  {
    rank: 25,
    county: "Kilifi",
    averageScore: 69.8,
    quizAttempts: 1460,
    badges: 380,
    registeredVoters: 588602,
  },
  {
    rank: 26,
    county: "Migori",
    averageScore: 69.4,
    quizAttempts: 1160,
    badges: 310,
    registeredVoters: 469019,
  },
  {
    rank: 27,
    county: "Busia",
    averageScore: 69.1,
    quizAttempts: 1040,
    badges: 280,
    registeredVoters: 416756,
  },
  {
    rank: 28,
    county: "Kajiado",
    averageScore: 68.7,
    quizAttempts: 1150,
    badges: 300,
    registeredVoters: 463273,
  },
  {
    rank: 29,
    county: "Elgeyo-Marakwet",
    averageScore: 68.3,
    quizAttempts: 540,
    badges: 150,
    registeredVoters: 213884,
  },
  {
    rank: 30,
    county: "Nyamira",
    averageScore: 67.9,
    quizAttempts: 810,
    badges: 220,
    registeredVoters: 323207,
  },
  {
    rank: 31,
    county: "Tharaka-Nithi",
    averageScore: 67.5,
    quizAttempts: 580,
    badges: 160,
    registeredVoters: 232445,
  },
  {
    rank: 32,
    county: "Vihiga",
    averageScore: 67.2,
    quizAttempts: 780,
    badges: 210,
    registeredVoters: 310043,
  },
  {
    rank: 33,
    county: "Baringo",
    averageScore: 66.8,
    quizAttempts: 710,
    badges: 190,
    registeredVoters: 281053,
  },
  {
    rank: 34,
    county: "Laikipia",
    averageScore: 66.4,
    quizAttempts: 660,
    badges: 180,
    registeredVoters: 263012,
  },
  {
    rank: 35,
    county: "Narok",
    averageScore: 65.9,
    quizAttempts: 980,
    badges: 260,
    registeredVoters: 398784,
  },
  {
    rank: 36,
    county: "Kwale",
    averageScore: 65.5,
    quizAttempts: 820,
    badges: 220,
    registeredVoters: 328316,
  },
  {
    rank: 37,
    county: "West Pokot",
    averageScore: 65.2,
    quizAttempts: 560,
    badges: 150,
    registeredVoters: 220026,
  },
  {
    rank: 38,
    county: "Samburu",
    averageScore: 64.8,
    quizAttempts: 260,
    badges: 70,
    registeredVoters: 103574,
  },
  {
    rank: 39,
    county: "Taita-Taveta",
    averageScore: 64.4,
    quizAttempts: 450,
    badges: 120,
    registeredVoters: 181827,
  },
  {
    rank: 40,
    county: "Garissa",
    averageScore: 64.1,
    quizAttempts: 520,
    badges: 140,
    registeredVoters: 201473,
  },
  {
    rank: 41,
    county: "Isiolo",
    averageScore: 63.7,
    quizAttempts: 230,
    badges: 60,
    registeredVoters: 89194,
  },
  {
    rank: 42,
    county: "Lamu",
    averageScore: 63.3,
    quizAttempts: 210,
    badges: 55,
    registeredVoters: 81537,
  },
  {
    rank: 43,
    county: "Turkana",
    averageScore: 62.8,
    quizAttempts: 590,
    badges: 160,
    registeredVoters: 232700,
  },
  {
    rank: 44,
    county: "Marsabit",
    averageScore: 62.4,
    quizAttempts: 350,
    badges: 90,
    registeredVoters: 139940,
  },
  {
    rank: 45,
    county: "Tana River",
    averageScore: 62.1,
    quizAttempts: 360,
    badges: 95,
    registeredVoters: 141092,
  },
  {
    rank: 46,
    county: "Mandera",
    averageScore: 61.7,
    quizAttempts: 540,
    badges: 140,
    registeredVoters: 217356,
  },
  {
    rank: 47,
    county: "Wajir",
    averageScore: 61.2,
    quizAttempts: 520,
    badges: 135,
    registeredVoters: 207758,
  },
];

export async function GET() {
  try {
    const attempts = await db.quizAttempt.findMany({
      include: {
        user: {
          select: { county: true },
        },
      },
    });

    if (attempts.length === 0) {
      return NextResponse.json(leaderboardMock);
    }

    const countyMap = new Map<
      string,
      { totalScore: number; count: number }
    >();

    for (const attempt of attempts) {
      const county = attempt.user.county || "Unknown";
      const existing = countyMap.get(county) || { totalScore: 0, count: 0 };
      existing.totalScore += attempt.score;
      existing.count += 1;
      countyMap.set(county, existing);
    }

    const leaderboard = Array.from(countyMap.entries())
      .map(([county, data]) => ({
        county,
        averageScore: Math.round((data.totalScore / data.count) * 10) / 10,
        quizAttempts: data.count,
      }))
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 47)
      .map((entry, index) => ({
        rank: index + 1,
        ...entry,
        badges: 0,
        registeredVoters: 0,
      }));

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error("Leaderboard error:", error);
    return NextResponse.json(leaderboardMock);
  }
}
