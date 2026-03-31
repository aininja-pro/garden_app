import { NextRequest, NextResponse } from "next/server";
import { getZone } from "@/lib/zones";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const zip = searchParams.get("zip") ?? "";

  if (!zip) {
    return NextResponse.json({ error: "zip is required" }, { status: 400 });
  }

  try {
    const data = await getZone(zip);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Zone lookup failed" },
      { status: 502 }
    );
  }
}
