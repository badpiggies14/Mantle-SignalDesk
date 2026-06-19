import { NextResponse } from "next/server";
import { runResearchWithProvider } from "@/lib/provider";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { thesis?: unknown };
    const thesis = typeof body.thesis === "string" ? body.thesis.trim() : "";

    if (!thesis) {
      return NextResponse.json(
        {
          error: "Please provide a thesis to research."
        },
        { status: 400 }
      );
    }

    const response = await runResearchWithProvider(thesis);
    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      {
        error: "SignalDesk could not generate the brief. Please try again with a shorter thesis."
      },
      { status: 500 }
    );
  }
}
