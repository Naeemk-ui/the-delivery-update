import { createHmac } from "node:crypto";

export const maxDuration = 30;
const supportUrl = "https://thedelivery.co.za/delivery-support/guide.php";

export async function POST(req: Request) {
  const secret = process.env.DELIVERY_SUPPORT_PROXY_SECRET;
  if (!secret) return new Response(null, { status: 503 });
  if (Number(req.headers.get("content-length")) > 64000) return new Response(null, { status: 413 });
  const input = await req.json().catch(() => null);
  if (!Array.isArray(input?.messages) || input.messages.length < 1 || input.messages.length > 9 ||
      !input.messages.every((m: { role?: string; content?: string } | null) =>
        m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" &&
        m.content.trim() && m.content.length <= 1500) ||
      input.messages.at(-1).role !== "user") {
    return new Response(null, { status: 400 });
  }
  const source = req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-forwarded-for") || "local";
  const visitor = createHmac("sha256", secret).update(source.split(",")[0].trim()).digest("hex");
  try {
    const response = await fetch(supportUrl, {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(25000),
      headers: { "Content-Type": "application/json", "X-Delivery-Support": secret },
      body: JSON.stringify({ visitor, messages: input.messages.map(({role, content}: {role: string; content: string}) => ({role, content})) }),
    });
    if (!response.ok) return new Response(null, { status: response.status === 429 ? 429 : 503 });
    const reply = await response.text();
    return reply.trim() ? new Response(reply, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } }) : new Response(null,{status:503});
  } catch {
    return new Response(null, { status: 503 });
  }
}
