import { NextRequest } from "next/server";
import { anthropic, buildPlanningPrompt, PLANNING_MODEL } from "@/lib/claude";
import type { PlanningContext } from "@/lib/claude";

export const runtime = "nodejs"; // streaming needs Node runtime

export async function POST(req: NextRequest) {
  let body: PlanningContext;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON body", { status: 400 });
  }

  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();

  const send = (data: object) => {
    writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
  };

  // Stream the Claude response asynchronously
  (async () => {
    try {
      const stream = anthropic.messages.stream({
        model: PLANNING_MODEL,
        max_tokens: 8192,
        system: buildPlanningPrompt(body),
        messages: [
          {
            role: "user",
            content:
              "Generate a complete ecosystem planting plan for this yard. Return only valid JSON matching the output schema.",
          },
        ],
      });

      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          send({ type: "delta", text: event.delta.text });
        }
      }

      const final = await stream.finalMessage();
      const rawText = final.content
        .filter((b) => b.type === "text")
        .map((b) => (b as { type: "text"; text: string }).text)
        .join("");

      // Parse and validate the JSON plan — strip markdown code fences if present
      try {
        const cleaned = rawText
          .replace(/^[\s\S]*?```(?:json)?\s*/i, "")
          .replace(/\s*```[\s\S]*$/, "")
          .trim();
        const plan = JSON.parse(cleaned);
        send({ type: "complete", plan });
      } catch (parseErr) {
        console.error("JSON parse failed. Raw text (first 500 chars):", rawText.slice(0, 500));
        console.error("Parse error:", parseErr);
        send({ type: "error", message: "Plan JSON could not be parsed. Please try again." });
      }
    } catch (err) {
      send({
        type: "error",
        message: err instanceof Error ? err.message : "Unknown error from AI",
      });
    } finally {
      writer.close();
    }
  })();

  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
