import { readFile } from "node:fs/promises";
import path from "node:path";

const imageUrl = "https://thedelivery.co.za/public/assets/campaigns/market-weekly.webp";

export async function GET() {
  try {
    const upstream = await fetch(imageUrl, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(2200) });
    if (upstream.ok && upstream.headers.get("content-type")?.startsWith("image/webp")) {
      return new Response(await upstream.arrayBuffer(), { headers: {
        "Content-Type": "image/webp", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      } });
    }
  } catch {
    // The campaign origin can be refreshed independently of this site.
  }
  const local = await readFile(path.join(process.cwd(), "public", "images", "local-market.webp"));
  return new Response(new Uint8Array(local), { headers: {
    "Content-Type": "image/webp", "Cache-Control": "public, max-age=300",
  } });
}
