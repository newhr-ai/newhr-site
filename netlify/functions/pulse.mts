import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { anketler, gorunur } from "../../src/data/pulse/index.ts";
import { YORUM_SINIRI, yanitiDogrula } from "../../src/data/pulse/dogrula.ts";

// HR AI Pulse yanıtlarını kaydeder. Sonuç döndürmez.
// Saklanan: anket, dönem, dil, gün ve yanıtlar. IP adresi, saat ve tarayıcı bilgisi saklanmaz.
// Yorum ayrı bir kayıttır ve seçimlerle eşleştirilemez.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const cevap = (status: number, durum: string) =>
  Response.json({ durum }, { status, headers: { "cache-control": "no-store" } });

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") return cevap(405, "yontem");

  const kaynak = req.headers.get("origin");
  if (kaynak && kaynak !== new URL(req.url).origin) return cevap(403, "kaynak");

  let g: any;
  try {
    const metin = await req.text();
    if (metin.length > 8000) return cevap(413, "uzun");
    g = JSON.parse(metin);
  } catch {
    return cevap(400, "bicim");
  }
  if (typeof g !== "object" || g === null) return cevap(400, "bicim");

  // Gizli alanı yalnızca botlar doldurur. Kaydetmeden başarılı görünür.
  if (g.web) return cevap(200, "tamam");

  const canli = context.deploy?.context === "production";
  const anket = anketler.find((a) => a.kod === g.anket && a.donem === g.donem);
  if (!anket || !gorunur(anket, canli)) return cevap(404, "anket");
  if (anket.durum === "kapali") return cevap(410, "kapali");
  if (typeof g.no !== "string" || !UUID.test(g.no)) return cevap(400, "no");

  // Deneme yanıtları gerçek sonuçlara karışmasın diye ayrı depoda durur.
  const depo = getStore({ name: canli ? "pulse" : "pulse-deneme", consistency: "strong" });
  const ortak = {
    anket: anket.kod,
    donem: anket.donem,
    dil: g.dil === "en" ? "en" : "tr",
    gun: new Date().toISOString().slice(0, 10),
  };
  const yol = `${anket.kod}/${anket.donem}`;

  if (g.tur === "yorum") {
    const metin = typeof g.metin === "string" ? g.metin.trim().slice(0, YORUM_SINIRI) : "";
    if (!metin) return cevap(400, "bos");
    await depo.setJSON(`${yol}/yorum/${g.no}`, { ...ortak, metin, izin: g.izin === true }, { onlyIfNew: true });
    return cevap(200, "tamam");
  }

  const yanit = yanitiDogrula(anket, g);
  if (!yanit) return cevap(400, "yanit");

  // Her yanıt kendi anahtarıyla yazılır. Aynı numara yeniden gelirse ikinci kez sayılmaz.
  await depo.setJSON(`${yol}/yanit/${g.no}`, { ...ortak, ...yanit }, { onlyIfNew: true });
  // Dönemin soruları yanıtlarla birlikte saklanır.
  await depo.setJSON(`${yol}/sorular`, anket, { onlyIfNew: true });
  return cevap(200, "tamam");
};

export const config: Config = {
  path: "/api/pulse",
  rateLimit: { windowSize: 60, windowLimit: 20, aggregateBy: ["ip", "domain"] },
};
