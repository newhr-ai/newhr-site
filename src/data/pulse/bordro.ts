import type { Anket, Secenek } from "./tipler.ts";

// Yeterlilik ve kritik beceri soruları aynı listeyi kullanır, karşılaştırma buna dayanır.
const beceriler: Secenek[] = [
  ["fark_nedeni","Bordrodaki farkların nedenini bulma","Finding the cause of payroll differences"],
  ["mevzuat","Mevzuat değişikliğini bordroya uygulama","Applying changes in legislation to payroll"],
  ["excel","Excel’de bordro verisini düzenleme ve analiz etme","Organising and analysing payroll data in Excel"],
  ["maliyet","Personel maliyetindeki değişimi yorumlama","Interpreting changes in personnel costs"],
  ["otomasyon","Tekrarlanan bordro işlerini otomatikleştirme","Automating repetitive payroll tasks"],
  ["ai_kontrol","Yapay zekânın yanıtını güvenilir kaynaktan kontrol etme","Checking AI answers against a reliable source"],
  ["aciklama","Net ücretteki değişimi çalışana açıklama","Explaining changes in net pay to employees"],
];

export const bordro: Anket = {
  kod: "bordro",
  kodEn: "payroll",
  donem: "2026-12",
  // "taslak": canlı sitede sayfa oluşmaz. "acik": yanıt alır. "kapali": yanıt almaz.
  durum: "taslak",
  baslik: ["Bordro profesyonelleri ne öğreniyor, nereye yöneliyor?","What are payroll professionals learning, and where are they heading?"],
  giris: [
    [
      "Katıldığınız için çok teşekkür ederiz. Bu kısa anket, bordro çalışanlarının gelişim ihtiyaçlarını ve kariyer hedeflerini anlamayı amaçlıyor.",
      "2 profil sorusu ve 5 kısa soru var, yaklaşık 3 dakika sürer. Adınızı sormuyoruz, sonuçları yalnızca toplu olarak paylaşacağız.",
    ],
    [
      "Thank you very much for taking part. This short survey aims to understand the development needs and career goals of people working in payroll.",
      "There are 2 profile questions and 5 short questions, about 3 minutes in total. We don’t ask for your name and will only share combined results.",
    ],
  ],
  acikSoru: ["Bordroda hangi işte insanın karar vermesi sizce hâlâ önemli? Neden?","In which part of payroll do you think human judgement still matters? Why?"],
  sorular: [
    {
      id: "deneyim",
      tur: "secim",
      enFazla: 1,
      profil: true,
      metin: ["Kaç yıldır bordro alanında çalışıyorsunuz?","How many years have you worked in payroll?"],
      secenekler: [
        ["0_3","0-3 yıl","0-3 years"],
        ["4_9","4-9 yıl","4-9 years"],
        ["10_ustu","10 yıl ve üzeri","10 years or more"],
      ],
    },
    {
      id: "sirket",
      tur: "secim",
      enFazla: 1,
      profil: true,
      metin: ["Şirketinizde kaç kişi çalışıyor?","How many people work at your company?"],
      secenekler: [
        ["250_alti","250’den az","Fewer than 250"],
        ["250_999","250-999","250-999"],
        ["1000_ustu","1.000 ve üzeri","1,000 or more"],
      ],
    },
    {
      id: "ai_kullanim",
      tur: "secim",
      enFazla: 3,
      metin: ["Bordroda yapay zekâyı en çok hangi işlerde kullanıyorsunuz?","Which payroll tasks do you use AI for most?"],
      secenekler: [
        ["puantaj","Puantaj verisini düzenleme","Organising time and attendance data"],
        ["hata","Bordrodaki hataları bulma","Finding payroll errors"],
        ["mevzuat","Mevzuat değişikliklerini araştırma","Researching changes in legislation"],
        ["excel","Excel formülü yazma","Writing Excel formulas"],
        ["rapor","Bordro raporu hazırlama","Preparing payroll reports"],
        ["calisan","Çalışanların bordro sorularını yanıtlama","Answering employees’ payroll questions"],
        ["baska","Başka bir iş","Something else"],
        ["~yok","Bordroda yapay zekâ kullanmıyorum","I don’t use AI in payroll"],
      ],
    },
    {
      id: "yeterlilik",
      tur: "olcek",
      enFazla: 1,
      metin: ["Bu işleri bugün ne kadar bağımsız yapabiliyorsunuz?","How independently can you do these tasks today?"],
      secenekler: beceriler,
    },
    {
      id: "kritik",
      tur: "secim",
      enFazla: 2,
      metin: ["Önümüzdeki 12 ayda işiniz için en kritik beceriler hangileri olacak?","Which skills will be most critical for your work in the next 12 months?"],
      secenekler: beceriler,
    },
    {
      id: "hedef",
      tur: "secim",
      enFazla: 1,
      metin: ["Kariyerinizde bundan sonraki öncelikli hedefiniz hangisi?","What is your main next career goal?"],
      secenekler: [
        ["uzman","Bordroda uzmanlaşmak","Specialise in payroll"],
        ["yonetici","Bordroda yöneticilik yapmak","Manage in payroll"],
        ["ucret","Ücret ve yan haklara geçmek","Move to compensation and benefits"],
        ["analitik","İK analitiğine geçmek","Move to people analytics"],
        ["sistem","İK sistemlerine geçmek","Move to HR systems"],
        ["baska","Bordro dışında başka bir alana geçmek","Move to another field outside payroll"],
        ["~kararsiz","Henüz karar vermedim","I haven’t decided yet"],
      ],
    },
    {
      id: "engel",
      tur: "secim",
      enFazla: 1,
      metin: ["Gelişiminizin önündeki en büyük engel ne?","What is the biggest obstacle to your development?"],
      secenekler: [
        ["zaman","Zaman bulamama","Not finding the time"],
        ["butce","Bütçe yetersizliği","Not enough budget"],
        ["yonetici","Yönetici desteğinin olmaması","Lack of support from my manager"],
        ["egitim","Uygun eğitim bulamama","Not finding suitable training"],
        ["baslangic","Nereden başlayacağımı bilmeme","Not knowing where to start"],
        ["~yok","Önemli bir engel yok","No major obstacle"],
      ],
    },
  ],
};
