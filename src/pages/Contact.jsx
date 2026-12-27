import { useState, useEffect, useRef } from "react";
import {
  MessageCircle, Clock, CheckCircle2, Send, Sparkles, Copy, Check,
  ArrowUpRight, ChevronDown, Globe2, PhoneCall, ShieldCheck,
} from "lucide-react";
import { useRegion } from "../context/RegionContext";

const LINES = [
  { key: "AZ", display: "+994 51 356 28 38", raw: "+994513562838", dark: false },
  { key: "TR", display: "+90 582 558 18 15", raw: "+905825581815", dark: true },
];
const waUrl = (raw) => `https://wa.me/${raw.replace("+", "")}`;

const T = {
  AZ: {
    badge: "OMAR BRAND • VIP KONSYERJ & ƏLAQƏ MƏRKƏZİ",
    h1: "Şəxsi Stilist və", accent: "Birbaşa Əlaqə", h2: "Xəttimiz.",
    desc: "Ölçü seçimi, kapsul dəst uyğunlaşdırılması, sifariş rəsmiləşdirilməsi və korporativ əməkdaşlıq üçün Bakı, İstanbul və Avropa komandamızla birbaşa əlaqə saxlayın.",
    live: "KONSYERJ XƏTTİ AKTİVDİR • ORTALAMA CAVAB: 3 DƏQ",
    floatTitle: "Fərdi Qarderob & Sifariş Dəstəyi",
    linesEyebrow: "01 / BİRBAŞA WHATSAPP XƏTLƏRİ",
    linesTitle: "Regionunuz Üzrə Operativ Əlaqə",
    lines: {
      AZ: ["AZƏRBAYCAN XƏTTİ • BAKI HUB", "Azərbaycan Sifariş & VIP Dəstək", "Bakı anbarı üzrə eyni gün çatdırılma, ölçü məsləhəti və WhatsApp sifariş təsdiqi."],
      TR: ["TÜRKİYƏ XƏTTİ • İSTANBUL HUB", "Türkiyə Sifariş & VIP Dəstək", "İstanbul deposu üzrə sürətli göndəriş, kolleksiya sorğuları və birbaşa dəstək."],
    },
    wa: "WHATSAPP-DA YAZ", copy: "KOPYALA", copied: "KOPYALANDI",
    socialEyebrow: "02 / RƏQƏMSAL İCMA & SOSİAL ŞƏBƏKƏLƏR",
    socialTitle: "OMAR BRAND-ı Sosial Şəbəkələrdə İzləyin",
    socialDesc: "Yeni kolleksiya çəkilişləri, kombin videoları, atelye kadrları və məhdud buraxılış elanları üçün rəsmi hesablarımız.",
    socials: [
      ["Gündəlik kişi kombinləri, parça detalları və yeni drop bildirişləri.", "INSTAGRAM-A KEÇ"],
      ["Qısa stil bələdçiləri, uyğunlaşdırma videoları və studiya çəkilişləri.", "TIKTOK-A KEÇ"],
      ["Səbətdəki məhsulların birbaşa rəsmiləşdirilməsi və canlı foto/video baxış.", "MESAJ GÖNDƏR"],
    ],
    direct: "AZ • TR Birbaşa Xətt",
    hubsEyebrow: "03 / REGİONAL MƏRKƏZLƏR",
    hubsTitle: "3 Strateji Bazar Məntəqəmiz",
    hubs: [
      ["Bakı, Azərbaycan", "Mərkəzi Ofis & Bakı Stok Anbarı"],
      ["İstanbul, Türkiyə", "Regional Logistika & İstehsal Hub"],
      ["Avropa Hub", "Beynəlxalq Tədarük & Kapsul Mərkəzi"],
    ],
    hours: "Hər gün: 09:00 – 22:00",
    formEyebrow: "04 / RƏSMİ MÜRACİƏT FORMU",
    formTitle: "Bizə Mesaj Göndərin",
    formSub: "Formu doldurun, mesajınız WhatsApp-da hazır açılacaq.",
    name: "Ad və Soyadınız", namePh: "Məs: Ömər Əliyev",
    phone: "Telefon / WhatsApp", phonePh: "+994 50 000 00 00",
    topic: "Müraciət Mövzusu",
    topics: ["Ölçü & Şəxsi Stilist Məsləhəti", "Sifariş və Çatdırılma Məlumatı", "Korporativ Əməkdaşlıq / Topdan"],
    msg: "Mesajınız", msgPh: "Məhsul, ölçü və ya sualınızı yazın...",
    send: "MÜRACİƏTİ GÖNDƏR",
    sentTitle: "WhatsApp açılır",
    sentDesc: "Müraciəti tamamlamaq üçün WhatsApp-da göndər düyməsinə basın.",
    protect: "OMAR BRAND Konsyerj Zəmanəti",
    faqTitle: "Tez-Tez Verilən Suallar",
    faqs: [
      ["Sifarişi WhatsApp üzərindən necə rəsmiləşdirə bilərəm?", "Mağaza və ya Kolleksiyalar bölməsindən geyimləri ölçüsü ilə səbətə əlavə edin, səbət panelində Türkiyə və ya Azərbaycan WhatsApp düyməsinə basın. Bütün məhsullar avtomatik mesaj kimi hazır olacaq."],
      ["Bakı, İstanbul və Avropa üzrə çatdırılma müddəti nə qədərdir?", "Bakı və İstanbul daxilində stokda olan məhsullar eyni gün və ya 24 saat ərzində, digər şəhər və Avropa istiqamətlərinə isə ekspress kuryerlə 2–4 iş günü ərzində çatdırılır."],
      ["Ölçü uyğun gəlməzsə dəyişdirmə mümkündürmü?", "Bəli, etiketi üzərində olan bütün geyimlər 14 gün ərzində ödənişsiz olaraq digər ölçü ilə dəyişdirilir."],
    ],
  },
  TR: {
    badge: "OMAR BRAND • VIP CONCIERGE & İLETİŞİM MERKEZİ",
    h1: "Kişisel Stilist ve", accent: "Doğrudan İletişim", h2: "Hattımız.",
    desc: "Beden seçimi, kapsül kombin danışmanlığı, sipariş onayı ve kurumsal iş birlikleri için İstanbul, Bakü ve Avrupa ekibimizle doğrudan iletişime geçin.",
    live: "CONCIERGE HATTI AKTİF • ORTALAMA YANIT: 3 DK",
    floatTitle: "Kişisel Gardırop & Sipariş Desteği",
    linesEyebrow: "01 / DOĞRUDAN WHATSAPP HATLARI",
    linesTitle: "Bölgenize Özel Hızlı İletişim",
    lines: {
      AZ: ["AZERBAYCAN HATTI • BAKÜ HUB", "Azerbaycan Sipariş & VIP Destek", "Bakü deposundan aynı gün teslimat, beden danışmanlığı ve WhatsApp sipariş onayı."],
      TR: ["TÜRKİYE HATTI • İSTANBUL HUB", "Türkiye Sipariş & VIP Destek", "İstanbul deposundan hızlı kargo, koleksiyon bilgisi ve doğrudan müşteri desteği."],
    },
    wa: "WHATSAPP'TA YAZ", copy: "KOPYALA", copied: "KOPYALANDI",
    socialEyebrow: "02 / DİJİTAL TOPLULUK & SOSYAL MEDYA",
    socialTitle: "OMAR BRAND'ı Sosyal Medyada Takip Edin",
    socialDesc: "Yeni koleksiyon çekimleri, kombin videoları, stüdyo arkası kareler ve sınırlı üretim duyuruları için resmi hesaplarımız.",
    socials: [
      ["Günlük erkek kombinleri, kumaş detayları ve yeni drop duyuruları.", "INSTAGRAM'A GİT"],
      ["Kısa stil rehberleri, kombin videoları ve stüdyo çekimleri.", "TIKTOK'A GİT"],
      ["Sepetteki ürünlerin doğrudan siparişi ve canlı görsel paylaşımı.", "MESAJ GÖNDER"],
    ],
    direct: "TR • AZ Doğrudan Hat",
    hubsEyebrow: "03 / BÖLGESEL MERKEZLER",
    hubsTitle: "3 Stratejik Pazar Noktamız",
    hubs: [
      ["İstanbul, Türkiye", "Bölge Lojistik & Üretim Hub"],
      ["Bakü, Azerbaycan", "Merkez Ofis & Bakü Stok Deposu"],
      ["Avrupa Hub", "Uluslararası Tedarik & Kapsül Merkezi"],
    ],
    hours: "Her gün: 09:00 – 22:00",
    formEyebrow: "04 / RESMİ İLETİŞİM FORMU",
    formTitle: "Bize Mesaj Bırakın",
    formSub: "Formu doldurun, mesajınız WhatsApp'ta hazır açılsın.",
    name: "Adınız ve Soyadınız", namePh: "Örn: Ömer Yılmaz",
    phone: "Telefon / WhatsApp", phonePh: "+90 500 000 00 00",
    topic: "Konu Seçimi",
    topics: ["Beden & Kişisel Stilist Danışmanlığı", "Sipariş ve Teslimat Bilgisi", "Kurumsal İş Birliği / Toptan"],
    msg: "Mesajınız", msgPh: "İlgilendiğiniz ürün, beden veya sorunuzu yazın...",
    send: "MESAJI GÖNDER",
    sentTitle: "WhatsApp açılıyor",
    sentDesc: "Mesajı tamamlamak için WhatsApp'ta gönder tuşuna basın.",
    protect: "OMAR BRAND Concierge Güvencesi",
    faqTitle: "Sıkça Sorulan Sorular",
    faqs: [
      ["WhatsApp üzerinden nasıl sipariş verebilirim?", "Mağaza veya Koleksiyonlar sayfasından ürünleri bedeniyle sepete ekleyin, sepet panelindeki Türkiye veya Azerbaycan WhatsApp butonuna tıklayın. Tüm ürünler otomatik sipariş kartı olarak hazırlanır."],
      ["İstanbul, Bakü ve Avrupa teslimat süresi nedir?", "İstanbul ve Bakü içi stoklu ürünler aynı gün veya 24 saat içinde, diğer şehir ve Avrupa gönderimleri ise ekspres kargo ile 2–4 iş gününde teslim edilir."],
      ["Beden değişimi yapabilir miyim?", "Evet, etiketi çıkarılmamış tüm ürünlerde 14 gün içinde ücretsiz beden değişimi sağlanır."],
    ],
  },
  EN: {
    badge: "OMAR BRAND • VIP CONCIERGE & CONTACT HUB",
    h1: "Personal Styling &", accent: "Direct Concierge", h2: "Access.",
    desc: "Connect directly with our Baku, Istanbul, and European teams for sizing guidance, capsule curation, order dispatch, and brand partnerships.",
    live: "CONCIERGE LINE ONLINE • AVG RESPONSE: 3 MIN",
    floatTitle: "Private Wardrobe & Order Care",
    linesEyebrow: "01 / DIRECT WHATSAPP LINES",
    linesTitle: "Instant Regional Assistance",
    lines: {
      AZ: ["AZERBAIJAN LINE • BAKU HUB", "Azerbaijan Order & VIP Concierge", "Same-day dispatch from our Baku hub, sizing advice, and instant WhatsApp checkout."],
      TR: ["TURKEY LINE • ISTANBUL HUB", "Turkey Order & VIP Concierge", "Express dispatch from Istanbul, collection inquiries, and direct client assistance."],
    },
    wa: "OPEN WHATSAPP", copy: "COPY", copied: "COPIED",
    socialEyebrow: "02 / DIGITAL COMMUNITY & SOCIALS",
    socialTitle: "Follow OMAR BRAND Across Channels",
    socialDesc: "Explore seasonal lookbooks, styling reels, behind-the-scenes atelier moments, and limited release announcements.",
    socials: [
      ["Daily menswear edits, textile close-ups, and upcoming capsule drops.", "VISIT INSTAGRAM"],
      ["Short styling guides, outfit transitions, and studio sessions.", "VISIT TIKTOK"],
      ["Direct bag checkout and live garment previews with our stylists.", "START CHAT"],
    ],
    direct: "AZ • TR Direct Concierge",
    hubsEyebrow: "03 / REGIONAL HUBS",
    hubsTitle: "3 Strategic Locations",
    hubs: [
      ["Baku, Azerbaijan", "Headquarters & Baku Stock Hub"],
      ["Istanbul, Turkey", "Regional Logistics & Production Hub"],
      ["Europe Hub", "International Sourcing & Capsule Center"],
    ],
    hours: "Daily: 09:00 – 22:00",
    formEyebrow: "04 / DIRECT INQUIRY FORM",
    formTitle: "Send Us a Message",
    formSub: "Fill in the form and your message will open ready in WhatsApp.",
    name: "Full Name", namePh: "e.g. Omar Aliyev",
    phone: "Phone / WhatsApp", phonePh: "+994 50 000 00 00",
    topic: "Inquiry Topic",
    topics: ["Sizing & Personal Styling Advice", "Order & Delivery Status", "Corporate & Wholesale Partnership"],
    msg: "Your Message", msgPh: "Tell us which garment, size, or question we can help with...",
    send: "SEND INQUIRY",
    sentTitle: "Opening WhatsApp",
    sentDesc: "Tap send in WhatsApp to complete your inquiry.",
    protect: "OMAR BRAND Concierge Protection",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      ["How do I complete an order via WhatsApp?", "Add items and sizes to your bag from Shop or Collections, open the bag drawer, and tap the Turkey or Azerbaijan WhatsApp button to send your order card."],
      ["What are delivery timelines for Baku, Istanbul, and Europe?", "In-stock items in Baku and Istanbul ship same-day or within 24 hours. Regional and European deliveries arrive within 2–4 business days by express courier."],
      ["Can I exchange a garment for another size?", "Yes, unworn items with original tags may be exchanged for another size within 14 days at no extra cost."],
    ],
  },
};

const CSS = `
.oc-rise{animation:ocRise .9s cubic-bezier(.2,.7,.2,1) both}
.oc-reveal{opacity:0;transform:translateY(36px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.oc-reveal.is-in{opacity:1;transform:none}
.oc-grid{animation:ocGrid 18s linear infinite}
.oc-gold{background:linear-gradient(100deg,#9E7B3E 25%,#D4B475 50%,#9E7B3E 75%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ocShine 5s linear infinite}
.oc-btn::after{content:"";position:absolute;top:0;bottom:0;left:-80%;width:50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);transform:skewX(-18deg);pointer-events:none;transition:left .8s ease}
.oc-btn{position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s,background-color .25s}
.oc-btn:active{transform:scale(.96)}
.oc-card{transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s,border-color .3s}
.oc-field{width:100%;padding:14px 16px;border-radius:10px;background:#FAF8F5;border:1px solid rgba(184,147,82,.4);color:#1A1715;font-size:16px;transition:border-color .25s,box-shadow .25s}
.oc-field:focus{outline:none;border-color:#9E7B3E;box-shadow:0 0 0 4px rgba(184,147,82,.18)}
.oc-page a:focus-visible,.oc-page button:focus-visible{outline:2px solid #9E7B3E;outline-offset:3px}
@media (hover:hover){
  .oc-btn:hover::after{left:130%}
  .oc-btn:hover{transform:translateY(-2px);box-shadow:0 12px 22px -10px rgba(158,123,62,.6)}
  .oc-card:hover{transform:translateY(-8px);box-shadow:0 26px 40px -22px rgba(26,23,21,.45);border-color:#9E7B3E}
}
@keyframes ocRise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes ocShine{to{background-position:-220% 0}}
@keyframes ocGrid{to{background-position:52px 52px}}
@media (prefers-reduced-motion:reduce){
  .oc-page *{animation:none!important;transition:none!important}
  .oc-reveal{opacity:1;transform:none}
}
`;

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.12 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`oc-reveal ${seen ? "is-in" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Heading({ eyebrow, title }) {
  return (
    <div>
      <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">{eyebrow}</span>
      <h2 className="font-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1715] mt-1 break-words">{title}</h2>
    </div>
  );
}

const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
const InstagramIcon = (p) => (
  <svg {...svgProps} {...p}><rect width="20" height="20" x="2" y="2" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
);
const TikTokIcon = (p) => (
  <svg {...svgProps} {...p}><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
);

export default function Contact() {
  const { region } = useRegion();
  const lang = T[region] ? region : "AZ";
  const t = T[lang];

  const [copied, setCopied] = useState(null);
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const empty = { name: "", phone: "", topic: 0, message: "" };
  const [form, setForm] = useState(empty);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const copy = (key, text) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(null), 1800);
  };

  const submit = (e) => {
    e.preventDefault();
    const line = LINES.find((l) => l.key === (lang === "TR" ? "TR" : "AZ"));
    const text = `${t.name}: ${form.name}\n${t.phone}: ${form.phone}\n${t.topic}: ${t.topics[form.topic]}\n${t.msg}: ${form.message}`;
    window.open(`${waUrl(line.raw)}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => { setSent(false); setForm(empty); }, 4500);
  };

  const socials = [
    { name: "Instagram", handle: "@omarbrand.official", url: "https://instagram.com", badge: "LOOKBOOK & REELS", Icon: InstagramIcon },
    { name: "TikTok", handle: "@omarbrand.atelier", url: "https://tiktok.com", badge: "STYLING & STUDIO", Icon: TikTokIcon },
    { name: "WhatsApp VIP", handle: t.direct, url: waUrl(LINES[lang === "TR" ? 1 : 0].raw), badge: "09:00 – 22:00", Icon: MessageCircle },
  ];

  const label = "block text-[11px] font-bold tracking-[0.14em] uppercase text-[#4A423B] mb-1.5";

  return (
    <div lang={lang === "EN" ? "en" : lang === "TR" ? "tr" : "az"} className="oc-page bg-[#FAF8F5] text-[#1A1715] overflow-x-clip">
      <style>{CSS}</style>

      {/* HERO */}
      <section className="relative py-12 sm:py-20 px-4 sm:px-8 border-b border-[#B89352]/30 bg-gradient-to-br from-[#FAF8F5] via-[#F3ECE0] to-[#E8DEC9]">
        <div
          className="oc-grid pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(184,147,82,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,147,82,0.22) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="oc-rise lg:col-span-8 space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/90 border border-[#B89352]/45 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#9E7B3E]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#8C6B32]">{t.badge}</span>
            </div>
            <h1 className="font-luxury text-[34px] sm:text-6xl font-bold leading-[1.08] tracking-tight break-words">
              {t.h1}{" "}
              <span className="oc-gold italic underline decoration-[#D4B475]/60 underline-offset-8">{t.accent}</span>
              <span className="block mt-1">{t.h2}</span>
            </h1>
            <p className="text-sm sm:text-lg text-[#4A423B] leading-relaxed max-w-xl border-l-2 border-[#B89352] pl-4">{t.desc}</p>
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1A1715] text-[#E6D5B8] border border-[#B89352]/40 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase">{t.live}</span>
            </div>
          </div>

          <div className="lg:col-span-4 lg:self-end min-w-0">
            <div className="oc-rise rounded-xl bg-[#1A1715] p-4 border border-[#B89352]/45 shadow-2xl flex items-center justify-between gap-3" style={{ animationDelay: "700ms" }}>
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4B475]">OMAR BRAND ATELIER</p>
                <p className="font-luxury text-base sm:text-lg font-bold text-white">{t.floatTitle}</p>
              </div>
              <PhoneCall className="w-5 h-5 text-[#D4B475] shrink-0" />
            </div>
          </div>
        </div>
      </section>

      {/* WHATSAPP */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <Reveal className="mb-10"><Heading eyebrow={t.linesEyebrow} title={t.linesTitle} /></Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {LINES.map(({ key, display, raw, dark }, i) => {
            const [tag, title, desc] = t.lines[key];
            return (
              <Reveal key={key} delay={i * 130} className="min-w-0">
                <div className={`oc-card h-full rounded-2xl p-5 sm:p-9 border flex flex-col justify-between gap-6 ${dark ? "bg-[#1A1715] text-[#FAF8F5] border-[#B89352]/45" : "bg-gradient-to-br from-[#FAF8F5] to-[#F2EAE0] border-[#B89352]/40"}`}>
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase mb-3 border border-[#B89352]/40 ${dark ? "bg-[#D4B475]/15 text-[#D4B475]" : "bg-[#EFE6D8] text-[#8C6B32]"}`}>{tag}</span>
                    <h3 className="font-luxury text-2xl sm:text-3xl font-bold mb-2">{title}</h3>
                    <p className={`font-luxury font-bold whitespace-nowrap mb-3 text-[clamp(1.45rem,7vw,2.25rem)] ${dark ? "text-[#D4B475]" : "text-[#9E7B3E]"}`}>{display}</p>
                    <p className={`text-sm leading-relaxed ${dark ? "text-[#E6D5B8]/80" : "text-[#5A5046]"}`}>{desc}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#B89352]/25">
                    <a href={waUrl(raw)} target="_blank" rel="noopener noreferrer" className="oc-btn inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-sm bg-gradient-to-r from-[#9E7B3E] to-[#B89352] text-white text-xs font-bold tracking-[0.14em] uppercase">
                      <MessageCircle className="w-4 h-4" />{t.wa}
                    </a>
                    <button type="button" onClick={() => copy(key, raw)} className={`oc-btn inline-flex justify-center items-center gap-1.5 px-4 py-3.5 rounded-sm text-xs font-bold tracking-[0.14em] uppercase border border-[#B89352]/45 cursor-pointer ${dark ? "text-[#E6D5B8] hover:bg-[#2A2522]" : "hover:bg-[#EFE6D8]"}`}>
                      {copied === key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-[#9E7B3E]" />}
                      {copied === key ? t.copied : t.copy}
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* SOSİAL */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-gradient-to-b from-[#F3ECE0] to-[#FAF8F5] border-y border-[#B89352]/25">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <Heading eyebrow={t.socialEyebrow} title={t.socialTitle} />
            <p className="text-sm text-[#5A5046] max-w-md">{t.socialDesc}</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {socials.map(({ name, handle, url, badge, Icon }, i) => (
              <Reveal key={name} delay={i * 130} className="min-w-0">
                <a href={url} target="_blank" rel="noopener noreferrer" className="oc-card group h-full rounded-2xl bg-[#FAF8F5] border border-[#B89352]/35 p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#1A1715] text-[#D4B475] flex items-center justify-center transition duration-500 group-hover:bg-[#9E7B3E] group-hover:text-white group-hover:rotate-[-8deg] group-hover:scale-110">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#EFE6D8] border border-[#B89352]/35 text-[10px] font-bold tracking-[0.12em] uppercase text-[#8C6B32]">{badge}</span>
                    </div>
                    <h3 className="font-luxury text-2xl font-bold">{name}</h3>
                    <p className="text-xs font-bold tracking-wider text-[#9E7B3E] mt-0.5 mb-3">{handle}</p>
                    <p className="text-sm text-[#5A5046] leading-relaxed">{t.socials[i][0]}</p>
                  </div>
                  <div className="pt-3 border-t border-[#B89352]/20 flex items-center justify-between text-xs font-bold tracking-[0.16em] uppercase group-hover:text-[#9E7B3E] transition-colors">
                    {t.socials[i][1]}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MƏRKƏZLƏR + FORM + FAQ */}
      <section className="py-14 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4 min-w-0">
          <Reveal className="mb-6"><Heading eyebrow={t.hubsEyebrow} title={t.hubsTitle} /></Reveal>
          {t.hubs.map(([city, role], i) => (
            <Reveal key={city} delay={i * 120}>
              <div className="oc-card p-5 rounded-xl bg-gradient-to-r from-[#FAF8F5] to-[#F3ECE0] border border-[#B89352]/35 space-y-2">
                <h3 className="font-luxury text-xl font-bold flex items-center gap-2"><Globe2 className="w-4 h-4 text-[#9E7B3E]" />{city}</h3>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B3E]">{role}</p>
                <p className="text-xs text-[#6B5E52] flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#8C6B32]" />{t.hours}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-7 space-y-8 min-w-0">
          <Reveal>
            <form onSubmit={submit} className="p-5 sm:p-10 rounded-2xl bg-gradient-to-b from-[#FAF8F5] to-[#F3ECE0] border border-[#B89352]/40 shadow-sm space-y-5">
              <div>
                <Heading eyebrow={t.formEyebrow} title={t.formTitle} />
                <p className="text-sm text-[#5A5046] mt-1">{t.formSub}</p>
              </div>
              {sent ? (
                <div className="oc-rise py-14 text-center space-y-3">
                  <CheckCircle2 className="w-14 h-14 mx-auto text-emerald-800" />
                  <h3 className="font-luxury text-2xl font-bold">{t.sentTitle}</h3>
                  <p className="text-sm text-[#5A5046]">{t.sentDesc}</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label><span className={label}>{t.name}</span><input required autoComplete="name" value={form.name} onChange={set("name")} placeholder={t.namePh} className="oc-field" /></label>
                    <label><span className={label}>{t.phone}</span><input type="tel" required autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder={t.phonePh} className="oc-field" /></label>
                  </div>
                  <label className="block">
                    <span className={label}>{t.topic}</span>
                    <select value={form.topic} onChange={set("topic")} className="oc-field">
                      {t.topics.map((x, i) => <option key={x} value={i}>{x}</option>)}
                    </select>
                  </label>
                  <label className="block"><span className={label}>{t.msg}</span><textarea rows={4} required value={form.message} onChange={set("message")} placeholder={t.msgPh} className="oc-field" /></label>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6B5E52]"><ShieldCheck className="w-4 h-4 text-[#9E7B3E]" />{t.protect}</span>
                    <button type="submit" className="oc-btn px-8 py-4 bg-[#1A1715] hover:bg-[#9E7B3E] text-[#FAF8F5] text-xs font-bold tracking-[0.16em] uppercase rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-md">
                      <Send className="w-4 h-4 text-[#D4B475]" />{t.send}
                    </button>
                  </div>
                </>
              )}
            </form>
          </Reveal>

          <Reveal>
            <div className="p-4 sm:p-8 rounded-2xl bg-[#1A1715] text-[#FAF8F5] border border-[#B89352]/35 space-y-3">
              <h3 className="font-luxury text-2xl font-bold text-[#E6D5B8]">{t.faqTitle}</h3>
              {t.faqs.map(([q, a], i) => {
                const open = openFaq === i;
                return (
                  <div key={q} className={`rounded-xl bg-[#231F1C] border transition-colors ${open ? "border-[#D4B475]/60" : "border-[#B89352]/25"}`}>
                    <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : i)} className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer">
                      <span className="text-sm font-bold">{q}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 text-[#D4B475] transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    <div className="grid transition-all duration-500" style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0, visibility: open ? "visible" : "hidden" }}>
                      <div className="overflow-hidden">
                        <p className="px-4 sm:px-5 pb-4 text-sm text-[#E6D5B8]/80 leading-relaxed">{a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}