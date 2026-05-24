import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !body.name || !body.email || !body.subject || !body.message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Phase 4 will replace this with a real Mailgun send.
  console.log("[contact] submission received:", body);

  return NextResponse.json({ ok: true });
}
