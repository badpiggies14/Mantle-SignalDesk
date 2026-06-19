import { NextResponse } from "next/server";
import { getLockedSourceState, unlockSource } from "@/lib/x402Mock";

export async function GET() {
  return NextResponse.json(getLockedSourceState(), { status: 402 });
}

export async function POST(request: Request) {
  let payload = "demo-payment-payload";

  try {
    const body = (await request.json()) as { payload?: unknown };
    if (typeof body.payload === "string" && body.payload.trim()) {
      payload = body.payload.trim();
    }
  } catch {
    payload = "demo-payment-payload";
  }

  return NextResponse.json(unlockSource(payload));
}
