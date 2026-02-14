import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

export const runtime = "edge";

export async function GET() {
  // If env vars aren't set yet (local dev), return 0
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return NextResponse.json({ count: 0 });
  }

  const redis = new Redis({
    url: process.env.KV_REST_API_URL,
    token: process.env.KV_REST_API_TOKEN,
  });

  const count = await redis.incr("visits");
  return NextResponse.json({ count });
}
