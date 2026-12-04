import { useState } from "react";
import {
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { useRegion } from "../context/RegionContext";

const HERO_CONCIERGE_IMG =
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85";

const SHOWROOM_IMG =
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85";

function InstagramIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function Contact() {
  const { region } = useRegion();
  const [copiedKey, setCopiedKey] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    topic: "styling",
    message: "",
  });

  const handleCopy = (key, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const t = {
    AZ: {
      badge: "OMAR BRAND • VIP KONSYERJ & ƏLAQƏ MƏRKƏZİ",
      heroTitle1: "Şəxsi Stilist və",
      heroAccent: "Birbaşa Əlaqə",
      heroTitle2: "Xəttimiz.",
      heroDesc:
        "Ölçü seçimi, kapsul dəst uyğunlaşdırılması, sifariş rəsmiləşdirilməsi və korporativ əməkdaşlıq üçün Bakı, İstanbul və Avropa komandamızla birbaşa əlaqə saxlayın.",
      liveStatus: "KONSYERJ XƏTTİ AKTİVDİR • ORTALAMA CAVAB: 3 DƏQ",
      floatCardTag: "OMAR BRAND ATELIER",
      floatCardTitle: "Fərdi Qarderob & Sifariş Dəstəyi",
      linesEyebrow: "01 / BİRBAŞA WHATSAPP XƏTLƏRİ",
      linesTitle: "Regionunuz Üzrə Operativ Əlaqə",
      azLine: {
        tag: "AZƏRBAYCAN XƏTTİ • BAKI HUB",
        title: "Azərbaycan Sifariş & VIP Dəstək",
        display: "+994 51 356 28 38",
        raw: "+994513562838",
        wa: "https://wa.me/994513562838",
        desc: "Bakı anbarı üzrə eyni gün çatdırılma, ölçü məsləhəti və WhatsApp sifariş təsdiqi.",
      },
      trLine: {
        tag: "TÜRKİYƏ XƏTTİ • İSTANBUL HUB",
        title: "Türkiyə Sifariş & VIP Dəstək",
        display: "+90 509 998 201",
        raw: "+90509998201",
        wa: "https://wa.me/90509998201",
        desc: "İstanbul deposu üzrə sürətli göndəriş, kolleksiya sorğuları və birbaşa dəstək.",
      },
      waBtn: "WHATSAPP-DA YAZ",
      copyBtn: "KOPYALA",
      copiedBtn: "KOPYALANDI",
      socialEyebrow: "02 / RƏQƏMSAL İCMA & SOSİAL ŞƏBƏKƏLƏR",
      socialTitle: "OMAR BRAND-ı Sosial Şəbəkələrdə İzləyin",
      socialDesc:
        "Yeni kolleksiya çəkilişləri, kombin videoları, pərdəarxası atelier kadrları və məhdud buraxılış elanları üçün rəsmi hesablarımız.",
      socials: [
        {
          id: "instagram",
          name: "Instagram",
          handle: "@omarbrand.official",
          url: "https://instagram.com",
          badge: "LOOKBOOK & REELS",
          desc: "Gündəlik kişi kombinləri, parça detalları və yeni drop bildirişləri.",
          cta: "INSTAGRAM-A KEÇ",
        },
        {
          id: "tiktok",
          name: "TikTok",
          handle: "@omarbrand.atelier",
          url: "https://tiktok.com",
          badge: "STYLING & STUDIO",
          desc: "Qısa stil bələdçiləri, uyğunlaşdırma videoları və studiya çəkilişləri.",
          cta: "TIKTOK-A KEÇ",
        },
        {
          id: "whatsapp",
          name: "WhatsApp VIP",
          handle: "AZ • TR Birbaşa Xətt",
          url: "https://wa.me/994513562838",
          badge: "24/7 CONCIERGE",
          desc: "Səbətdəki məhsulların birbaşa rəsmiləşdirilməsi və canlı foto/video baxış.",
          cta: "MESAJ GÖNDƏR",
        },
      ],
      hubsEyebrow: "03 / REGİONAL MƏRKƏZLƏR",
      hubsTitle: "3 Strateji Bazar Məntəqəmiz",
      hubs: [
        {
          city: "Bakı, Azərbaycan",
          role: "Mərkəzi Ofis & Bakı Stok Anbarı",
          address: "Nəsimi rayonu, Neftçilər prospekti, Bakı",
          hours: "Hər gün: 10:00 – 22:00",
        },
        {
          city: "İstanbul, Türkiyə",
          role: "Regional Logistika & İstehsal Hub",
          address: "Nişantaşı, Teşvikiye Cad., Şişli / İstanbul",
          hours: "Hər gün: 10:00 – 22:00",
        },
        {
          city: "Avropa Hub",
          role: "Beynəlxalq Tədarük & Kapsul Mərkəzi",
          address: "Via Brera, Milano • European Fulfillment",
          hours: "B.e – Şənbə: 09:00 – 20:00 (CET)",
        },
      ],
      formEyebrow: "04 / RƏSMİ MÜRACİƏT FORMU",
      formTitle: "Bizə Mesaj Göndərin",
      formSub:
        "Formu doldurun və ya birbaşa seçilmiş WhatsApp xəttinə yönləndirin.",
      nameLabel: "Ad və Soyadınız",
      namePh: "Məs: Ömər Əliyev",
      phoneLabel: "Telefon / WhatsApp",
      phonePh: "+994 50 000 00 00",
      topicLabel: "Müraciət Mövzusu",
      topics: [
        { value: "styling", label: "Ölçü & Şəxsi Stilist Məsləhəti" },
        { value: "order", label: "Sifariş və Çatdırılma Məlumatı" },
        { value: "partnership", label: "Korporativ Əməkdaşlıq / Topdan" },
      ],
      msgLabel: "Mesajınız",
      msgPh: "Maraqlanmaq istədiyiniz məhsul, ölçü və ya sualınızı yazın...",
      sendBtn: "MÜRACİƏTİ GÖNDƏR",
      sentTitle: "Müraciətiniz Uğurla Qəbul Edildi!",
      sentDesc:
        "OMAR BRAND konsyerj komandası ən qısa zamanda sizinlə əlaqə saxlayacaq.",
      faqTitle: "Tez-Tez Verilən Suallar",
      faqs: [
        {
          q: "Sifarişi WhatsApp üzərindən necə rəsmiləşdirə bilərəm?",
          a: "Mağaza və ya Kolleksiyalar bölməsindən istədiyiniz geyimləri ölçüsü ilə səbətə əlavə edin, səbət panelində Türkiyə və ya Azərbaycan WhatsApp düyməsinə basın — bütün məhsullar avtomatik mesaj kimi hazır olacaq.",
        },
        {
          q: "Bakı, İstanbul və Avropa üzrə çatdırılma müddəti nə qədərdir?",
          a: "Bakı və İstanbul daxilində stokda olan məhsullar eyni gün və ya 24 saat ərzində, digər şəhər və Avropa istiqamətlərinə isə ekspress kuryerlə 2–4 iş günü ərzində çatdırılır.",
        },
        {
          q: "Ölçü uyğun gəlməzsə dəyişdirmə mümkündürmü?",
          a: "Bəli, etiketi üzərində olan bütün geyimlər 14 gün ərzində ödənişsiz olaraq digər ölçü ilə dəyişdirilir.",
        },
      ],
    },
    TR: {
      badge: "OMAR BRAND • VIP CONCIERGE & İLETİŞİM MERKEZİ",
      heroTitle1: "Kişisel Stilist ve",
      heroAccent: "Doğrudan İletişim",
      heroTitle2: "Hattımız.",
      heroDesc:
        "Beden seçimi, kapsül kombin danışmanlığı, sipariş onayı ve kurumsal iş birlikleri için İstanbul, Bakü ve Avrupa ekibimizle doğrudan iletişime geçin.",
      liveStatus: "CONCIERGE HATTI AKTİF • ORTALAMA YANIT: 3 DK",
      floatCardTag: "OMAR BRAND ATELIER",
      floatCardTitle: "Kişisel Gardırop & Sipariş Desteği",
      linesEyebrow: "01 / DOĞRUDAN WHATSAPP HATLARI",
      linesTitle: "Bölgenize Özel Hızlı İletişim",
      azLine: {
        tag: "AZERBAYCAN HATTI • BAKÜ HUB",
        title: "Azerbaycan Sipariş & VIP Destek",
        display: "+994 51 356 28 38",
        raw: "+994513562838",
        wa: "https://wa.me/994513562838",
        desc: "Bakü deposundan aynı gün teslimat, beden danışmanlığı ve WhatsApp sipariş onayı.",
      },
      trLine: {
        tag: "TÜRKİYE HATTI • İSTANBUL HUB",
        title: "Türkiye Sipariş & VIP Destek",
        display: "+90 509 998 201",
        raw: "+90509998201",
        wa: "https://wa.me/90509998201",
        desc: "İstanbul deposundan hızlı kargo, koleksiyon bilgisi ve doğrudan müşteri desteği.",
      },
      waBtn: "WHATSAPP'TA YAZ",
      copyBtn: "KOPYALA",
      copiedBtn: "KOPYALANDI",
      socialEyebrow: "02 / DİJİTAL TOPLULUK & SOSYAL MEDYA",
      socialTitle: "OMAR BRAND'ı Sosyal Medyada Takip Edin",
      socialDesc:
        "Yeni koleksiyon çekimleri, kombin videoları, stüdyo arkası kareler ve sınırlı üretim duyuruları için resmi hesaplarımız.",
      socials: [
        {
          id: "instagram",
          name: "Instagram",
          handle: "@omarbrand.official",
          url: "https://instagram.com",
          badge: "LOOKBOOK & REELS",
          desc: "Günlük erkek kombinleri, kumaş detayları ve yeni drop duyuruları.",
          cta: "INSTAGRAM'A GİT",
        },
        {
          id: "tiktok",
          name: "TikTok",
          handle: "@omarbrand.atelier",
          url: "https://tiktok.com",
          badge: "STYLING & STUDIO",
          desc: "Kısa stil rehberleri, kombin videoları ve stüdyo çekimleri.",
          cta: "TIKTOK'A GİT",
        },
        {
          id: "whatsapp",
          name: "WhatsApp VIP",
          handle: "TR • AZ Doğrudan Hat",
          url: "https://wa.me/90509998201",
          badge: "24/7 CONCIERGE",
          desc: "Sepetteki ürünlerin doğrudan siparişi ve canlı görsel paylaşımı.",
          cta: "MESAJ GÖNDER",
        },
      ],
      hubsEyebrow: "03 / BÖLGESEL MERKEZLER",
      hubsTitle: "3 Stratejik Pazar Noktamız",
      hubs: [
        {
          city: "İstanbul, Türkiye",
          role: "Bölge Lojistik & Üretim Hub",
          address: "Nişantaşı, Teşvikiye Cad., Şişli / İstanbul",
          hours: "Her gün: 10:00 – 22:00",
        },
        {
          city: "Bakü, Azerbaycan",
          role: "Merkez Ofis & Bakü Stok Deposu",
          address: "Nesimi, Neftçiler Cad., Bakü",
          hours: "Her gün: 10:00 – 22:00",
        },
        {
          city: "Avrupa Hub",
          role: "Uluslararası Tedarik & Kapsül Merkezi",
          address: "Via Brera, Milano • European Fulfillment",
          hours: "Pzt – Cmt: 09:00 – 20:00 (CET)",
        },
      ],
      formEyebrow: "04 / RESMİ İLETİŞİM FORMU",
      formTitle: "Bize Mesaj Bırakın",
      formSub: "Formu doldurun, stilist ekibimiz en kısa sürede dönüş yapsın.",
      nameLabel: "Adınız ve Soyadınız",
      namePh: "Örn: Ömer Yılmaz",
      phoneLabel: "Telefon / WhatsApp",
      phonePh: "+90 500 000 00 00",
      topicLabel: "Konu Seçimi",
      topics: [
        { value: "styling", label: "Beden & Kişisel Stilist Danışmanlığı" },
        { value: "order", label: "Sipariş ve Teslimat Bilgisi" },
        { value: "partnership", label: "Kurumsal İş Birliği / Toptan" },
      ],
      msgLabel: "Mesajınız",
      msgPh: "İlgilendiğiniz ürün, beden veya sorunuzu yazın...",
      sendBtn: "MESAJI GÖNDER",
      sentTitle: "Mesajınız Başarıyla Alındı!",
      sentDesc:
        "OMAR BRAND concierge ekibi en kısa sürede sizinle iletişime geçecektir.",
      faqTitle: "Sıkça Sorulan Sorular",
      faqs: [
        {
          q: "WhatsApp üzerinden nasıl sipariş verebilirim?",
          a: "Mağaza veya Koleksiyonlar sayfasından ürünleri bedeniyle sepete ekleyin, sepet panelindeki Türkiye veya Azerbaycan WhatsApp butonuna tıklayın; tüm ürünler otomatik sipariş kartı olarak hazırlanır.",
        },
        {
          q: "İstanbul, Bakü ve Avrupa teslimat süresi nedir?",
          a: "İstanbul ve Bakü içi stoklu ürünler aynı gün veya 24 saat içinde, diğer şehir ve Avrupa gönderimleri ise ekspres kargo ile 2–4 iş gününde teslim edilir.",
        },
        {
          q: "Beden değişimi yapabilir miyim?",
          a: "Evet, etiketi çıkarılmamış tüm ürünlerde 14 gün içinde ücretsiz beden değişimi sağlanır.",
        },
      ],
    },
    EN: {
      badge: "OMAR BRAND • VIP CONCIERGE & CONTACT HUB",
      heroTitle1: "Personal Styling &",
      heroAccent: "Direct Concierge",
      heroTitle2: "Access.",
      heroDesc:
        "Connect directly with our Baku, Istanbul, and European teams for sizing guidance, capsule curation, order dispatch, and brand partnerships.",
      liveStatus: "CONCIERGE LINE ONLINE • AVG RESPONSE: 3 MIN",
      floatCardTag: "OMAR BRAND ATELIER",
      floatCardTitle: "Private Wardrobe & Order Care",
      linesEyebrow: "01 / DIRECT WHATSAPP LINES",
      linesTitle: "Instant Regional Assistance",
      azLine: {
        tag: "AZERBAIJAN LINE • BAKU HUB",
        title: "Azerbaijan Order & VIP Concierge",
        display: "+994 51 356 28 38",
        raw: "+994513562838",
        wa: "https://wa.me/994513562838",
        desc: "Same-day dispatch from our Baku hub, sizing advice, and instant WhatsApp checkout.",
      },
      trLine: {
        tag: "TURKEY LINE • ISTANBUL HUB",
        title: "Turkey Order & VIP Concierge",
        display: "+90 509 998 201",
        raw: "+90509998201",
        wa: "https://wa.me/90509998201",
        desc: "Express dispatch from Istanbul, collection inquiries, and direct client assistance.",
      },
      waBtn: "OPEN WHATSAPP",
      copyBtn: "COPY",
      copiedBtn: "COPIED",
      socialEyebrow: "02 / DIGITAL COMMUNITY & SOCIALS",
      socialTitle: "Follow OMAR BRAND Across Channels",
      socialDesc:
        "Explore seasonal lookbooks, styling reels, behind-the-scenes atelier moments, and limited release announcements.",
      socials: [
        {
          id: "instagram",
          name: "Instagram",
          handle: "@omarbrand.official",
          url: "https://instagram.com",
          badge: "LOOKBOOK & REELS",
          desc: "Daily menswear edits, textile close-ups, and upcoming capsule drops.",
          cta: "VISIT INSTAGRAM",
        },
        {
          id: "tiktok",
          name: "TikTok",
          handle: "@omarbrand.atelier",
          url: "https://tiktok.com",
          badge: "STYLING & STUDIO",
          desc: "Short styling guides, outfit transitions, and studio sessions.",
          cta: "VISIT TIKTOK",
        },
        {
          id: "whatsapp",
          name: "WhatsApp VIP",
          handle: "AZ • TR Direct Concierge",
          url: "https://wa.me/994513562838",
          badge: "24/7 CONCIERGE",
          desc: "Direct bag checkout and live garment previews with our stylists.",
          cta: "START CHAT",
        },
      ],
      hubsEyebrow: "03 / REGIONAL HUBS",
      hubsTitle: "3 Strategic Locations",
      hubs: [
        {
          city: "Baku, Azerbaijan",
          role: "Headquarters & Baku Stock Hub",
          address: "Neftchilar Ave, Nasimi District, Baku",
          hours: "Daily: 10:00 – 22:00",
        },
        {
          city: "Istanbul, Turkey",
          role: "Regional Logistics & Production Hub",
          address: "Nisantasi, Tesvikiye St., Sisli / Istanbul",
          hours: "Daily: 10:00 – 22:00",
        },
        {
          city: "Europe Hub",
          role: "International Sourcing & Capsule Center",
          address: "Via Brera, Milan • European Fulfillment",
          hours: "Mon – Sat: 09:00 – 20:00 (CET)",
        },
      ],
      formEyebrow: "04 / DIRECT INQUIRY FORM",
      formTitle: "Send Us a Message",
      formSub:
        "Complete the form below and our concierge team will respond promptly.",
      nameLabel: "Full Name",
      namePh: "e.g. Omar Aliyev",
      phoneLabel: "Phone / WhatsApp",
      phonePh: "+994 50 000 00 00",
      topicLabel: "Inquiry Topic",
      topics: [
        { value: "styling", label: "Sizing & Personal Styling Advice" },
        { value: "order", label: "Order & Delivery Status" },
        { value: "partnership", label: "Corporate & Wholesale Partnership" },
      ],
      msgLabel: "Your Message",
      msgPh: "Tell us which garment, size, or question we can assist with...",
      sendBtn: "SEND INQUIRY",
      sentTitle: "Inquiry Received!",
      sentDesc:
        "Thank you. The OMAR BRAND concierge team will contact you shortly.",
      faqTitle: "Frequently Asked Questions",
      faqs: [
        {
          q: "How do I complete an order via WhatsApp?",
          a: "Add your selected items and sizes to your bag from Shop or Collections, open the bag drawer, and tap either the Turkey or Azerbaijan WhatsApp button to send your complete order card.",
        },
        {
          q: "What are delivery timelines for Baku, Istanbul, and Europe?",
          a: "In-stock items in Baku and Istanbul ship same-day or within 24 hours; regional and European deliveries arrive within 2–4 business days via express courier.",
        },
        {
          q: "Can I exchange a garment for another size?",
          a: "Yes, unworn items with original tags may be exchanged for another size within 14 days at no extra cost.",
        },
      ],
    },
  }[region] || {
    badge: "OMAR BRAND • VIP CONCIERGE",
    heroTitle1: "Personal Styling &",
    heroAccent: "Direct Concierge",
    heroTitle2: "Access.",
    heroDesc: "Connect with Baku, Istanbul, and European teams.",
    liveStatus: "CONCIERGE ONLINE",
    floatCardTag: "OMAR BRAND",
    floatCardTitle: "Private Wardrobe Care",
    linesEyebrow: "01 / DIRECT LINES",
    linesTitle: "Instant Assistance",
    azLine: {
      tag: "AZERBAIJAN",
      title: "Azerbaijan Line",
      display: "+994 51 356 28 38",
      raw: "+994513562838",
      wa: "https://wa.me/994513562838",
      desc: "Baku Hub",
    },
    trLine: {
      tag: "TURKEY",
      title: "Turkey Line",
      display: "+90 509 998 201",
      raw: "+90509998201",
      wa: "https://wa.me/90509998201",
      desc: "Istanbul Hub",
    },
    waBtn: "WHATSAPP",
    copyBtn: "COPY",
    copiedBtn: "COPIED",
    socialEyebrow: "02 / SOCIALS",
    socialTitle: "Follow OMAR BRAND",
    socialDesc: "Instagram & TikTok",
    socials: [],
    hubsEyebrow: "03 / HUBS",
    hubsTitle: "3 Locations",
    hubs: [],
    formEyebrow: "04 / FORM",
    formTitle: "Send a Message",
    formSub: "We will reply shortly.",
    nameLabel: "Name",
    namePh: "Your Name",
    phoneLabel: "Phone",
    phonePh: "+994...",
    topicLabel: "Topic",
    topics: [],
    msgLabel: "Message",
    msgPh: "Message...",
    sendBtn: "SEND",
    sentTitle: "Sent!",
    sentDesc: "Thank you.",
    faqTitle: "FAQ",
    faqs: [],
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", phone: "", topic: "styling", message: "" });
    }, 3500);
  };

  return (
    <div className="bg-[#FAF8F5] text-[#1A1715] overflow-x-clip">
      {/* 1. HERO EDITORIAL + ATELIER FOTO */}
      <section className="relative py-14 sm:py-20 px-4 sm:px-8 border-b border-[#B89352]/30 bg-gradient-to-br from-[#FAF8F5] via-[#F3ECE0] to-[#E8DEC9]">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(184,147,82,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,147,82,0.22) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/90 border border-[#B89352]/45 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#8C6B32]">
                {t.badge}
              </span>
            </div>

            <h1 className="font-luxury text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.05] tracking-tight text-[#1A1715]">
              {t.heroTitle1}{" "}
              <span className="italic text-[#9E7B3E] underline decoration-[#D4B475]/60 underline-offset-8">
                {t.heroAccent}
              </span>
              <span className="block mt-1">{t.heroTitle2}</span>
            </h1>

            <p className="text-sm sm:text-lg text-[#4A423B] leading-relaxed max-w-xl border-l-2 border-[#B89352] pl-4">
              {t.heroDesc}
            </p>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1A1715] text-[#E6D5B8] border border-[#B89352]/40 shadow-md">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.16em] uppercase">
                {t.liveStatus}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative pb-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/4.5] bg-[#E5D9C5] border border-[#B89352]/40 shadow-2xl group">
              <img
                src={HERO_CONCIERGE_IMG}
                alt="OMAR BRAND VIP Concierge"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4B475]/45" />
            </div>

            <div className="animate-bounce [animation-duration:4s] absolute -bottom-2 left-4 right-4 sm:left-6 sm:right-6 rounded-xl bg-[#1A1715]/95 backdrop-blur-sm text-[#FAF8F5] p-4 border border-[#B89352]/45 shadow-2xl flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4B475]">
                  {t.floatCardTag}
                </p>
                <p className="font-luxury text-base sm:text-lg font-bold text-white">
                  {t.floatCardTitle}
                </p>
              </div>
              <PhoneCall className="w-5 h-5 text-[#D4B475] shrink-0" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. İKİ REGİONAL BİRBAŞA WHATSAPP XƏTTİ (AZ & TR) */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
            {t.linesEyebrow}
          </span>
          <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#1A1715] mt-1">
            {t.linesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {[
            { key: "AZ", data: t.azLine, dark: false },
            { key: "TR", data: t.trLine, dark: true },
          ].map(({ key, data, dark }) => (
            <div
              key={key}
              className={`rounded-2xl p-7 sm:p-9 border flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                dark
                  ? "bg-[#1A1715] text-[#FAF8F5] border-[#B89352]/45"
                  : "bg-gradient-to-br from-[#FAF8F5] to-[#F2EAE0] text-[#1A1715] border-[#B89352]/40"
              }`}
            >
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.18em] uppercase mb-3 ${
                    dark
                      ? "bg-[#D4B475]/15 text-[#D4B475] border border-[#D4B475]/40"
                      : "bg-[#EFE6D8] text-[#8C6B32] border border-[#B89352]/40"
                  }`}
                >
                  {data.tag}
                </span>

                <h3 className="font-luxury text-2xl sm:text-3xl font-bold mb-2">
                  {data.title}
                </h3>

                <p
                  className={`font-luxury text-3xl sm:text-4xl font-bold tracking-wide mb-3 ${
                    dark ? "text-[#D4B475]" : "text-[#9E7B3E]"
                  }`}
                >
                  {data.display}
                </p>

                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    dark ? "text-[#E6D5B8]/80" : "text-[#5A5046]"
                  }`}
                >
                  {data.desc}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#B89352]/25">
                <a
                  href={data.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-gradient-to-r from-[#9E7B3E] to-[#B89352] text-white text-xs font-bold tracking-[0.16em] uppercase hover:opacity-95 active:scale-95 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.waBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(key, data.raw)}
                  className={`inline-flex items-center gap-1.5 px-4 py-3.5 rounded-sm text-xs font-bold tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
                    dark
                      ? "border-[#B89352]/40 text-[#E6D5B8] hover:bg-[#2A2522]"
                      : "border-[#B89352]/45 text-[#1A1715] hover:bg-[#EFE6D8]"
                  }`}
                >
                  {copiedKey === key ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#9E7B3E]" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SOSİAL ŞƏBƏKƏLƏR (INSTAGRAM • TIKTOK • WHATSAPP) */}
      <section className="py-16 sm:py-20 px-4 sm:px-8 bg-gradient-to-b from-[#F3ECE0] to-[#FAF8F5] border-y border-[#B89352]/25">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
                {t.socialEyebrow}
              </span>
              <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#1A1715] mt-1">
                {t.socialTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5A5046] max-w-md">
              {t.socialDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.socials.map((soc) => {
              const Icon =
                soc.id === "instagram"
                  ? InstagramIcon
                  : soc.id === "tiktok"
                  ? TikTokIcon
                  : MessageCircle;

              return (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-[#FAF8F5] border border-[#B89352]/35 hover:border-[#9E7B3E] p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-[#1A1715] text-[#D4B475] group-hover:bg-[#9E7B3E] group-hover:text-white group-hover:scale-105 transition-all flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#EFE6D8] border border-[#B89352]/35 text-[10px] font-bold tracking-[0.16em] uppercase text-[#8C6B32]">
                        {soc.badge}
                      </span>
                    </div>

                    <h3 className="font-luxury text-2xl font-bold text-[#1A1715]">
                      {soc.name}
                    </h3>
                    <p className="text-xs font-bold tracking-wider text-[#9E7B3E] mt-0.5 mb-3">
                      {soc.handle}
                    </p>
                    <p className="text-xs sm:text-sm text-[#5A5046] leading-relaxed">
                      {soc.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#B89352]/20 flex items-center justify-between text-xs font-bold tracking-[0.18em] uppercase text-[#1A1715] group-hover:text-[#9E7B3E] transition-colors">
                    <span>{soc.cta}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REGİONAL SHOWROOM / HUB + VIP MÜRACİƏT FORMU + FAQ */}
      <section className="py-16 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
                {t.hubsEyebrow}
              </span>
              <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#1A1715] mt-1">
                {t.hubsTitle}
              </h2>
            </div>

            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#B89352]/35 shadow-md bg-[#E5D9C5] group">
              <img
                src={SHOWROOM_IMG}
                alt="OMAR BRAND Regional Hubs"
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="space-y-3.5">
              {t.hubs.map((hub) => (
                <div
                  key={hub.city}
                  className="p-5 rounded-xl bg-gradient-to-r from-[#FAF8F5] to-[#F3ECE0] border border-[#B89352]/35 hover:border-[#9E7B3E] transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-luxury text-xl font-bold text-[#1A1715] flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-[#9E7B3E]" />
                      <span>{hub.city}</span>
                    </h3>
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B3E]">
                    {hub.role}
                  </p>
                  <p className="text-xs text-[#4A423B] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8C6B32] shrink-0" />
                    <span>{hub.address}</span>
                  </p>
                  <p className="text-xs text-[#6B5E52] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#8C6B32] shrink-0" />
                    <span>{hub.hours}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-10 rounded-2xl bg-gradient-to-b from-[#FAF8F5] to-[#F3ECE0] border border-[#B89352]/40 shadow-sm space-y-5"
            >
              <div>
                <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
                  {t.formEyebrow}
                </span>
                <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#1A1715] mt-1">
                  {t.formTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A5046] mt-1">
                  {t.formSub}
                </p>
              </div>

              {submitted ? (
                <div className="py-14 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-900/10 border border-emerald-700/30 text-emerald-800 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-luxury text-2xl font-bold text-[#1A1715]">
                    {t.sentTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A5046] max-w-md mx-auto">
                    {t.sentDesc}
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#4A423B] mb-1.5">
                        {t.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder={t.namePh}
                        className="w-full px-4 py-3.5 rounded-lg bg-[#FAF8F5] border border-[#B89352]/40 text-sm text-[#1A1715] focus:outline-none focus:border-[#9E7B3E]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#4A423B] mb-1.5">
                        {t.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder={t.phonePh}
                        className="w-full px-4 py-3.5 rounded-lg bg-[#FAF8F5] border border-[#B89352]/40 text-sm text-[#1A1715] focus:outline-none focus:border-[#9E7B3E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#4A423B] mb-1.5">
                      {t.topicLabel}
                    </label>
                    <select
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData({ ...formData, topic: e.target.value })
                      }
                      className="w-full px-4 py-3.5 rounded-lg bg-[#FAF8F5] border border-[#B89352]/40 text-sm text-[#1A1715] focus:outline-none focus:border-[#9E7B3E]"
                    >
                      {t.topics.map((tp) => (
                        <option key={tp.value} value={tp.value}>
                          {tp.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#4A423B] mb-1.5">
                      {t.msgLabel}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder={t.msgPh}
                      className="w-full px-4 py-3.5 rounded-lg bg-[#FAF8F5] border border-[#B89352]/40 text-sm text-[#1A1715] focus:outline-none focus:border-[#9E7B3E]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6B5E52]">
                      <ShieldCheck className="w-4 h-4 text-[#9E7B3E]" />
                      OMAR BRAND Concierge Protection
                    </span>

                    <button
                      type="submit"
                      className="px-8 py-4 bg-[#1A1715] text-[#FAF8F5] text-xs font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-gradient-to-r hover:from-[#9E7B3E] hover:to-[#B89352] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <Send className="w-4 h-4 text-[#D4B475]" />
                      <span>{t.sendBtn}</span>
                    </button>
                  </div>
                </>
              )}
            </form>

            <div className="p-6 sm:p-8 rounded-2xl bg-[#1A1715] text-[#FAF8F5] border border-[#B89352]/35 space-y-3">
              <h3 className="font-luxury text-2xl font-bold text-[#E6D5B8] mb-3">
                {t.faqTitle}
              </h3>

              {t.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl bg-[#231F1C] border border-[#B89352]/25 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-[#FAF8F5]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D4B475] shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#E6D5B8]/80 leading-relaxed border-t border-[#B89352]/15 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}