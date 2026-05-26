import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "job-search-claude",
    timestamp: new Date().toISOString(),
    anthropicConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
  });
}
