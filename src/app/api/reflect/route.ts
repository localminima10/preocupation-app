import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const reflectionRequestSchema = z.object({
  analysisId: z.string().uuid(),
  worryText: z.string(),
  factText: z.string(),
  excessCategory: z.enum(["emotion", "belief", "imagined_scenario"]),
  branch: z.enum(["requires_action", "no_action"]),
});

const reflectionResponseSchema = z.object({
  emotions: z.array(z.string()).length(3),
  beliefs: z.array(z.string()).length(3),
  insight: z.string().min(1),
});

const OPENAI_TIMEOUT = 15_000;

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = reflectionRequestSchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (!openaiKey) {
    return NextResponse.json(
      { error: "AI service not configured" },
      { status: 503 }
    );
  }

  const prompt = `You are a compassionate mental wellness assistant. A user has analyzed a worry and needs reflection support.

Worry: "${body.worryText}"
Factual core: "${body.factText}"
Excess category: ${body.excessCategory}
Decision: ${body.branch}

Provide a structured reflection with EXACTLY:
- 3 emotions the user might be experiencing (short phrases)
- 3 beliefs that might be driving this worry (short phrases)
- 1 insight that could help them see this worry differently (1-2 sentences)

Respond in JSON format:
{"emotions": ["...", "...", "..."], "beliefs": ["...", "...", "..."], "insight": "..."}

Only respond with the JSON object, nothing else.`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), OPENAI_TIMEOUT);

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 300,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json(
        { fallback: true, error: "AI service error" },
        { status: 200 }
      );
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { fallback: true, error: "Empty AI response" },
        { status: 200 }
      );
    }

    // Parse the JSON from the response
    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      return NextResponse.json(
        { fallback: true, error: "Malformed AI response" },
        { status: 200 }
      );
    }

    // Validate the structure
    const validated = reflectionResponseSchema.safeParse(parsed);
    if (!validated.success) {
      return NextResponse.json(
        { fallback: true, error: "AI response does not match expected schema" },
        { status: 200 }
      );
    }

    return NextResponse.json({
      fallback: false,
      emotions: validated.data.emotions,
      beliefs: validated.data.beliefs,
      insight: validated.data.insight,
    });
  } catch (err) {
    // Timeout or network error
    const isAbort = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        fallback: true,
        error: isAbort ? "AI request timed out" : "AI service unavailable",
      },
      { status: 200 }
    );
  }
}
