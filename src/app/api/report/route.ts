import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !body.name || !body.email || !body.incidentType || !body.description) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Phase 4 will replace this with a real Mailgun send.
  console.log("[report] submission received:", body);

  return NextResponse.json({ ok: true });
}
