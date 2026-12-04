import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Award,
  Compass,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { useRegion } from "../context/RegionContext";

export default function About() {
  const { region } = useRegion();
  const [selectedMarket, setSelectedMarket] = useState("AZ");
  const [stats, setStats] = useState({ markets: 0, standards: 0, support: 0 });

  useEffect(() => {
    let step = 0;
    const total = 32;
    const timer = setInterval(() => {
      step += 1;
      const p = Math.min(step / total, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setStats({
        markets: Math.round(3 * ease),
        standards: Math.round(100 * ease),
        support: Math.round(24 * ease),
      });
      if (step >= total) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, []);

  const t = {
    AZ: {
      eyebrow: "OMAR BRAND • KORPORATİV PROFİL & VİZYON",
      heroTitle1: "Sakit Lüksün",
      heroAccent: "Regional Lideri",
      heroTitle2: "OMAR BRAND.",
      heroDesc:
        "Azərbaycan, Türkiyə və Avropa bazarlarını vahid keyfiyyət, etibar və müasir estetika standartında birləşdirən beynəlxalq brend ekosistemi.",
      sealText: "OMAR BRAND • BAKU • ISTANBUL • EUROPE •",
      stat1: "Əsas Bazar Regionu",
      stat2: "Keyfiyyət & Orijinallıq",
      stat3: "Saat VIP Müştəri Xətti",
      storyTag: "01 / BREND HAQQINDA",
      storyTitle: "Biz Kimik və Nəyi Təmsil Edirik?",
      storyP1:
        "OMAR BRAND müasir iş və gündəlik həyat mədəniyyətində səs-küydən uzaq, uzunömürlü və xarakterli dəyər yaratmaq məqsədilə təsis edilib.",
      storyP2:
        "Fəaliyyətimizin mərkəzində düzgün tədarük zənciri, şəffaf xidmət modeli və hər bir müştəriyə fərdi yanaşma dayanır. Brendimiz regional sərhədləri aşaraq Bakı, İstanbul və Avropa arasında körpü rolunu oynayır.",
      pillars: [
        {
          icon: Award,
          title: "Yüksək Standart",
          desc: "Hər bir mərhələdə beynəlxalq keyfiyyət nəzarəti və seçilmiş tərəfdaşlıq şəbəkəsi.",
        },
        {
          icon: Globe2,
          title: "3 Bazar İnteqrasiyası",
          desc: "Azərbaycan, Türkiyə və Avropa bazarlarında vahid sistem və operativ logistika.",
        },
        {
          icon: ShieldCheck,
          title: "Uzunmüddətli Etibar",
          desc: "Müştəri məmnuniyyətini birdəfəlik satışdan üstün tutan şəffaf brend mədəniyyəti.",
        },
      ],
      marketsTag: "02 / BEYNƏLXALQ FƏALİYYƏT",
      marketsTitle: "3 Strateji Bazar, Vahid İdarəetmə",
      marketsHint: "Bazar üzrə ətraflı məlumat üçün regionu seçin:",
      markets: {
        AZ: {
          code: "AZ",
          name: "Azərbaycan Bazarı",
          hub: "Bakı Mərkəzi Ofis & Anbar",
          currency: "AZN (₼)",
          headline: "Yerli Bazarda Sürətli Çatdırılma və Birbaşa Xidmət",
          desc: "Bakı və regionlar üzrə operativ logistika, yerli anbar ehtiyatı və birbaşa WhatsApp konsyerj dəstəyi ilə müştərilərimizə fasiləsiz xidmət göstəririk.",
          points: [
            "Bakı mərkəzi anbarından operativ çatdırılma",
            "Yerli bazara uyğunlaşdırılmış qiymət və xidmət siyasəti",
            "Birbaşa Azərbaycan dəstək xətti (+994 51 356 28 38)",
          ],
        },
        TR: {
          code: "TR",
          name: "Türkiyə Bazarı",
          hub: "İstanbul Regional Mərkəz",
          currency: "TRY (₺)",
          headline: "İstanbul İstehsal & Tədarük Gücü ilə Regional Genişlənmə",
          desc: "Türkiyənin tekstil və logistika infrastrukturundan yararlanaraq həm yerli müştərilərə, həm də qonşu bazarlara yüksək sürət və standart təqdim edirik.",
          points: [
            "İstanbul deposundan sürətli göndəriş və nəzarət",
            "Güclü tədarük və istehsal tərəfdaşlıq şəbəkəsi",
            "Birbaşa Türkiyə dəstək xətti (+90 509 998 201)",
          ],
        },
        EU: {
          code: "EU",
          name: "Avropa Bazarı",
          hub: "Avropa Tədarük & Beynəlxalq Hub",
          currency: "EUR (€)",
          headline: "Avropa Keyfiyyət Standartları və Qlobal Brend Vizyonu",
          desc: "Avropa bazarında müasir dizayn yanaşması, sertifikatlaşdırılmış keyfiyyət meyarları və beynəlxalq çatdırılma imkanları ilə brendimizin qlobal mövqeyini gücləndiririk.",
          points: [
            "Avropa standartlarına uyğun keyfiyyət və sənədləşmə",
            "Beynəlxalq müştərilər üçün çoxvalyutalı sistem",
            "Qlobal tərəfdaşlıq və korporativ əməkdaşlıq açıqlığı",
          ],
        },
      },
      roadmapTag: "03 / İNKİŞAF YOLUMUZ",
      roadmapTitle: "Brendin Strateji Mərhələləri",
      roadmap: [
        {
          step: "MƏRHƏLƏ I",
          title: "Təməl və Brend Konsepsiyası",
          desc: "OMAR BRAND kimliyinin formalaşdırılması, keyfiyyət meyarlarının və vizual dilin müəyyən edilməsi.",
        },
        {
          step: "MƏRHƏLƏ II",
          title: "Azərbaycan & Türkiyə Şəbəkəsi",
          desc: "Bakı və İstanbul mərkəzlərinin qurulması, ikitərəfli logistika və birbaşa müştəri xidmətinin işə salınması.",
        },
        {
          step: "MƏRHƏLƏ III",
          title: "Avropa İnteqrasiyası və Rəqəmsal Ekosistem",
          desc: "Çoxvalyutalı beynəlxalq platformanın istifadəyə verilməsi və Avropa bazarında mövqelənmə.",
        },
      ],
      ctaTitle: "OMAR BRAND ilə Əməkdaşlıq və ya Sualınız Var?",
      ctaDesc:
        "Komandamız həm fərdi müştərilər, həm də korporativ tərəfdaşlar üçün hər zaman açıqdır.",
      ctaBtn: "BİZİMLƏ ƏLAQƏ",
    },
    TR: {
      eyebrow: "OMAR BRAND • KURUMSAL PROFİL & VİZYON",
      heroTitle1: "Sessiz Lüksün",
      heroAccent: "Bölgesel Lideri",
      heroTitle2: "OMAR BRAND.",
      heroDesc:
        "Azerbaycan, Türkiye ve Avrupa pazarlarını ortak kalite, güven ve modern estetik standardında buluşturan uluslararası marka ekosistemi.",
      sealText: "OMAR BRAND • BAKU • ISTANBUL • EUROPE •",
      stat1: "Ana Pazar Bölgesi",
      stat2: "Kalite & Orijinallik",
      stat3: "Saat VIP Müşteri Hattı",
      storyTag: "01 / MARKA HAKKINDA",
      storyTitle: "Biz Kimiz ve Neyi Temsil Ediyoruz?",
      storyP1:
        "OMAR BRAND modern iş ve günlük yaşam kültüründe gösterişten uzak, uzun ömürlü ve karakterli değer üretmek amacıyla kurulmuştur.",
      storyP2:
        "Faaliyetlerimizin merkezinde güçlü tedarik zinciri, şeffaf hizmet modeli ve her müşteriye özel yaklaşım yer alır. Markamız Bakü, İstanbul ve Avrupa arasında stratejik bir köprü kurar.",
      pillars: [
        {
          icon: Award,
          title: "Yüksek Standart",
          desc: "Her aşamada uluslararası kalite kontrolü ve seçkin iş ortaklığı ağı.",
        },
        {
          icon: Globe2,
          title: "3 Pazar Entegrasyonu",
          desc: "Azerbaycan, Türkiye ve Avrupa pazarlarında tek merkezli sistem ve hızlı lojistik.",
        },
        {
          icon: ShieldCheck,
          title: "Uzun Vadeli Güven",
          desc: "Müşteri memnuniyetini tek seferlik satışın üzerinde tutan şeffaf marka kültürü.",
        },
      ],
      marketsTag: "02 / ULUSLARARASI FAALİYET",
      marketsTitle: "3 Stratejik Pazar, Tek Yönetim",
      marketsHint: "Pazar detaylarını incelemek için bölge seçin:",
      markets: {
        AZ: {
          code: "AZ",
          name: "Azerbaycan Pazarı",
          hub: "Bakü Merkez Ofis & Depo",
          currency: "AZN (₼)",
          headline: "Yerel Pazarda Hızlı Teslimat ve Doğrudan Hizmet",
          desc: "Bakü ve bölgelerde hızlı lojistik, yerel depo stoğu ve doğrudan WhatsApp destek hattı ile kesintisiz hizmet sunuyoruz.",
          points: [
            "Bakü merkez deposundan hızlı teslimat",
            "Yerel pazara uyumlu fiyat ve hizmet politikası",
            "Doğrudan Azerbaycan destek hattı (+994 51 356 28 38)",
          ],
        },
        TR: {
          code: "TR",
          name: "Türkiye Pazarı",
          hub: "İstanbul Bölge Merkezi",
          currency: "TRY (₺)",
          headline: "İstanbul Üretim & Tedarik Gücüyle Bölgesel Büyüme",
          desc: "Türkiye'nin güçlü üretim ve lojistik altyapısıyla hem yerel müşterilere hem de bölge pazarlarına yüksek hız ve standart sunuyoruz.",
          points: [
            "İstanbul deposundan hızlı gönderim ve kalite kontrol",
            "Güçlü tedarik ve üretim iş ortaklığı ağı",
            "Doğrudan Türkiye destek hattı (+90 509 998 201)",
          ],
        },
        EU: {
          code: "EU",
          name: "Avrupa Pazarı",
          hub: "Avrupa Tedarik & Uluslararası Hub",
          currency: "EUR (€)",
          headline: "Avrupa Kalite Standartları ve Küresel Marka Vizyonu",
          desc: "Avrupa pazarında çağdaş tasarım yaklaşımı, yüksek kalite kriterleri ve uluslararası teslimat ağı ile küresel konumumuzu güçlendiriyoruz.",
          points: [
            "Avrupa standartlarına uygun kalite ve süreç yönetimi",
            "Uluslararası müşteriler için çoklu para birimi altyapısı",
            "Küresel iş birliklerine açık kurumsal yapı",
          ],
        },
      },
      roadmapTag: "03 / GELİŞİM YOLUMUZ",
      roadmapTitle: "Markanın Stratejik Aşamaları",
      roadmap: [
        {
          step: "AŞAMA I",
          title: "Temel ve Marka Kimliği",
          desc: "OMAR BRAND vizyonunun oluşturulması, kalite kriterlerinin ve kurumsal dilin belirlenmesi.",
        },
        {
          step: "AŞAMA II",
          title: "Azerbaycan & Türkiye Ağı",
          desc: "Bakü ve İstanbul merkezlerinin kurulması, çift yönlü lojistik ve doğrudan müşteri hattının devreye alınması.",
        },
        {
          step: "AŞAMA III",
          title: "Avrupa Entegrasyonu ve Dijital Ekosistem",
          desc: "Çoklu para birimli uluslararası platformun yayına alınması ve Avrupa pazarında konumlanma.",
        },
      ],
      ctaTitle: "OMAR BRAND ile İş Birliği veya Sorunuz mu Var?",
      ctaDesc:
        "Ekibimiz hem bireysel müşteriler hem de kurumsal iş ortakları için her zaman hazırdır.",
      ctaBtn: "İLETİŞİME GEÇ",
    },
    EN: {
      eyebrow: "OMAR BRAND • CORPORATE PROFILE & VISION",
      heroTitle1: "Regional Voice of",
      heroAccent: "Quiet Luxury",
      heroTitle2: "OMAR BRAND.",
      heroDesc:
        "An international brand ecosystem uniting Azerbaijan, Turkey, and Europe under one standard of trust, craftsmanship, and modern restraint.",
      sealText: "OMAR BRAND • BAKU • ISTANBUL • EUROPE •",
      stat1: "Core Market Regions",
      stat2: "Quality & Authenticity",
      stat3: "Hour VIP Concierge",
      storyTag: "01 / ABOUT THE BRAND",
      storyTitle: "Who We Are & What We Stand For",
      storyP1:
        "OMAR BRAND was founded to build enduring, character-driven value free from unnecessary noise—anchored in substance, discipline, and refined aesthetics.",
      storyP2:
        "At the core of our operations are reliable supply chains, transparent service standards, and personal attention to every client across Baku, Istanbul, and Europe.",
      pillars: [
        {
          icon: Award,
          title: "Uncompromising Standard",
          desc: "Strict quality assurance and curated partnerships at every operational stage.",
        },
        {
          icon: Globe2,
          title: "3-Market Integration",
          desc: "Unified infrastructure and responsive logistics across Azerbaijan, Turkey, and Europe.",
        },
        {
          icon: ShieldCheck,
          title: "Enduring Trust",
          desc: "A transparent brand culture that values long-term relationships over one-off transactions.",
        },
      ],
      marketsTag: "02 / INTERNATIONAL PRESENCE",
      marketsTitle: "3 Strategic Markets, One Standard",
      marketsHint: "Select a region to explore market operations:",
      markets: {
        AZ: {
          code: "AZ",
          name: "Azerbaijan Market",
          hub: "Baku Headquarters & Hub",
          currency: "AZN (₼)",
          headline: "Direct Regional Fulfillment & Local Concierge",
          desc: "Serving Baku and surrounding regions with dedicated local inventory, rapid dispatch, and direct WhatsApp client support.",
          points: [
            "Fast dispatch from the Baku central hub",
            "Localized pricing and client service tailored to Azerbaijan",
            "Direct Azerbaijan line (+994 51 356 28 38)",
          ],
        },
        TR: {
          code: "TR",
          name: "Turkey Market",
          hub: "Istanbul Regional Hub",
          currency: "TRY (₺)",
          headline: "Regional Scale Backed by Istanbul Production Strength",
          desc: "Leveraging Turkey's premier textile and logistics infrastructure to deliver speed and precision both domestically and across borders.",
          points: [
            "Rapid fulfillment and inspection from Istanbul",
            "Established sourcing and manufacturing partnerships",
            "Direct Turkey line (+90 509 998 201)",
          ],
        },
        EU: {
          code: "EU",
          name: "European Market",
          hub: "European Sourcing & Global Hub",
          currency: "EUR (€)",
          headline: "European Quality Benchmarks & Global Brand Vision",
          desc: "Strengthening our international footprint with contemporary design discipline, certified quality standards, and cross-border reach.",
          points: [
            "European-aligned quality assurance and standards",
            "Multi-currency digital infrastructure for global clients",
            "Open framework for international brand partnerships",
          ],
        },
      },
      roadmapTag: "03 / OUR TRAJECTORY",
      roadmapTitle: "Strategic Milestones",
      roadmap: [
        {
          step: "PHASE I",
          title: "Foundation & Brand Identity",
          desc: "Establishing the OMAR BRAND ethos, quality benchmarks, and architectural visual language.",
        },
        {
          step: "PHASE II",
          title: "Azerbaijan & Turkey Network",
          desc: "Launching Baku and Istanbul hubs with two-way logistics and direct client concierge lines.",
        },
        {
          step: "PHASE III",
          title: "European Integration & Digital Ecosystem",
          desc: "Deploying a multi-currency regional platform and expanding presence across Europe.",
        },
      ],
      ctaTitle: "Have a Question or Partnership Inquiry?",
      ctaDesc:
        "Our team is available for both private clients and corporate collaborations across all three regions.",
      ctaBtn: "GET IN TOUCH",
    },
  }[region] || {
    eyebrow: "OMAR BRAND • CORPORATE PROFILE",
    heroTitle1: "Regional Voice of",
    heroAccent: "Quiet Luxury",
    heroTitle2: "OMAR BRAND.",
    heroDesc: "Uniting Azerbaijan, Turkey, and Europe.",
    sealText: "OMAR BRAND • BAKU • ISTANBUL • EUROPE •",
    stat1: "Core Regions",
    stat2: "Quality Standard",
    stat3: "Hour Concierge",
    storyTag: "01 / ABOUT",
    storyTitle: "Who We Are",
    storyP1: "OMAR BRAND.",
    storyP2: "Baku • Istanbul • Europe.",
    pillars: [],
    marketsTag: "02 / MARKETS",
    marketsTitle: "3 Strategic Markets",
    marketsHint: "Select a region:",
    markets: {},
    roadmapTag: "03 / MILESTONES",
    roadmapTitle: "Strategic Milestones",
    roadmap: [],
    ctaTitle: "Contact OMAR BRAND",
    ctaDesc: "Reach out to our team.",
    ctaBtn: "CONTACT",
  };

  const activeMarket = t.markets[selectedMarket] || t.markets.AZ;

  return (
    <div className="bg-[#FAF8F5] text-[#1A1715] overflow-x-clip">
      <style>{`
        @keyframes omarSpinSeal {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes omarAuraFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.45; }
          50% { transform: translate(-18px, 14px) scale(1.12); opacity: 0.78; }
        }
        @keyframes omarGoldFlow {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes omarFadeSlide {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes omarBorderGlow {
          0%, 100% { border-color: rgba(184, 147, 82, 0.35); }
          50% { border-color: rgba(212, 180, 117, 0.85); }
        }
        .omar-spin {
          animation: omarSpinSeal 24s linear infinite;
        }
        .omar-aura {
          animation: omarAuraFloat 8s ease-in-out infinite;
        }
        .omar-gold-shimmer {
          background: linear-gradient(
            90deg,
            #8C6B32 0%,
            #D4B475 28%,
            #FFF4D8 50%,
            #B89352 74%,
            #8C6B32 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: omarGoldFlow 5.5s linear infinite;
        }
        .omar-panel-enter {
          animation: omarFadeSlide 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .omar-glow-box {
          animation: omarBorderGlow 4.5s ease-in-out infinite;
        }
        .omar-hover-lift {
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.35s ease;
        }
        .omar-hover-lift:hover {
          transform: translateY(-7px);
          box-shadow: 0 22px 48px rgba(158, 123, 62, 0.2);
        }
      `}</style>

      {/* =====================================================================
          1. MEMARİ HERO BLOKU (Şəkilsiz, sırf tipografiya, aura və fırlanan möhür)
         ===================================================================== */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-8 border-b border-[#B89352]/30 bg-gradient-to-br from-[#FAF8F5] via-[#F3ECE0] to-[#E7DCC8]">
        {/* İncə memari tor xətləri */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(184,147,82,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,147,82,0.18) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="pointer-events-none omar-aura absolute -top-24 right-10 w-80 h-80 sm:w-[460px] sm:h-[460px] rounded-full bg-[#D4B475]/25 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6 omar-panel-enter">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF8F5]/90 border border-[#B89352]/45 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#8C6B32]">
                  {t.eyebrow}
                </span>
              </div>

              <h1 className="font-luxury text-4xl sm:text-6xl lg:text-[68px] font-bold leading-[1.04] tracking-tight text-[#1A1715]">
                {t.heroTitle1}{" "}
                <span className="italic omar-gold-shimmer">{t.heroAccent}</span>
                <span className="block mt-1">{t.heroTitle2}</span>
              </h1>

              <p className="text-sm sm:text-lg text-[#4A423B] leading-relaxed max-w-2xl border-l-2 border-[#B89352] pl-4">
                {t.heroDesc}
              </p>

              {/* 3 Əsas Göstərici */}
              <div className="grid grid-cols-3 gap-4 pt-3 max-w-xl">
                <div className="p-4 rounded-xl bg-[#FAF8F5]/85 border border-[#B89352]/30">
                  <p className="font-luxury text-2xl sm:text-4xl font-bold text-[#9E7B3E]">
                    0{stats.markets}
                  </p>
                  <p className="text-[11px] text-[#5A5046] mt-0.5">{t.stat1}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF8F5]/85 border border-[#B89352]/30">
                  <p className="font-luxury text-2xl sm:text-4xl font-bold text-[#1A1715]">
                    {stats.standards}%
                  </p>
                  <p className="text-[11px] text-[#5A5046] mt-0.5">{t.stat2}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF8F5]/85 border border-[#B89352]/30">
                  <p className="font-luxury text-2xl sm:text-4xl font-bold text-[#1A1715]">
                    {stats.support}/7
                  </p>
                  <p className="text-[11px] text-[#5A5046] mt-0.5">{t.stat3}</p>
                </div>
              </div>
            </div>

            {/* Sağ: Fırlanan Qızılı Brend Möhürü + Monogram Kartı */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <div className="omar-glow-box relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-[#1A1715] border-2 border-[#B89352]/50 shadow-[0_25px_60px_rgba(26,23,21,0.22)] flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-60 h-60 sm:w-64 sm:h-64 omar-spin">
                  <defs>
                    <path
                      id="omarBrandSeal"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    fill="#D4B475"
                    fontSize="7.4"
                    fontWeight="700"
                    letterSpacing="2.3"
                  >
                    <textPath href="#omarBrandSeal">{t.sealText}</textPath>
                  </text>
                </svg>

                <div className="absolute inset-14 rounded-full border border-[#B89352]/35 bg-[#231F1C] flex flex-col items-center justify-center text-center px-3">
                  <span className="font-luxury text-2xl sm:text-3xl font-bold tracking-[0.18em] text-[#FAF8F5]">
                    OMAR
                  </span>
                  <span className="text-[9px] tracking-[0.32em] uppercase text-[#D4B475] mt-0.5">
                    BRAND • 2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. BREND HAQQINDA & 3 DƏYƏR SÜTUNU
         ===================================================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#B89352]/25">
          <div className="lg:col-span-5 space-y-2">
            <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
              {t.storyTag}
            </span>
            <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#1A1715] leading-tight">
              {t.storyTitle}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#4A423B] leading-relaxed">
            <p>{t.storyP1}</p>
            <p>{t.storyP2}</p>
          </div>
        </div>

        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="omar-hover-lift p-7 rounded-2xl bg-gradient-to-b from-[#FAF8F5] to-[#F3ECE0] border border-[#B89352]/35"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1A1715] text-[#D4B475] flex items-center justify-center mb-5 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-luxury text-2xl font-bold text-[#1A1715] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A5046] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          3. İNTERAKTİV 3 BAZAR PANELİ (AZƏRBAYCAN • TÜRKİYƏ • AVROPA)
         ===================================================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-8 bg-[#1A1715] text-[#FAF8F5] border-y border-[#B89352]/35">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#D4B475]">
                {t.marketsTag}
              </span>
              <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-white mt-1">
                {t.marketsTitle}
              </h2>
            </div>
            <p className="text-xs text-[#E6D5B8]/75">{t.marketsHint}</p>
          </div>

          {/* Region Seçim Düymələri */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
            {["AZ", "TR", "EU"].map((code) => {
              const m = t.markets[code];
              if (!m) return null;
              const active = selectedMarket === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSelectedMarket(code)}
                  className={`p-4 sm:p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#9E7B3E] to-[#B89352] text-white border-[#D4B475] shadow-lg scale-[1.01]"
                      : "bg-[#231F1C] text-[#E6D5B8] border-[#B89352]/30 hover:border-[#D4B475]/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-85">
                      {m.currency}
                    </span>
                    <Building2 className="w-4 h-4 opacity-80" />
                  </div>
                  <p className="font-luxury text-lg sm:text-2xl font-bold mt-1">
                    {m.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Seçilmiş Bazarın Ətraflı Kartı */}
          {activeMarket && (
            <div
              key={activeMarket.code}
              className="omar-panel-enter rounded-2xl bg-[#231F1C] border border-[#B89352]/40 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4B475]/15 border border-[#D4B475]/40 text-[11px] font-bold tracking-[0.16em] uppercase text-[#D4B475]">
                  <Compass className="w-3.5 h-3.5" />
                  {activeMarket.hub}
                </span>

                <h3 className="font-luxury text-2xl sm:text-4xl font-bold text-white leading-snug">
                  {activeMarket.headline}
                </h3>

                <p className="text-xs sm:text-base text-[#E6D5B8]/85 leading-relaxed">
                  {activeMarket.desc}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#1A1715] border border-[#B89352]/30 p-5 sm:p-6 space-y-3.5">
                {activeMarket.points.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#FAF8F5]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4B475] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          4. BREND İNKİŞAF MƏRHƏLƏLƏRİ (ROADMAP) & ƏLAQƏ BLOKU
         ===================================================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
            {t.roadmapTag}
          </span>
          <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#1A1715] mt-1">
            {t.roadmapTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {t.roadmap.map((item) => (
            <div
              key={item.step}
              className="omar-hover-lift p-7 rounded-2xl bg-[#FAF8F5] border border-[#B89352]/35 relative overflow-hidden"
            >
              <span className="inline-block px-3 py-1 rounded-xs bg-[#1A1715] text-[#D4B475] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
                {item.step}
              </span>
              <h3 className="font-luxury text-2xl font-bold text-[#1A1715] mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5046] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Alt Korporativ CTA Zolağı */}
        <div className="rounded-2xl bg-gradient-to-r from-[#F3ECE0] via-[#EFE6D6] to-[#F3ECE0] border border-[#B89352]/40 p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-[#1A1715]">
              {t.ctaTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#5A5046]">{t.ctaDesc}</p>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#1A1715] text-[#FAF8F5] text-xs font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-[#9E7B3E] transition-colors shrink-0 shadow-md"
          >
            <span>{t.ctaBtn}</span>
            <ArrowRight className="w-4 h-4 text-[#D4B475]" />
          </Link>
        </div>
      </section>
    </div>
  );
}