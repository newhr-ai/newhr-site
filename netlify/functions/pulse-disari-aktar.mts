import { createHash, timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

// Yanıtları tek dosyada verir. Netlify'daki gizli PULSE_ANAHTAR değerini ister.
// Kullanım: GET /api/pulse-disari-aktar?anket=bordro&donem=2026-12  (Authorization: Bearer <anahtar>)

const ozet = (x: string) => createHash("sha256").update(x).digest();

export default async (req: Request, context: Context) => {
  const anahtar = process.env.PULSE_ANAHTAR;
  const gelen = req.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  if (!anahtar || !timingSafeEqual(ozet(gelen), ozet(anahtar)))
    return new Response("Bulunamadı", { status: 404 });

  const p = new URL(req.url).searchParams;
  const yol = `${p.get("anket")}/${p.get("donem")}`;
  if (!/^[a-z-]+\/\d{4}-\d{2}$/.test(yol)) return new Response("anket ve donem gerekli", { status: 400 });

  const canli = context.deploy?.context === "production";
  const depo = getStore({ name: canli ? "pulse" : "pulse-deneme", consistency: "strong" });
  const oku = async (tur: string) => {
    const { blobs } = await depo.list({ prefix: `${yol}/${tur}/` });
    const kayitlar: unknown[] = [];
    for (let i = 0; i < blobs.length; i += 20)
      kayitlar.push(...(await Promise.all(blobs.slice(i, i + 20).map((b) => depo.get(b.key, { type: "json" })))));
    return kayitlar;
  };

  return Response.json(
    { sorular: await depo.get(`${yol}/sorular`, { type: "json" }), yanitlar: await oku("yanit"), yorumlar: await oku("yorum") },
    { headers: { "cache-control": "no-store" } }
  );
};

export const config: Config = {
  path: "/api/pulse-disari-aktar",
  method: "GET",
  rateLimit: { windowSize: 60, windowLimit: 10, aggregateBy: ["ip", "domain"] },
};
