import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { getMatches } from "@/lib/matching";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const matches = getMatches(getDb());
    return NextResponse.json(
      { matches },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/matches error:", error);
    return NextResponse.json(
      { error: "Failed to load matches" },
      { status: 500 }
    );
  }
}
