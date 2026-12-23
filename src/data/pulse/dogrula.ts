import type { Anket } from "./tipler.ts";

export const YORUM_SINIRI = 600;
export const DIGER_SINIRI = 100;

export interface Yanit {
  secimler: Record<string, string[] | Record<string, number>>;
  diger: Record<string, string>;
}

const nesne = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

/** Gelen yanıtı anket tanımıyla karşılaştırır. Tanınmayan ya da eksik bir şey varsa null döner. */
export function yanitiDogrula(anket: Anket, gelen: unknown): Yanit | null {
  if (!nesne(gelen) || !nesne(gelen.secimler)) return null;
  const diger = nesne(gelen.diger) ? gelen.diger : {};
  const sonuc: Yanit = { secimler: {}, diger: {} };

  for (const soru of anket.sorular) {
    const v = gelen.secimler[soru.id];
    const kodlar = soru.secenekler.map((s) => s[0]);

    if (soru.tur === "olcek") {
      if (!nesne(v) || Object.keys(v).length !== kodlar.length) return null;
      const puanlar: Record<string, number> = {};
      for (const k of kodlar) {
        const p = v[k];
        if (!Number.isInteger(p) || (p as number) < 1 || (p as number) > 5) return null;
        puanlar[k] = p as number;
      }
      sonuc.secimler[soru.id] = puanlar;
      continue;
    }

    if (!Array.isArray(v) || v.length < 1 || v.length > soru.enFazla) return null;
    if (new Set(v).size !== v.length || !v.every((k) => kodlar.includes(k))) return null;
    if (v.length > 1 && v.some((k: string) => k.startsWith("~"))) return null;
    sonuc.secimler[soru.id] = v as string[];

    const yazi = diger[soru.id];
    if (v.includes("baska") && typeof yazi === "string" && yazi.trim())
      sonuc.diger[soru.id] = yazi.trim().slice(0, DIGER_SINIRI);
  }
  return sonuc;
}
