// Every user-facing string on the marketing site, both languages.
// Rule: a copy change edits tr and en in the same commit.
// Section order on the home page (28 Sept 2026 redesign): nav, hero (with
// service cards), refs (logo strip), services, quotes, about, contact (form),
// footer. `downloads` feeds the Kaynaklar / Resources page; `research` holds the
// labels of the source list on that page; the sources live in src/data/research.ts.
// Decisions and rationale: Website Project/Website_Approved_Changes.md

export type Lang = "tr" | "en";

// Personal contact address shown in the footer and used by mailto links (21 Dec 2026).
// The privacy pages keep hello@newhr.ai as the data contact.
export const contactEmail = "tolga@newhr.ai";

export const mailto = (lang: Lang, subject?: string) => {
  const s = subject ?? (lang === "tr" ? "HR AI: ekibimiz için" : "HR AI: for our team");
  return `mailto:${contactEmail}?subject=${encodeURIComponent(s)}`;
};

// Discovery call CTA (hero + nav). Decision 5 Oct 2026: no scheduler, mailto with a
// pre-filled subject and body so the first reply already carries the basics.
// WhatsApp line set up on 24 Nov 2026. Used by the hero button and the floating button.
export const whatsappUrl = "https://wa.me/33659834422";
// Hidden at launch (30 Nov 2026): set to true once messages to this line reach an inbox.
export const showWhatsapp = true;

export const discoveryMailto = (lang: Lang) => {
  const subject = lang === "tr" ? "Keşif görüşmesi talebi" : "Discovery call request";
  const body =
    lang === "tr"
      ? "Merhaba Tolga Bey,\n\nŞirket: \nİK ekibi büyüklüğü: \nŞu an bizi en çok zorlayan konu: \n\nUygun olduğum günler: "
      : "Hi Tolga,\n\nCompany: \nHR team size: \nWhat is hardest for us right now: \n\nDays that work for me: ";
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export const assessmentPath = (lang: Lang) =>
  `https://assessment.newhr.ai/${lang}/assessment`;

export const newsletterUrl = (lang: Lang) =>
  lang === "en"
    ? "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7464963171129262080"
    : "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7463181925256445953";

export const linkedin = "https://www.linkedin.com/in/tolgatemtek/";
export const linkedinPosts = "https://www.linkedin.com/in/tolgatemtek/recent-activity/all/";

// Reference strip: order is deliberate (Tolga, 28 Sept 2026). Names render as
// text until each logo file lands in public/logos/refs/<slug>.svg (or .png).
export const references = [
  { name: "Turkcell", slug: "turkcell" },
  { name: "ColendiBank", slug: "colendibank" },
  { name: "Rabobank", slug: "rabobank" },
  { name: "Polaris Broker", slug: "polaris-broker" },
  { name: "Lalive", slug: "lalive" },
  { name: "Hiwell", slug: "hiwell" },
  { name: "Finekra", slug: "finekra" },
  { name: "Inbound Marketing Agency", slug: "inbound-marketing-agency" },
];

export const strings = {
  tr: {
    site: {
      title: "New HR AI",
    },
    nav: {
      services: "Hizmetler",
      servicesMenu: [
        { label: "İK Liderleriyle 1-1 AI Çalışması", href: "#hizmet-01" },
        { label: "Ekip programları ve eğitimler", href: "#egitim" },
        { label: "Proje danışmanlığı", href: "#hizmet-03" },
      ],
      about: "Hakkımızda",
      resources: "Kaynaklar",
      cta: "Keşif görüşmesi talep edin",
      menu: "Menü",
      close: "Kapat",
    },
    hero: {
      kicker: "Gürültüden sinyale.",
      wa: "WhatsApp'tan yazın",
      waLabel: "WhatsApp ile yazın",
      titleLine1: "Yapay zekâyı İK'nın gündeminden",
      titleLine2: "işine taşıyoruz.",
      lead: "İK ekiplerinin yapay zekâ dönüşümünü kendi süreçleri üzerinde yapılandırıyor, hızlandırıyor ve iş sonucuna bağlıyoruz.",
      cta: "Keşif görüşmesi talep edin →",
      ctaNote: "30 dakika. Önce durumunuzu anlıyoruz, sonra uygun adımı öneriyoruz.",
      cardsLabel: "Hizmetler",
      cards: [
        { num: "01", title: "Kurumsal eğitim ve workshop", img: "/images/illustrations/card-1-egitim-workshop.jpg" },
        { num: "02", title: "HR AI proje danışmanlığı", img: "/images/illustrations/card-2-proje-danismanligi.jpg" },
        { num: "03", title: "Konuşmalar", img: "/images/illustrations/card-3-konusmalar.jpg" },
      ],
    },
    refs: {
      eyebrow: "Referanslar",
      note: "Referanslarımız; HR as a Service, İK danışmanlığı ve eğitim çalışmalarımızı kapsamaktadır.",
      marqueeLabel: "Referans şeridi; üzerine gelince veya odaklanınca durur",
    },
    quotes: {
      heading: "Oturumlardan sonra ne diyorlar.",
      linkedin: "LinkedIn'de görüntüle →",
      items: [
        {
          sector: "Dijital banka",
          quote: "Araçları konuşmak için girdik ama asıl keşif, ekip olarak hepimizin AI'a farklı yerden baktığıydı.",
          name: "Ilgı Karakuş",
          role: "People & Culture Senior Manager, ColendiBank",
        },
        {
          sector: "Bankacılık",
          quote: "Bizi HR AI'ı konuşmaktan günlük operasyona kurmaya geçiren şey buydu.",
          name: "Okan Tunalı",
          role: "HR Head Turkey, Rabobank",
        },
        {
          sector: "Sigorta",
          quote: "İşe alım, onboarding, performans ve günlük operasyonda gerçek kullanım senaryoları. Teori değil, somut örnekler.",
          name: "Barış Özkaner",
          role: "Head of People & Culture, Polaris",
        },
      ],
    },
    services: {
      eyebrow: "Hizmetler",
      heading: "Üç çalışma biçimi.",
      intro:
        "Kapsamı ve fiyatı kısa bir görüşmede birlikte belirleriz.",
      items: [
        {
          num: "01",
          title: "İK Liderleriyle 1-1 AI Çalışması",
          lead: "Claude, ChatGPT ya da Gemini: hangisini kullanıyorsanız, kendi işiniz üzerinde onda derinleşiyoruz.",
          points: [
            { t: "Nasıl ilerler", d: "Lider gerçek bir işini getirir: bir sunum, bir rapor ya da bir karar notu." },
            { t: "Seans sonunda", d: "Üzerinde birlikte çalışılmış bir taslak ve benzer işlerde kullanabileceğiniz bir yöntem." },
            { t: "Araç ve veri", d: "Kurumun onayladığı araç kullanılır. Hangi verinin kullanılacağı baştan belirlenir." },
          ],
        },
        {
          num: "02",
          title: "Ekip programları ve eğitimler",
          lead: "Uygulamalı, kuruma göre uyarlanan eğitimler. Yüz yüze ya da çevrim içi.",
          points: [
            { t: "İK için Yapay Zekâ Atölyesi", d: "İK ekibi için. Kurumun onaylı aracıyla kendi işlerinde istem yazma, çıktı kontrolü ve yapay zekâ asistanı hazırlama." },
            { t: "İK'nın Yapay Zekâ Dönüşümündeki Rolü", d: "İK yönetim ekibi için. Kullanım alanları, ilk pilot ve 90 günlük adımlar." },
            { t: "Paydaş Yönetimi ve Etki", d: "İK iş ortakları ve proje yürüten İK ekipleri için. Kendi işiniz için paydaş haritası ve zor görüşmenin provası." },
            { t: "AB Yapay Zekâ Yasası: İK İçin Ne Anlama Geliyor?", d: "İşe alımda ve çalışan kararlarında yapay zekâ kullanan kurumlar için. Yükümlülükler ve ilk kullanım envanteri. Hukuki danışmanlık değildir." },
            { t: "Diğer programlar", d: "Veriyle Konuşan İK, HR Metrics ve People Analytics. Tek bir İK fonksiyonu için ihtiyaca göre tasarım." },
          ],
        },
        {
          num: "03",
          title: "Proje danışmanlığı",
          lead: "Yapay zekânın hangi İK işlerinde kullanılacağını belirliyor, seçilen uygulamaları ekiple birlikte deniyoruz.",
          points: [
            { t: "Keşif ve tanı", d: "Hangi araçlar açık, ekip ne kadar kullanıyor, en çok zaman hangi işlere gidiyor?" },
            { t: "Pilot", d: "Seçilen bir iki kullanım alanı ekiple birlikte uygulamaya alınır." },
            { t: "Uygulama ve ekibe devir", d: "Yaygınlaştırma planı, sorumlular ve çalışma düzeni belirlenir." },
          ],
        },
      ],
      cardCta: "İletişime geçin →",
      caption:
        "Fiyat ve süre, ekip büyüklüğü ve kapsama göre kısa bir görüşme sonrasında paylaşılır.",
    },
    about: {
      eyebrow: "Hakkımızda",
      heading: "Yeni araçları önce bir İK işinde deniyorum: mülakat hazırlığı, yönetici raporu, politika metni.",
      body: [
        "İK’nın günlük temposunda yeni yapay zekâ araçlarını takip etmek, denemek ve hangisinin işinize yarayacağını anlamak için zaman bulmak kolay değil. Ben odağımı buna ayırıyorum. Araçları İK senaryolarında deniyor, öğrendiklerimi süzerek paylaşıyor ve işe yarayanları ekibinizin ihtiyaçlarına birlikte uyarlıyoruz.",
        "15 yılı aşkın İK kariyerimde TEB’de yetenek yönetimi, eğitim, İK projeleri ve İK iş ortaklığı alanlarında çalıştım. Bank of China Turkey ve ColendiBank’ta İK fonksiyonlarını sıfırdan kurdum ve yönettim. Bugün bu deneyimle İK ekiplerinin yapay zekâyı kendi işlerinde kullanmasına destek oluyorum.",
      ],
      name: "Tolga Temtek",
      photoAlt: "Tolga Temtek bir eğitimde, ekranın önünde konuşurken",
      linkedinAria: "Tolga Temtek, LinkedIn profili",
      stat1: "15+ yıl",
      stat1Label: "İK deneyimi",
      stat2: "2 banka",
      stat2Label: "Sıfırdan kurulan ve yönetilen İK fonksiyonu",
      postsLink: "LinkedIn yazılarım ↗",
      newsletterLink: "Bültenim: İK'da yapay zekâ ↗",
    },
    contact: {
      eyebrow: "İletişim",
      heading: "İhtiyacınızı konuşalım.",
      lead: "Eğitim, danışmanlık veya konuşma talebinizi kısaca paylaşın.",
      name: "Ad soyad",
      email: "E-posta",
      org: "Kurum",
      message: "Mesajınız",
      messagePlaceholder: "Bir eğitim, HR AI projesi veya konuşma daveti hakkında yazabilirsiniz.",
      required: "zorunlu",
      submit: "Mesajı gönder",
      sending: "Gönderiliyor…",
      privacyPre: "Bilgileriniz yalnızca size dönüş yapmak için kullanılır. ",
      privacyLink: "Gizlilik",
      altPre: "Doğrudan e-posta da gönderebilirsiniz: ",
      success: "Mesajınız ulaştı. Teşekkürler.",
      invalid: "Lütfen zorunlu alanları doldurun ve e-posta adresinizi kontrol edin.",
      errorPre: "Mesajınız gönderilemedi. Lütfen tekrar deneyin veya ",
      errorPost: " adresine yazın.",
    },
    footer: {
      sloganAlt: "newhr.ai · İK liderlerinin yapay zekâ yetkinliğini geliştiriyoruz.",
      services: "Hizmetler",
      about: "Hakkımızda",
      resources: "Kaynaklar",
      privacy: "Gizlilik",
      copyright: "© 2026 New HR AI",
      ctaQ: "Ekibiniz için bir eğitim ya da proje mi düşünüyorsunuz?",
      ctaA: "Bana doğrudan yazın.",
    },
    consent: {
      text: "Sitenin nasıl kullanıldığını anlamak için çerez kullanıyoruz.",
      privacy: "Gizlilik",
      accept: "Kabul et",
      decline: "Reddet",
    },
    downloads: {
      eyebrow: "KAYNAKLAR",
      title: "İK ve yapay zekâ kaynakları",
      sub: "LinkedIn’deki yazılarımda yararlandığım araştırmaları, hazırladığım veri setlerini ve deneyebileceğiniz İK prototiplerini burada bulabilirsiniz.",
      // Featured: links out to the assessment (no email gate).
      assessmentEyebrow: "DEĞERLENDİRME",
      assessmentTitle: "İK Yapay Zekâ Hazırlık Değerlendirmesi",
      assessmentDesc:
        "Kendinizin ve şirketinizin yapay zekâya ne kadar hazır olduğunu 5 dakikada görün. Sonuçla birlikte size özel bir yol haritası alın.",
      assessmentCta: "Değerlendirmeye Başla →",
      // Downloadable, email-gated resources.
      resourcesHeading: "İndirilebilir kaynaklar",
      // Employee referral prototype (15 Dec 2026): static demo page in
      // public/downloads/referans-demo/ plus two PDFs. Shown first in the
      // "veri" group.
      demo: {
        meta: "Prototip | Aralık 2026 | Ücretsiz",
        title: "Çalışan Referans Portalı",
        desc: "Bir çalışan açık bir pozisyon için tanıdığı birini önerdiğinde süreç nasıl ilerliyor? Çalışan, aday ve İK ekranları arasında geçiş yaparak süreci baştan sona deneyebilirsiniz. Prototipi kod yazmadan, yapay zekâ desteğiyle hazırladım.",
        href: "/downloads/calisan-referans-portali/",
        cta: "Prototipi dene →",
        files: [
          { label: "Prototip hazırlama rehberi (PDF)", file: "/downloads/newhrai-referans-prototip-rehberi-tr.pdf" },
          { label: "Örnek BT proje dokümanı (PDF)", file: "/downloads/newhrai-referans-bt-dokumani-tr.pdf" },
        ],
      },
      // Slim dataset strip at the bottom of the page; the form opens on click.
      ownData: "Kendi verim",
      stripCta: "İndir →",
      directCta: "Excel'i indir →",
      formHeading: "E-posta adresiniz",
      nameLabel: "İsim (isteğe bağlı)",
      namePlaceholder: "Adınız",
      emailLabel: "İş e-postanız",
      emailPlaceholder: "siz@sirket.com",
      submit: "Dosyayı İndir →",
      invalidEmail: "Lütfen geçerli bir e-posta adresi girin.",
      successHeading: "İşte dosyanız.",
      successNote:
        "İndirme otomatik başlamalı. Başlamazsa aşağıdaki düğmeyi kullanın.",
      downloadCta: "Dosyayı indir →",
      privacyNotePre: "E-postanızı ",
      privacyNoteLink: "gizlilik politikamız",
      privacyNotePost: " doğrultusunda kullanırız. Dilediğiniz zaman çıkabilirsiniz.",
      // The resource list. To add a file later: drop it in public/downloads/,
      // add an entry here (and the EN one), redeploy. `file`/`fileName` are the
      // single source of truth per resource.
      // `featured`: shown first as a large card with the form already open (10 Dec 2026).
      resources: [
        {
          featured: true,
          big: "6.224",
          bigNote: "LinkedIn iş ilanı · 14 ülke · son 30 gün",
          title: "Şirketler İK ekiplerinden yapay zekâyla neler yapmalarını bekliyor?",
          desc: "383 ilanı tek tek okuduk. 197 İK ilanında şirketin yapay zekâ beklentisini Türkçe özetledik, her biri ilan linkiyle. Tüm ilanların listesi de dosyada.",
          meta: "Aralık 2026 · Excel · ücretsiz",
          file: "/downloads/newhrai-6224-linkedin-ik-ilanlari-tr.xlsx",
          fileName: "newhrai-6224-linkedin-ik-ilanlari-tr.xlsx",
        },
        {
          title: "Mayıs 2026 · 1426 HR İlanı Datası",
          desc: "Mayıs 2026'da toplanan 1.426 İK ilanının yapılandırılmış verisi.",
          meta: "Excel · ücretsiz",
          file: "/downloads/hr-ilan-datasi-mayis-2026.xlsx",
          fileName: "hr-ilan-datasi-mayis-2026.xlsx",
        },
      ],
    },
    research: {
      // Filter bar above the list.
      filterLabel: "Konuya göre filtrele",
      all: "Tümü",
      cta: "Kaynağa git →",
      post: "Bu kaynağı kullandığım yazı →",
      // Screen reader only, appended to the title / post links.
      newTab: "(yeni sekmede açılır)",
      newTabLinkedIn: "(LinkedIn, yeni sekmede açılır)",
      // Filter groups. Keys match `category` on each item; the HR question the
      // source answers. Group order lives in Research.astro.
      categories: {
        prototip: "Prototipler ve Rehberler",
        veri: "Kendi verilerim",
        risk: "İşe alım ve çalışan kararlarında risk",
        mevzuat: "Mevzuat ve yönetişim",
        getiri: "AI'dan getiri ve iş etkisi",
        adaptasyon: "Ekip adaptasyonu ve yetkinlik",
        ornek: "İK'da kullanım örnekleri",
        kurs: "Ücretsiz kurslar",
      },
      // Document type, shown in the small line above each title. Keys match `type`.
      types: {
        rapor: "Rapor",
        arastirma: "Araştırma",
        dava: "Dava",
        mevzuat: "Mevzuat",
        egitim: "Eğitim",
        haber: "Haber",
        makale: "Makale",
        basin: "Basın bülteni",
        cerceve: "Çerçeve",
        politika: "Politika",
        kurs: "Kurs",
      },
    },
  },

  en: {
    site: {
      title: "New HR AI",
    },
    nav: {
      services: "Services",
      servicesMenu: [
        { label: "1-1 AI Sessions with HR Leaders", href: "#hizmet-01" },
        { label: "Team programs and training", href: "#egitim" },
        { label: "Project advisory", href: "#hizmet-03" },
      ],
      about: "About",
      resources: "Resources",
      cta: "Request a discovery call",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      kicker: "From noise to signal.",
      wa: "Message us on WhatsApp",
      waLabel: "Message us on WhatsApp",
      titleLine1: "We move AI from HR's agenda",
      titleLine2: "into HR's work.",
      lead: "We structure, accelerate and connect HR teams' AI transformation to business results, working on their own processes.",
      cta: "Request a discovery call →",
      ctaNote: "30 minutes. We understand your situation first, then recommend the right next step.",
      cardsLabel: "Services",
      cards: [
        { num: "01", title: "Corporate training and workshops", img: "/images/illustrations/card-1-egitim-workshop.jpg" },
        { num: "02", title: "HR AI project advisory", img: "/images/illustrations/card-2-proje-danismanligi.jpg" },
        { num: "03", title: "Talks", img: "/images/illustrations/card-3-konusmalar.jpg" },
      ],
    },
    refs: {
      eyebrow: "References",
      note: "Our references cover HR as a Service, HR consulting and training work.",
      marqueeLabel: "Reference strip; pauses on hover or focus",
    },
    quotes: {
      heading: "What HR leaders say after a session.",
      linkedin: "View on LinkedIn →",
      items: [
        {
          sector: "Digital banking",
          quote: "We came in to talk about tools. The real discovery was that every one of us approached AI from a different place.",
          name: "Ilgı Karakuş",
          role: "People & Culture Senior Manager, ColendiBank",
        },
        {
          sector: "Banking",
          quote: "This is what moved us from talking about HR AI to building it into daily operations.",
          name: "Okan Tunalı",
          role: "HR Head Turkey, Rabobank",
        },
        {
          sector: "Insurance",
          quote: "Real use cases across hiring, onboarding, performance and daily operations. Concrete examples, not theory.",
          name: "Barış Özkaner",
          role: "Head of People & Culture, Polaris",
        },
      ],
    },
    services: {
      eyebrow: "Services",
      heading: "Three ways to work together.",
      intro:
        "We agree scope and price together in a short call.",
      items: [
        {
          num: "01",
          title: "1-1 AI Sessions with HR Leaders",
          lead: "Claude, ChatGPT or Gemini: whichever you use, we go deep in it, on your own work.",
          points: [
            { t: "How it works", d: "The leader brings a real piece of work: a presentation, a report or a decision note." },
            { t: "After the session", d: "A draft we worked on together and a method you can reuse on similar work." },
            { t: "Tools and data", d: "We use the tool your organisation has approved. Which data may be used is agreed at the start." },
          ],
        },
        {
          num: "02",
          title: "Team programs and training",
          lead: "Hands-on training, adapted to your organisation. In person or online.",
          points: [
            { t: "AI Workshop for HR", d: "For the HR team. Prompts, output checks and an AI assistant, on their own work with the organisation's approved tool." },
            { t: "HR's Role in AI Transformation", d: "For the HR leadership team. Use cases, a first pilot and a 90-day plan." },
            { t: "Stakeholder Management and Influence", d: "For HR business partners and HR teams running projects. A stakeholder map for your own work and a rehearsed difficult conversation." },
            { t: "The EU AI Act: What It Means for HR", d: "For organisations using AI in hiring and employee decisions. Obligations and a first inventory of AI use. Not legal advice." },
            { t: "Other programs", d: "HR That Speaks with Data, HR Metrics and People Analytics. Programs designed for a single HR function." },
          ],
        },
        {
          num: "03",
          title: "Project advisory",
          lead: "We define which HR tasks AI will be used for and try the selected applications together with the team.",
          points: [
            { t: "Discovery and diagnosis", d: "Which tools are available, how much does the team use them, where does most of the time go?" },
            { t: "Pilot", d: "One or two selected use cases are put into practice together with the team." },
            { t: "Rollout and handover", d: "The rollout plan, owners and ways of working are defined." },
          ],
        },
      ],
      cardCta: "Get in touch →",
      caption:
        "Pricing and duration are shared after a short call, based on team size and scope.",
    },
    about: {
      eyebrow: "About",
      heading: "I try new tools on real HR work first: interview prep, a management report, a policy draft.",
      body: [
        "In the daily pace of HR, it is hard to find the time to follow new AI tools, try them and work out which ones will actually help. I make that my focus. I test the tools on HR scenarios, distil what I learn, and together we adapt what works to your team's needs.",
        "In more than 15 years in HR, I worked at TEB, the BNP Paribas joint venture bank in Türkiye, in talent management, training, HR projects and HR business partnering. At Bank of China Turkey and ColendiBank I built the HR function from scratch and led it. Today I use that experience to help HR teams use AI in their own work.",
      ],
      name: "Tolga Temtek",
      photoAlt: "Tolga Temtek speaking in front of a screen during a training session",
      linkedinAria: "Tolga Temtek on LinkedIn",
      stat1: "15+ years",
      stat1Label: "in HR",
      stat2: "2 banks",
      stat2Label: "HR functions built from scratch and led",
      postsLink: "My LinkedIn posts ↗",
      newsletterLink: "My newsletter: AI in HR ↗",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let's talk about what you need.",
      lead: "Tell us briefly about a training, advisory or talk request.",
      name: "Full name",
      email: "Email",
      org: "Company",
      message: "Your message",
      messagePlaceholder: "You can write about a training, an HR AI project or a speaking invitation.",
      required: "required",
      submit: "Send message",
      sending: "Sending…",
      privacyPre: "We use your details only to get back to you. ",
      privacyLink: "Privacy",
      altPre: "You can also email us directly: ",
      success: "Your message has arrived. Thank you.",
      invalid: "Please fill in the required fields and check your email address.",
      errorPre: "Your message could not be sent. Please try again or write to ",
      errorPost: ".",
    },
    footer: {
      sloganAlt: "newhr.ai",
      services: "Services",
      about: "About",
      resources: "Resources",
      privacy: "Privacy",
      copyright: "© 2026 New HR AI",
      ctaQ: "Thinking about training or a project for your team?",
      ctaA: "Write to me directly.",
    },
    consent: {
      text: "We use cookies to understand how this site is used.",
      privacy: "Privacy",
      accept: "Accept",
      decline: "Decline",
    },
    downloads: {
      eyebrow: "RESOURCES",
      title: "HR and AI resources",
      sub: "Explore the research I cite in my LinkedIn posts, download my datasets and try out the HR prototypes I’ve built.",
      // Featured: links out to the assessment (no email gate).
      assessmentEyebrow: "ASSESSMENT",
      assessmentTitle: "HR AI Readiness Assessment",
      assessmentDesc:
        "See how ready you and your company are for AI in 5 minutes, and leave with a roadmap tailored to you.",
      assessmentCta: "Take the Assessment →",
      // Downloadable, email-gated resources.
      resourcesHeading: "Downloadable resources",
      // Employee referral prototype (15 Dec 2026), see the TR entry.
      demo: {
        meta: "Prototype | December 2026 | Free",
        title: "Employee Referral Portal",
        desc: "What happens when an employee refers someone for a job? Switch between the employee, candidate and HR views to follow a referral from start to finish. I built this prototype with AI, without writing code.",
        href: "/en/downloads/employee-referral-portal/",
        cta: "Try the prototype →",
        files: [
          { label: "Guide to building an HR prototype (PDF)", file: "/downloads/newhrai-referral-prototype-guide-en.pdf" },
          { label: "Sample IT project brief (PDF)", file: "/downloads/newhrai-referral-it-document-en.pdf" },
        ],
      },
      // Slim dataset strip at the bottom of the page; the form opens on click.
      ownData: "My own data",
      stripCta: "Download →",
      directCta: "Download the Excel →",
      formHeading: "Your email address",
      nameLabel: "Name (optional)",
      namePlaceholder: "Your name",
      emailLabel: "Work email",
      emailPlaceholder: "you@company.com",
      submit: "Download list →",
      invalidEmail: "Please enter a valid email address.",
      successHeading: "Here's your download.",
      successNote:
        "Your download should start automatically. If it doesn't, use the button below.",
      downloadCta: "Download the file →",
      privacyNotePre: "We use your email per our ",
      privacyNoteLink: "privacy policy",
      privacyNotePost: ". You can unsubscribe anytime.",
      // The resource list. To add a file later: drop it in public/downloads/,
      // add an entry here (and the TR one), redeploy. `file`/`fileName` are the
      // single source of truth per resource.
      // `featured`: shown first as a large card with the form already open (10 Dec 2026).
      resources: [
        {
          featured: true,
          big: "6,224",
          bigNote: "LinkedIn job ads · 14 countries · last 30 days",
          title: "What do companies expect HR teams to do with AI?",
          desc: "We read 383 ads one by one. For 197 HR ads, each company's AI expectation is summarised in English, with a link to the ad. The full list of ads is in the file too.",
          meta: "December 2026 · Excel · free",
          file: "/downloads/newhrai-6224-linkedin-hr-job-ads-en.xlsx",
          fileName: "newhrai-6224-linkedin-hr-job-ads-en.xlsx",
        },
        {
          title: "May 2026 · 1,426 HR Job Postings Dataset",
          desc: "Structured data from 1,426 HR job postings collected in May 2026.",
          meta: "Excel · free",
          file: "/downloads/hr-ilan-datasi-mayis-2026.xlsx",
          fileName: "hr-ilan-datasi-mayis-2026.xlsx",
        },
      ],
    },
    research: {
      // Filter bar above the list.
      filterLabel: "Filter by topic",
      all: "All",
      cta: "Go to source →",
      post: "The post where I used this (in Turkish) →",
      // Screen reader only, appended to the title / post links.
      newTab: "(opens in a new tab)",
      newTabLinkedIn: "(LinkedIn, opens in a new tab)",
      // Filter groups. Keys match `category` on each item; the HR question the
      // source answers. Group order lives in Research.astro.
      categories: {
        prototip: "Prototypes and Guides",
        veri: "My own data",
        risk: "Risk in hiring and employee decisions",
        mevzuat: "Regulation and governance",
        getiri: "Return on AI and business impact",
        adaptasyon: "Team adoption and capability",
        ornek: "HR use cases",
        kurs: "Free courses",
      },
      // Document type, shown in the small line above each title. Keys match `type`.
      types: {
        rapor: "Report",
        arastirma: "Research",
        dava: "Court case",
        mevzuat: "Regulation",
        egitim: "Training",
        haber: "News",
        makale: "Article",
        basin: "Press release",
        cerceve: "Framework",
        politika: "Policy",
        kurs: "Course",
      },
    },
  },
};
