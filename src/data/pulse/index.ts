import { bordro } from "./bordro.ts";
import type { Anket } from "./tipler.ts";

// Yeni fonksiyon: bordro.ts dosyasını örnek alıp içeriğini yaz ve buraya ekle.
export const anketler: Anket[] = [bordro];

/** Taslaklar canlı sitede görünmez ve yanıt almaz, deneme bağlantılarında çalışır. */
export const gorunur = (a: Anket, canli: boolean) => !canli || a.durum !== "taslak";
