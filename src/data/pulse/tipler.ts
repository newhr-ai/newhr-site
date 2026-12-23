export type Cift = [tr: string, en: string];

/**
 * [sabit kod, Türkçe, English]. Kod yanıtla birlikte saklanır, yayından sonra değişmez.
 * "~" ile başlayan seçenek tek başına işaretlenir. "baska" kısa bir yazı alanı açar.
 */
export type Secenek = [kod: string, tr: string, en: string];

export interface Soru {
  id: string;
  /** "secim": enFazla kadar seçenek. "olcek": her satıra 1-5. */
  tur: "secim" | "olcek";
  enFazla: number;
  profil?: boolean;
  metin: Cift;
  secenekler: Secenek[];
}

export interface Anket {
  kod: string;
  kodEn: string;
  donem: string;
  durum: "taslak" | "acik" | "kapali";
  baslik: Cift;
  /** Başlangıç ekranı paragrafları: [Türkçe, English] */
  giris: [tr: string[], en: string[]];
  acikSoru: Cift;
  sorular: Soru[];
}
