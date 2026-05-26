import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { JobSearchInputSchema } from "@/lib/schemas";
import { generateJobListings } from "@/lib/anthropic";
import { checkRateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";
import type { JobListing, JobSearchResponse } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8 * 1024;

const getClientIp = (req: NextRequest): string => {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip") ?? "127.0.0.1";
};

const sortJobs = (jobs: JobListing[], sort: string): JobListing[] => {
  const copy = [...jobs];
  switch (sort) {
    case "most_recent":
      return copy.sort(
        (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      );
    case "highest_salary":
      return copy.sort((a, b) => b.salary.max - a.salary.max);
    case "best_match":
    default:
      return copy.sort((a, b) => b.matchScore - a.matchScore);
  }
};

export async function POST(req: NextRequest) {
  const requestId = randomUUID();
  const ip = getClientIp(req);

  if (req.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") {
    return NextResponse.json(
      { error: "unsupported_media_type", message: "Content-Type must be application/json", requestId },
      { status: 415 }
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "payload_too_large", message: "Request body too large", requestId },
      { status: 413 }
    );
  }

  const rl = checkRateLimit(`jobs:${ip}`);
  const rlHeaders: HeadersInit = {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
    "X-RateLimit-Reset": String(Math.floor(rl.resetAt / 1000)),
  };
  if (!rl.allowed) {
    logger.warn("Rate limit exceeded", { requestId, ip });
    return NextResponse.json(
      { error: "rate_limited", message: "Too many requests. Try again shortly.", requestId },
      { status: 429, headers: rlHeaders }
    );
  }

  let rawBody: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "payload_too_large", message: "Request body too large", requestId },
        { status: 413, headers: rlHeaders }
      );
    }
    rawBody = text ? JSON.parse(text) : {};
  } catch {
    return NextResponse.json(
      { error: "invalid_json", message: "Request body is not valid JSON", requestId },
      { status: 400, headers: rlHeaders }
    );
  }

  const parsed = JobSearchInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "validation_failed",
        message: "Invalid search filters",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
        requestId,
      },
      { status: 400, headers: rlHeaders }
    );
  }

  try {
    const { jobs, usage } = await generateJobListings(parsed.data, requestId);
    const sorted = sortJobs(jobs, parsed.data.sort);
    const body: JobSearchResponse = {
      jobs: sorted,
      usage,
      requestId,
      generatedAt: new Date().toISOString(),
    };
    return NextResponse.json(body, {
      status: 200,
      headers: {
        ...rlHeaders,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    logger.error("Job generation failed", { requestId, message });
    const isConfigError = message.includes("ANTHROPIC_API_KEY");
    return NextResponse.json(
      {
        error: isConfigError ? "configuration_error" : "generation_failed",
        message: isConfigError ? message : "Failed to generate job listings",
        requestId,
      },
      { status: isConfigError ? 500 : 502, headers: rlHeaders }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "method_not_allowed", message: "Use POST" }, { status: 405 });
}
