import type { Anket, Soru } from "../data/pulse/tipler";
import type { metinler as Metinler } from "../data/pulse/metinler";

interface Veri {
  anket: Anket;
  metinler: typeof Metinler;
  L: 0 | 1;
  yollar: [string, string];
  canli: boolean;
  sinir: [number, number];
}

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const { anket, metinler, L: ilkDil, yollar, sinir } = JSON.parse($("veri").textContent!) as Veri;
const m = $("m");
const Q = anket.sorular;
const SON = Q.length;
// Tarayıcıda yalnızca "yanıtlandı" bilgisi kalır, seçimler kalmaz.
const ANAHTAR = `pulse-${anket.kod}-${anket.donem}`;

const yeni = (l: 0 | 1) => ({
  l,
  i: -1,
  secimler: {} as Record<string, any>,
  diger: {} as Record<string, string>,
  no: crypto.randomUUID(),
  yorumNo: crypto.randomUUID(),
  kayit: "" as "" | "suruyor" | "hata" | "tamam" | "once",
  yorum: "",
  izin: false,
  yorumKayit: "" as "" | "suruyor" | "hata" | "tamam",
});
let st = yeni(ilkDil);
let bekle = false;

const sec = (q: Soru) => (st.secimler[q.id] as string[]) ?? [];
const say = (metin: string, n: number) => metin.replace("{n}", String(n));
const ipucu = (q: Soru) => {
  const t = metinler[st.l];
  return q.enFazla > 1 ? say(t.cokSecim, q.enFazla) : t.tekSecim;
};

async function gonder(govde: object) {
  const r = await fetch("/api/pulse", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      anket: anket.kod,
      donem: anket.donem,
      dil: st.l ? "en" : "tr",
      web: $<HTMLInputElement>("web").value,
      ...govde,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(String(r.status));
}

async function kaydet() {
  const bu = st;
  bu.kayit = "suruyor";
  ciz(true);
  try {
    await gonder({ no: bu.no, secimler: bu.secimler, diger: bu.diger });
    bu.kayit = "tamam";
    try { localStorage.setItem(ANAHTAR, "1"); } catch {}
  } catch {
    bu.kayit = "hata";
  }
  if (st === bu) ciz(true);
}

async function yorumKaydet() {
  if (st.yorumKayit === "suruyor") return;
  if (!st.yorum.trim()) return $("txt").focus();
  const bu = st;
  bu.yorumKayit = "suruyor";
  ciz();
  try {
    await gonder({ tur: "yorum", no: bu.yorumNo, metin: bu.yorum, izin: bu.izin });
    bu.yorumKayit = "tamam";
  } catch {
    bu.yorumKayit = "hata";
  }
  if (st === bu) ciz();
}

/** Seçim düğmelerini yeniden çizmeden günceller, klavye odağı yerinde kalır. */
function esitle() {
  const q = Q[st.i];
  const t = metinler[st.l];
  const nx = $<HTMLButtonElement>("nx");
  if (q.tur === "olcek") {
    const v = (st.secimler[q.id] ?? {}) as Record<string, number>;
    m.querySelectorAll<HTMLElement>("[data-s]").forEach((x) =>
      x.setAttribute("aria-pressed", String(v[x.dataset.s!] === Number(x.dataset.n))));
    m.querySelectorAll<HTMLElement>("[data-p]").forEach((x) => {
      const p = v[x.dataset.p!];
      x.textContent = p ? t.basamaklar[p - 1] : "";
    });
    nx.disabled = Object.keys(v).length < q.secenekler.length;
    return;
  }
  const v = sec(q);
  m.querySelectorAll<HTMLElement>("[data-k]").forEach((x) =>
    x.setAttribute("aria-pressed", String(v.includes(x.dataset.k!))));
  $("ow").hidden = !v.includes("baska");
  nx.hidden = q.enFazla === 1 && !v.includes("baska");
  nx.disabled = !v.length;
  $("hint").textContent = ipucu(q);
}

function soruEkrani(q: Soru) {
  const L = st.l;
  const t = metinler[L];
  const ust = `<div class="top"><button type="button" id="bk">← ${t.geri}</button><span>${st.i + 1} / ${SON}</span></div><h2 class="q" tabindex="-1">${q.metin[L]}</h2>`;
  const devam = `<button type="button" class="go" id="nx">${t.devam}</button>`;
  if (q.tur === "olcek") {
    const satir = q.secenekler.map((o) => `<fieldset class="sc"><legend>${o[1 + L]}</legend><div>${t.basamaklar
      .map((b, k) => `<button type="button" data-s="${o[0]}" data-n="${k + 1}" aria-label="${k + 1}: ${b}">${k + 1}</button>`)
      .join("")}</div><p class="pk" data-p="${o[0]}"></p></fieldset>`).join("");
    return `${ust}<p class="olcek">${t.olcek}</p><ol class="lv">${t.basamaklar.map((b) => `<li>${b}</li>`).join("")}</ol>${satir}${devam}`;
  }
  return `${ust}<p class="hint" id="hint" role="status"></p><div class="opts${q.profil ? " p" : ""}">${q.secenekler
    .map((o) => `<button type="button" data-k="${o[0]}">${o[1 + L]}</button>`).join("")}</div>
    <div class="oth"><div id="ow"><label for="oth">${t.kisacaYazin}</label><input id="oth" type="text" maxlength="${sinir[0]}" autocomplete="off"></div>${devam}</div>`;
}

function sonEkran() {
  const L = st.l;
  const t = metinler[L];
  if (st.kayit === "suruyor") return `<h1 tabindex="-1">${t.kaydediliyor}</h1>`;
  if (st.kayit === "hata")
    return `<h1 tabindex="-1">${t.tesekkur}</h1><p class="hata">${t.hata}</p><button type="button" class="go" id="tekrar">${t.yenidenDene}</button>`;
  if (st.kayit === "once") return `<h1 tabindex="-1">${t.dahaOnce}</h1><p>${t.kaydedildi}</p>`;
  const kutu = st.yorumKayit === "tamam"
    ? `<div class="box"><p class="son">${t.yorumTesekkur}</p></div>`
    : `<div class="box"><h3><label for="txt">${anket.acikSoru[L]}</label></h3><p>${t.istegeBagli}</p>
       <textarea id="txt" maxlength="${sinir[1]}"></textarea>
       <label class="c"><input type="checkbox" id="ok"><span>${t.izin}</span></label>
       ${st.yorumKayit === "hata" ? `<p class="hata">${t.yorumHata}</p>` : ""}
       <button type="button" class="go" id="send"${st.yorumKayit === "suruyor" ? " disabled" : ""}>${t.gonder}</button></div>`;
  return `<h1 tabindex="-1">${t.tesekkur}</h1><p>${t.kaydedildi}</p>${kutu}`;
}

function ciz(basa = false) {
  const L = st.l;
  const t = metinler[L];
  document.documentElement.lang = L ? "en" : "tr";
  document.title = `${anket.baslik[L]} | New HR AI`;
  $("lang").textContent = t.digerDil;
  $("lang").setAttribute("aria-label", t.digerDilEtiket);
  const priv = $<HTMLAnchorElement>("priv");
  priv.textContent = t.gizlilik;
  priv.href = L ? "/en/privacy/" : "/privacy/";
  if ($("pt")) {
    $("pt").textContent = t.deneme;
    $("re").textContent = t.bastan;
    $("re").hidden = st.i < SON;
  }

  if (st.i < 0)
    m.innerHTML = `<h1 tabindex="-1">${anket.baslik[L]}</h1>${
      anket.durum === "kapali"
        ? `<p>${t.kapali}</p>`
        : `${anket.giris[L].map((x) => `<p>${x}</p>`).join("")}<button type="button" class="go" id="go">${t.basla}</button>`
    }`;
  else if (st.i < SON) {
    const q = Q[st.i];
    m.innerHTML = soruEkrani(q);
    if ($("oth")) $<HTMLInputElement>("oth").value = st.diger[q.id] ?? "";
    esitle();
  } else {
    m.innerHTML = sonEkran();
    if ($("txt")) {
      $<HTMLTextAreaElement>("txt").value = st.yorum;
      $<HTMLInputElement>("ok").checked = st.izin;
    }
  }
  if (basa) {
    scrollTo(0, 0);
    m.querySelector<HTMLElement>("h1,h2")?.focus({ preventScroll: true });
  }
}

function ileri() {
  st.i++;
  if (st.i >= SON) kaydet();
  else ciz(true);
}

function secenek(k: string) {
  const q = Q[st.i];
  let v = sec(q);
  if (q.enFazla === 1) v = [k];
  else if (v.includes(k)) v = v.filter((x) => x !== k);
  else if (k.startsWith("~")) v = [k];
  else {
    v = v.filter((x) => !x.startsWith("~"));
    if (v.length >= q.enFazla) {
      $("hint").textContent = say(metinler[st.l].sinirDoldu, q.enFazla);
      $("hint").scrollIntoView({ block: "nearest" });
      return;
    }
    v = [...v, k];
  }
  st.secimler[q.id] = v;
  if (!v.includes("baska")) {
    delete st.diger[q.id];
    $<HTMLInputElement>("oth").value = "";
  }
  esitle();
  if (k === "baska" && v.includes(k)) $("oth").focus();
  else if (q.enFazla === 1) {
    bekle = true;
    setTimeout(() => { bekle = false; ileri(); }, 220);
  }
}

m.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest("button");
  if (!b || bekle) return;
  if (b.id === "go" || b.id === "nx") ileri();
  else if (b.id === "bk") { st.i--; ciz(true); }
  else if (b.id === "tekrar") kaydet();
  else if (b.id === "send") yorumKaydet();
  else if (b.dataset.s) {
    const id = Q[st.i].id;
    st.secimler[id] = { ...st.secimler[id], [b.dataset.s]: Number(b.dataset.n) };
    esitle();
  } else if (b.dataset.k) secenek(b.dataset.k);
});
m.addEventListener("keydown", (e) => {
  if ((e.target as HTMLElement).id === "oth" && e.key === "Enter") $("nx").click();
});
m.addEventListener("input", (e) => {
  const x = e.target as HTMLInputElement;
  if (x.id === "txt") st.yorum = x.value;
  if (x.id === "oth") st.diger[Q[st.i].id] = x.value;
  if (x.id === "ok") st.izin = x.checked;
});
$("lang").addEventListener("click", () => {
  if (bekle) return;
  st.l = st.l ? 0 : 1;
  history.replaceState(null, "", yollar[st.l] + location.search);
  ciz();
});
$("re")?.addEventListener("click", () => {
  try { localStorage.removeItem(ANAHTAR); } catch {}
  st = yeni(st.l);
  ciz(true);
});

try {
  if (localStorage.getItem(ANAHTAR)) Object.assign(st, { i: SON, kayit: "once" });
} catch {}
ciz();
