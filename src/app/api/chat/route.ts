import Anthropic from "@anthropic-ai/sdk";

// Reads ANTHROPIC_API_KEY from the environment (.env.local).
const client = new Anthropic();

const MAX_PROMPT_LENGTH = 2000;

export async function POST(request: Request) {
  const { prompt } = await request.json();

  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > MAX_PROMPT_LENGTH) {
    return new Response(`Prompt must be 1–${MAX_PROMPT_LENGTH} characters.`, { status: 400 });
  }

  const stream = client.beta.messages.stream({
    model: "claude-haiku-5-5",
    max_tokens: 4096, // hard cap for one answer
    output_config: { effort: "low" }, // a simple Q&A doesn't need deep reasoning
    // If the model declines, the API retries on a fallback model in the same request.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: "You are a helpful assistant. Answer briefly and clearly.",
    messages: [{ role: "user", content: prompt }],
  });

  const encoder = new TextEncoder();

  const body = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
          if (event.type === "message_delta" && event.delta.stop_reason === "refusal") {
            controller.enqueue(encoder.encode("\n\n[The model declined to answer.]"));
          }
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
    cancel() {
      stream.abort(); // the user closed the tab — stop paying for tokens
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
