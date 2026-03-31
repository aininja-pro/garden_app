import { NextRequest, NextResponse } from "next/server";
import wildlifeData from "@/data/wildlife.json";

export const dynamic = "force-static";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const goalsParam = searchParams.get("goals");

  if (!goalsParam) {
    return NextResponse.json(wildlifeData);
  }

  const goals = goalsParam.split(",").map((g) => g.trim());

  // Filter wildlife whose type or id matches any requested goal
  const filtered = wildlifeData.filter((w) =>
    goals.some(
      (g) =>
        w.id.includes(g) ||
        w.type.includes(g) ||
        w.commonName.toLowerCase().includes(g.toLowerCase())
    )
  );

  return NextResponse.json(filtered.length > 0 ? filtered : wildlifeData);
}
