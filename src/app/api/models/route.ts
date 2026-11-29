
import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.OLLAMA_BASE_URL;

  if (!baseUrl) {
    return NextResponse.json(
      { error: "OLLAMA_BASE_URL is not configured" },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(`${baseUrl}/api/tags`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`Ollama HTTP error: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch Ollama models:", error);

    return NextResponse.json(
      { error: "Failed to fetch Ollama models" },
      { status: 502 },
    );
  }
}
