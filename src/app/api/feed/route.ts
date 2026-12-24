import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { getFeed } from "@/lib/matching";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const profiles = getFeed(getDb());
    return NextResponse.json(
      { profiles },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("GET /api/feed error:", error);
    return NextResponse.json(
      { error: "Failed to load profiles" },
      { status: 500 }
    );
  }
}
