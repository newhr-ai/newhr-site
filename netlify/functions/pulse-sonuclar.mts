import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";
import { anketler } from "../../src/data/pulse/index.ts";
import { EN_AZ, STIL, kacis, rapor, type Kayit } from "../../src/data/pulse/rapor.ts";

// Şifreli sonuç sayfası: yanıt sayısı, rapor ve Excel'e indirme.
// Şifre Netlify'daki gizli PULSE_ANAHTAR değeridir. Koda ve depoya yazılmaz.

const YOL = "/pulse/sonuclar";
const CEREZ = "__Host-pulse";
const GUN = 30;

const esit = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

/** Çerez şifreyi taşımaz. Bitiş zamanını ve şifreyle üretilmiş imzasını taşır. */
const imza = (bitis: string, anahtar: string) => createHmac("sha256", anahtar).update(`pulse:${bitis}`).digest("hex");
function girisVar(req: Request, anahtar: string) {
  const c = req.headers.get("cookie")?.match(new RegExp(`(?:^|; )${CEREZ}=(\\d+)\\.([0-9a-f]{64})(?:;|$)`));
  return !!c && Number(c[1]) > Date.now() && esit(c[2], imza(c[1], anahtar));
}

const ORTAK = { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow", "referrer-policy": "same-origin" };
const sayfa = (govde: string, status = 200) =>
  new Response(
    `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>HR AI Pulse sonuçları</title><style>${STIL}</style></head><body>${govde}</body></html>`,
    { status, headers: { ...ORTAK, "content-type": "text/html; charset=utf-8", "x-frame-options": "DENY" } },
  );
const giris = (uyari = "", status = 200) =>
  sayfa(`<main class="giris"><h1>Pulse sonuçları</h1><form method="post" action="${YOL}"><label for="s">Şifre</label><input id="s" name="sifre" type="password" autocomplete="current-password" required autofocus>${uyari && `<p role="alert"><strong>${uyari}</strong></p>`}<button class="dg">Aç</button></form></main>`, status);

/** Excel'in Türkçe sürümü için noktalı virgül. Formül gibi başlayan yazılar metne çevrilir. */
const hucre = (x: unknown) => `"${String(x ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;

export default async (req: Request, context: Context) => {
  const anahtar = process.env.PULSE_ANAHTAR;
  if (!anahtar) return sayfa(`<main class="giris"><h1>Pulse sonuçları</h1><p>Şifre henüz tanımlanmadı. Netlify'da PULSE_ANAHTAR değeri eklenip site yeniden yayınlanmalı.</p></main>`, 503);

  if (req.method === "POST") {
    const sifre = (await req.formData().catch(() => null))?.get("sifre");
    if (typeof sifre !== "string" || !esit(sifre, anahtar)) return giris("Şifre doğru değil. Yeniden deneyin.", 401);
    const bitis = String(Date.now() + GUN * 864e5);
    return new Response(null, {
      status: 303,
      headers: { ...ORTAK, location: YOL, "set-cookie": `${CEREZ}=${bitis}.${imza(bitis, anahtar)}; Path=/; Max-Age=${GUN * 86400}; HttpOnly; Secure; SameSite=Lax` },
    });
  }
  if (!girisVar(req, anahtar)) return giris();

  const p = new URL(req.url).searchParams;
  const anket = anketler.find((a) => a.kod === (p.get("anket") ?? anketler[0].kod));
  if (!anket) return sayfa(`<main class="giris"><p>Böyle bir anket yok.</p></main>`, 404);

  const canli = context.deploy?.context === "production";
  const depo = getStore({ name: canli ? "pulse" : "pulse-deneme", consistency: "strong" });
  const oku = async <T,>(tur: string) => {
    const { blobs } = await depo.list({ prefix: `${anket.kod}/${anket.donem}/${tur}/` });
    const l: T[] = [];
    for (let i = 0; i < blobs.length; i += 20)
      l.push(...(await Promise.all(blobs.slice(i, i + 20).map((b) => depo.get(b.key, { type: "json" })))));
    return l.filter(Boolean);
  };

  const yanitlar = await oku<Kayit>("yanit");
  if (p.get("indir") === "excel") {
    const ad = (s: (typeof anket.sorular)[number], k: string) => s.secenekler.find((o) => o[0] === k)?.[1] ?? k;
    const baslik = ["Gün", "Dil", ...anket.sorular.flatMap((s) => (s.tur === "olcek" ? s.secenekler.map((o) => `Düzey (1-5): ${o[1]}`) : [s.metin[0]]))];
    const satirlar = yanitlar.map((y) => [
      y.gun, y.dil,
      ...anket.sorular.flatMap((s): unknown[] => {
        const v = y.secimler[s.id];
        if (s.tur === "olcek") return s.secenekler.map((o) => (v as Record<string, number>)[o[0]]);
        const yazi = y.diger?.[s.id];
        return [(v as string[]).map((k) => (k === "baska" && yazi ? `${ad(s, k)}: ${yazi}` : ad(s, k))).join(", ")];
      }),
    ]);
    return new Response("\ufeff" + [baslik, ...satirlar].map((r) => r.map(hucre).join(";")).join("\r\n"), {
      headers: { ...ORTAK, "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="pulse-${anket.kod}-${anket.donem}.csv"` },
    });
  }

  const yorumlar = await oku<{ metin: string; izin: boolean }>("yorum");
  const n = yanitlar.length;
  const govde = rapor(anket, yanitlar);
  return sayfa(`<div class="arac"><div class="in"><strong>${n} yanıt${canli ? "" : " (deneme)"}${govde ? ", çalışma taslağı" : ""}</strong><a class="dg" href="${YOL}?anket=${anket.kod}&amp;indir=excel">Excel'e indir</a>${govde ? `<button class="dg" type="button" onclick="print()">PDF olarak kaydet</button>` : ""}</div></div>
${govde ?? `<main><h1>${kacis(anket.baslik[0])}</h1><p>Rakamlar ${EN_AZ} yanıttan sonra burada görünür.${n < EN_AZ ? ` ${EN_AZ - n} yanıt daha gerekiyor.` : ""}</p></main>`}
<section class="ic in"><h2>Yorumlar (${yorumlar.length})</h2><p>Bu bölüm yalnızca burada görünür, PDF'e eklenmez.</p>${yorumlar.map((y) => `<div class="yor"><p>${kacis(y.metin)}</p><p><strong>${y.izin ? "Paylaşılmasına izin verdi" : "Paylaşım izni yok"}</strong></p></div>`).join("")}<p style="height:40px"></p></section>`);
};

export const config: Config = {
  path: ["/pulse/sonuclar", "/pulse/sonuclar/"],
  method: ["GET", "POST"],
  rateLimit: { windowSize: 60, windowLimit: 20, aggregateBy: ["ip", "domain"] },
};
