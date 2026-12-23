import type { Anket } from "./tipler.ts";

// Toplanan yanıtlardan Türkçe raporu üretir.
// Açık: beceriyi kritik seçip bugün kendine 1-3 verenler, tüm katılımcılara oranla.
// 10 kişiden küçük grup gösterilmez, 10 yanıttan önce rapor çıkmaz.

export type Secimler = Record<string, string[] | Record<string, number>>;
export interface Kayit { gun: string; dil: string; secimler: Secimler; diger?: Record<string, string> }

export const EN_AZ = 10;

/** Kariyer seçenekleri fonksiyona göre değişir. Yeni ankette buraya eklenir. */
const HEDEF: Record<string, { kal: string[]; alan: Record<string, string>; not: string }> = {
  bordro: {
    kal: ["uzman", "yonetici"],
    alan: { ucret: "ücret ve yan haklar", analitik: "İK analitiği", sistem: "İK sistemleri", baska: "bordro dışındaki diğer alanlar" },
    not: "Bordro",
  },
};

const COZUM: Record<string, [baslik: string, adim: string]> = {
  zaman: ["Yoğun dönemler dışındaki haftalarda korunmuş öğrenme saati ayırın", "Ekibin takvimine iki saatlik bir öğrenme zamanı koyun"],
  butce: ["Şirket içi eğitmenlerden ve ücretsiz kaynaklardan yararlanın", "Ekipte bu işi iyi yapan bir kişiye bir saatlik anlatım yaptırın"],
  yonetici: ["Yıllık hedeflere bir gelişim hedefi ekleyin", "Her çalışanla bir gelişim hedefi belirleyin"],
  egitim: ["Gerçek vakalarla çalışılan bir eğitim seçin", "Ekibin en çok zorlandığı üç vakayı toplayın"],
  baslangic: ["Beceri özdeğerlendirmesi ve role göre öğrenme yolu hazırlayın", "Yedi beceri için kısa bir özdeğerlendirme yapın"],
};

export const kacis = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const kucuk = (s: string) => s[0].toLocaleLowerCase("tr") + s.slice(1);
export const tarih = (g: string) =>
  new Date(`${g}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Raporun gövdesi. Yanıt sayısı EN_AZ altındaysa null döner. */
export function rapor(anket: Anket, kayitlar: Kayit[]): string | null {
  const N = kayitlar.length;
  const h = HEDEF[anket.kod];
  if (N < EN_AZ || !h) return null;
  const Y = kayitlar.map((k) => k.secimler);
  const soru = (id: string) => anket.sorular.find((s) => s.id === id)!;
  const secenekler = (id: string) => soru(id).secenekler.map(([kod, ad]) => ({
    kod, ad, n: Y.filter((y) => (y[id] as string[]).includes(kod)).length,
  }));
  const sirali = (id: string) => secenekler(id).sort((a, b) => b.n - a.n);
  const yz = (n: number) => `%${Math.round((n * 100) / N)}`;
  const topla = (id: string, kodlar: string[]) => Y.filter((y) => kodlar.includes((y[id] as string[])[0])).length;

  const puan = (y: Secimler, k: string) => (y.yeterlilik as Record<string, number>)[k];
  const beceriler = secenekler("kritik").map((b) => ({
    ...b,
    acik: Y.filter((y) => (y.kritik as string[]).includes(b.kod) && puan(y, b.kod) < 4).length,
    yapan: Y.filter((y) => puan(y, b.kod) > 3).length,
  })).sort((a, b) => b.acik - a.acik || b.n - a.n);
  const B = beceriler[0];
  const beceri = kacis(kucuk(B.ad));
  const enb = Math.max(...beceriler.map((b) => b.n), 1);

  const ai = sirali("ai_kullanim").filter((o) => !o.kod.startsWith("~"))[0];
  const aiYok = secenekler("ai_kullanim").find((o) => o.kod === "~yok")!;
  const kal = topla("hedef", h.kal);
  const git = topla("hedef", Object.keys(h.alan));
  const alan = h.alan[sirali("hedef").find((o) => h.alan[o.kod])!.kod];
  const engel = sirali("engel").filter((o) => !o.kod.startsWith("~"))[0];
  const engelAd = kacis(kucuk(engel.ad));
  const [cozum, adim] = COZUM[engel.kod];

  const cubuk = (id: string) => {
    const l = sirali(id);
    return `<ul class="bars">${l.map((o) => `<li><span>${kacis(o.ad)}</span><i><b style="width:${((o.n * 100) / l[0].n).toFixed(1)}%"></b></i><strong>${yz(o.n)}</strong></li>`).join("")}</ul>`;
  };
  const profil = (id: string) => {
    const l = secenekler(id);
    const gizli = new Set(l.filter((o) => o.n < EN_AZ));
    // Tek gizli grup toplamdan hesaplanabilir, bu yüzden bir sonraki en küçük grup da gizlenir.
    if (gizli.size === 1) gizli.add(l.filter((o) => !gizli.has(o)).sort((a, b) => a.n - b.n)[0]);
    return `<div><h3>${kacis(soru(id).metin[0])}</h3><dl>${l.map((o) => `<dt>${kacis(o.ad)}</dt><dd>${gizli.has(o) ? "Gösterilmiyor" : `${o.n} kişi, ${yz(o.n)}`}</dd>`).join("")}</dl></div>`;
  };
  const gunler = kayitlar.map((k) => k.gun).sort();
  const aralik = gunler[0] === gunler[N - 1] ? tarih(gunler[0]) : `${tarih(gunler[0])} ile ${tarih(gunler[N - 1])} arasında toplandı`;

  return `<header><div class="in"><div class="wm">newhr<b>.</b>ai</div><h1>${kacis(anket.baslik[0])}</h1><p>${N} kişinin yanıtları. ${aralik}.</p></div></header><main>
<h2>Bir bakışta</h2><div class="uc"><div><strong>${yz(B.acik)}</strong><p>En büyük beceri açığı: ${beceri}. Bu beceriyi kritik görüp henüz kendi başına yapamayanların oranı.</p></div>
<div><strong>${yz(git)}</strong><p>${h.not} dışında bir alana geçmeyi hedefleyenler. İlk tercih ${alan}.</p></div><div><strong>${yz(engel.n)}</strong><p>Gelişimin önündeki en büyük engel: ${engelAd}.</p></div></div>
<h2>Kimler katıldı?</h2><div class="iki">${anket.sorular.filter((s) => s.profil).map((s) => profil(s.id)).join("")}</div>
<h2>Yapay zekâ en çok nerede kullanılıyor? ${kacis(ai.ad)}</h2><p>Yapay zekâ kullanmadığını söyleyenlerin oranı ${yz(aiYok.n)}. Katılımcılar en fazla üç iş seçti.</p>${cubuk("ai_kullanim")}
<h2>En büyük beceri açığı: ${beceri}</h2><p>Bir becerinin açığı, onu önümüzdeki 12 ay için kritik görüp bugün desteğe ihtiyaç duyan katılımcıların oranıdır.</p>
<div class="anh"><span><i><b></b></i>Kritik görüyor, desteğe ihtiyaç duyuyor</span><span><i><u style="border-left:1.5px solid"></u></i>Kritik görüyor, kendi başına yapıyor</span></div>
<table><thead><tr><th scope="col">Beceri</th><th scope="col">Kritik görenler</th><th scope="col">Beceri açığı</th><th scope="col">Kendi başına yapanlar</th></tr></thead><tbody>${beceriler.map((b) => `<tr><th scope="row">${kacis(b.ad)}<i><b style="width:${((b.acik * 100) / enb).toFixed(1)}%"></b><u style="width:${(((b.n - b.acik) * 100) / enb).toFixed(1)}%"${b.n === b.acik ? " hidden" : ""}></u></i></th><td>${yz(b.n)}</td><td><strong>${yz(b.acik)}</strong></td><td>${yz(b.yapan)}</td></tr>`).join("")}</tbody></table>
<h2>Kariyerde sıradaki hedef</h2><p>Aynı alanda kalmak isteyenler ${yz(kal)}, başka bir alana geçmek isteyenler ${yz(git)}, kararsızlar ${yz(N - kal - git)}.</p>${cubuk("hedef")}
<h2>Gelişimin önündeki en büyük engel: ${engelAd}</h2>${cubuk("engel")}
<h2>İK liderleri için üç öneri</h2>
<div class="on"><h3>Aynı rolde güçlendirin: ${beceri}</h3><p><strong>İlk adım:</strong> Ekibin her ay tekrarladığı bir işi seçin ve bu beceriyi o iş üzerinde çalışın.<br><strong>Ölçü:</strong> Bu işi kendi başına yapanların oranı (bu ankette ${yz(B.yapan)}).</p></div>
<div class="on"><h3>Yeni role geçiş yolu açın: ${alan}</h3><p><strong>İlk adım:</strong> İlgilenen bir kişiye o ekiple küçük bir proje görevi verin.<br><strong>Ölçü:</strong> Geçiş yoluna başlayan kişi sayısı.</p></div>
<div class="on"><h3>${cozum}</h3><p><strong>İlk adım:</strong> ${adim}.<br><strong>Ölçü:</strong> Aynı engeli seçenlerin oranı (bu ankette ${yz(engel.n)}).</p></div></main>
<section class="sen"><div class="in"><h2>Bu ay deneyebileceğiniz üç adım</h2><ol><li>Tablodaki yedi beceride kendinize 1 ile 5 arasında puan verin.</li><li>Hem kritik hem düşük puanlı bir beceri seçin, gerçek bir işte deneyin.</li><li>İhtiyacınız olan desteği yöneticinizle konuşun.</li></ol></div></section>
<footer class="in"><h2>Yöntem ve sınırlar</h2><p>Sonuçlar ${N} gönüllü katılımcının kendi beyanına dayanır, tüm sektörü temsil etmez.${N < 30 ? " Katılımcı sayısı 30'un altında olduğu için sonuçlar yalnızca eğilim olarak okunmalıdır." : ""} 10 kişiden küçük gruplar gösterilmez. Birden fazla seçim yapılan sorularda oranların toplamı %100'ü aşabilir. Yuvarlama nedeniyle toplamlarda küçük farklar olabilir.</p><p>Anketi yanıtlayan herkese teşekkür ederiz.</p></footer>`;
}

export const STIL = `*{box-sizing:border-box;min-width:0}:root{color-scheme:light}body{margin:0;background:#fff;color:#0A0A0A;font:17px/1.55 Inter,-apple-system,"Segoe UI",Arial,sans-serif}
main,.in{max-width:860px;margin:0 auto;padding:0 20px}.orn{background:#5DE3D3;padding:12px 0;font-weight:600;font-size:16px}
header{background:#0A0A0A;color:#fff;padding:28px 0 48px}.wm{font-weight:800;font-size:24px;letter-spacing:-.02em}.wm b{color:#5DE3D3}
h1{font-size:clamp(34px,7vw,58px);line-height:1.05;letter-spacing:-.03em;margin:44px 0 20px;text-wrap:balance}header p{margin:0;font-size:18px}
h2{font-size:clamp(26px,5vw,36px);line-height:1.15;letter-spacing:-.02em;margin:64px 0 18px;text-wrap:balance}h3{font-size:19px;line-height:1.3;margin:0 0 10px}p{margin:0 0 16px;max-width:66ch}
.uc{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}.uc>div>strong{display:block;font-size:52px;line-height:1.1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.uc p{margin:6px 0 0}
.iki{display:grid;grid-template-columns:1fr 1fr;gap:36px}dl{display:grid;grid-template-columns:1fr auto;margin:0;gap:8px 16px}dd{margin:0;font-weight:600}
.bars{list-style:none;margin:20px 0 0;padding:0;display:grid;gap:10px}.bars li{display:grid;grid-template-columns:290px 1fr 48px;gap:14px;align-items:center;line-height:1.3}
i{display:flex;font-style:normal;height:18px}i b{background:#5DE3D3;height:100%;border-radius:0 4px 4px 0}i u{height:100%;border:1.5px solid #0A0A0A;border-left:0;border-radius:0 4px 4px 0}.bars strong,td{text-align:right;font-variant-numeric:tabular-nums}
table{width:100%;border-collapse:collapse;margin-top:16px}th,td{padding:12px 0 12px 14px;vertical-align:bottom;border-bottom:1px solid #0A0A0A}th:first-child{text-align:left;padding-left:0;font-weight:500;line-height:1.3}thead th{font-size:14px;font-weight:600;line-height:1.3;text-align:right;width:104px}thead th:first-child{width:auto}th i{height:12px;margin-top:8px}
.anh{font-size:15px;display:flex;flex-wrap:wrap;gap:6px 22px}.anh span{display:flex;gap:8px;align-items:center}.anh i{width:26px;height:12px}.anh b,.anh u{width:100%}
.on{border-bottom:1px solid #0A0A0A;padding:20px 0;display:grid;grid-template-columns:1fr 1fr;gap:8px 32px}.on p{margin:0}.on h3{margin:0}.sen{background:#0A0A0A;color:#fff;margin-top:64px;padding:8px 0 44px}.sen h2{margin-top:36px}li{margin-bottom:6px}footer{padding:0 0 56px}
@media(max-width:640px){.uc,.iki,.on{grid-template-columns:1fr}.bars li{grid-template-columns:1fr 48px}.bars li span{grid-column:1/-1;margin-bottom:-6px}thead th{width:66px;font-size:12px}th,td{padding-left:8px}}
@media print{.on,.uc,.bars,tr{break-inside:avoid}*{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
[hidden]{display:none!important}
.arac{background:#5DE3D3;padding:14px 0}.arac .in{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.arac strong{font-size:20px;margin-right:auto}
.dg{font:inherit;font-weight:600;background:#0A0A0A;color:#fff;border:0;border-radius:10px;min-height:44px;padding:0 18px;display:inline-flex;align-items:center;text-decoration:none;cursor:pointer}
:focus-visible{outline:3px solid #0A0A0A;outline-offset:3px}.giris{max-width:420px;padding-top:12vh}.giris label{display:block;font-weight:600;margin-bottom:8px}.giris input{font:inherit;width:100%;min-height:52px;border:1.5px solid #0A0A0A;border-radius:10px;padding:0 14px;margin-bottom:14px}
.yor{border-bottom:1px solid #0A0A0A;padding:14px 0;overflow-wrap:anywhere}.yor p{margin:0}
@media print{.arac,.ic{display:none}h2,h2+p,.anh{break-after:avoid}}`;
