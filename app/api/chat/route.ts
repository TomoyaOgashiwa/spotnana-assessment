import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import type { ApiErrorResponse, ApiSuccessResponse } from "@/lib/types";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt: unknown = body?.prompt;

    if (!prompt || typeof prompt !== "string" || prompt.trim() === "") {
      return NextResponse.json<ApiErrorResponse>(
        { error: "prompt is required", code: "INVALID_REQUEST" },
        { status: 400 },
      );
    }

    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: prompt,
      max_output_tokens: 1000,
    });

    return NextResponse.json<ApiSuccessResponse>({
      content: response.output_text,
    });
  } catch (err) {
    console.error("[chat/route]", err);
    return NextResponse.json<ApiErrorResponse>(
      { error: "Failed to get response from AI", code: "OPENAI_ERROR" },
      { status: 500 },
    );
  }
}
