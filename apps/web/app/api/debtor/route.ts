import { NextRequest, NextResponse } from "next/server";

const API_BASE = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export async function GET(req: NextRequest) {
  const iin = req.nextUrl.searchParams.get("iin");
  if (!iin) {
    return NextResponse.json({ error: "iin required" }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${API_BASE}/debtor?iin=${encodeURIComponent(iin)}`, {
      headers: { "Content-Type": "application/json" },
    });
    const data = await upstream.json();
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json({ error: "upstream error" }, { status: 502 });
  }
}
