import { NextResponse } from "next/server";
import { agentRegistration } from "@/lib/agentRegistration";

export async function GET() {
  return NextResponse.json(agentRegistration);
}
