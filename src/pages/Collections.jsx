import { useEffect, useMemo, useRef, useState } from "react";
import {
  ShoppingBag,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Layers,
  Award,
  Zap,
  MessageCircle,
} from "lucide-react";
import { collectionProducts as products } from "../data/products";
import { useRegion } from "../context/RegionContext";
import { useCart } from "../context/CartContext";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85";

const WHATSAPP_NUMBERS = {
  TR: "905825581815",
  AZ: "994513562838",
};

function useScrollReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = root.querySelectorAll("[data-omar-reveal]");
    if (!targets.length) return;

    if (typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return containerRef;
}

function CollectionCard({
  item,
  selectedSizes,
  onSelectSize,
  onAdd,
  addedId,
  index = 0,
}) {
  const { region, formatPrice, getPrice, currentRegion } = useRegion();
  const [imgSrc, setImgSrc] = useState(item.image || FALLBACK_IMG);

  const hasSizes = Array.isArray(item.sizes) && item.sizes.length > 0;
  const hasPrice =
    item.prices &&
    (item.prices[region] != null || item.prices.AZ != null);

  const chosenSize = hasSizes
    ? selectedSizes[item.id] || item.sizes[Math.min(2, item.sizes.length - 1)]
    : null;

  const isAdded = addedId === item.id;
  const stockCount = item.stock?.[region] ?? item.stock?.AZ ?? 0;
  const title = item.names?.[region] || item.names?.AZ || `Collection #${item.id}`;
  const description =
    item.descriptions?.[region] || item.descriptions?.AZ || "";

  const handleDirectWhatsApp = (targetCountry) => {
    const phone = WHATSAPP_NUMBERS[targetCountry];
    const skuText = item.sku ? ` [${item.sku}]` : "";
    const sizeText = chosenSize || item.sizes?.[0] || "-";
    const priceVal = getPrice ? getPrice(item.prices) : "";
    const priceText = priceVal ? `${currentRegion.currency}${priceVal}` : "";

    const msg =
      targetCountry === "TR"
        ? `Merhaba, OMAR BRAND (Türkiye hattı) sipariş:\n• ${title}${skuText}\n• Beden: ${sizeText}\n• Fiyat: ${priceText}`
        : `Salam, OMAR BRAND (Azərbaycan xətti) sifariş:\n• ${title}${skuText}\n• Ölçü: ${sizeText}\n• Qiymət: ${priceText}`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const trTitle = region === "TR" ? "ŞİMDİ AL • TÜRKİYE" : "İNDİ AL • TÜRKİYƏ";
  const trBadge = region === "TR" ? "KAPIDA ÖDE" : "QAPIDA ÖDƏ";
  const azTitle =
    region === "TR" ? "ŞİMDİ AL • AZERBAYCAN" : "İNDİ AL • AZƏRBAYCAN";
  const azBadge = region === "TR" ? "KAPIDA ÖDE" : "QAPIDA ÖDƏ";

  return (
    <article
      data-omar-reveal
      style={{ transitionDelay: `${Math.min(index * 70, 280)}ms` }}
      className="omar-reveal omar-card group relative rounded-2xl bg-gradient-to-b from-[#FAF8F5] via-[#F6EFE4] to-[#EDE2D2] border border-[#B89352]/40 p-3.5 sm:p-4 flex flex-col justify-between min-w-0 transition-all duration-500 hover:-translate-y-2 hover:border-[#9E7B3E]/80 shadow-[12px_16px_32px_rgba(26,23,21,0.14),-6px_-6px_18px_rgba(255,252,245,0.85)] hover:shadow-[20px_28px_52px_rgba(158,123,62,0.28),8px_12px_22px_rgba(26,23,21,0.18)] overflow-hidden"
    >
      <span className="pointer-events-none omar-shimmer-sweep" />

      <div className="min-w-0">
        <div className="relative aspect-[4/4.6] rounded-xl overflow-hidden bg-[#E5DEC9] mb-3.5 border border-[#B89352]/25">
          <img
            src={imgSrc}
            alt={title}
            loading="lazy"
            onError={() => setImgSrc(FALLBACK_IMG)}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1715]/45 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#1A1715]/90 backdrop-blur-xs text-[#D4B475] text-[9px] font-bold tracking-[0.18em] uppercase border border-[#B89352]/35">
            {item.category || "COLLECTIONS"}
          </span>
          <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#FAF8F5]/95 text-[#1A1715] text-[9px] font-semibold tracking-wider shadow-xs">
            {stockCount} {currentRegion.ui.units}
          </span>
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-luxury text-lg sm:text-xl font-bold text-[#1A1715] leading-tight group-hover:text-[#9E7B3E] transition-colors line-clamp-2">
            {title}
          </h3>
          {hasPrice && (
            <span className="font-luxury text-lg font-bold text-[#9E7B3E] shrink-0">
              {formatPrice(item.prices)}
            </span>
          )}
        </div>

        <p className="text-[10px] tracking-[0.16em] uppercase text-[#6B5E52] mt-1">
          {item.sku}
        </p>

        {description && (
          <p className="text-xs text-[#4A423B] leading-relaxed mt-2 line-clamp-2 min-h-[2.4rem]">
            {description}
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#B89352]/25 space-y-2.5">
        {hasSizes && (
          <div className="flex items-center justify-between gap-1">
            {item.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => onSelectSize(item.id, sz)}
                className={`flex-1 py-1.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                  chosenSize === sz
                    ? "bg-[#1A1715] text-[#D4B475] shadow-xs"
                    : "bg-[#FAF8F5] text-[#4A423B] border border-[#B89352]/30 hover:border-[#9E7B3E]"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          disabled={stockCount <= 0}
          onClick={() => onAdd(item, chosenSize)}
          className={`w-full min-h-[44px] py-2.5 px-3 rounded-sm text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
            isAdded
              ? "bg-emerald-800 text-white shadow-md"
              : "bg-[#1A1715] text-[#FAF8F5] hover:bg-gradient-to-r hover:from-[#9E7B3E] hover:to-[#B89352] hover:shadow-[0_10px_24px_rgba(158,123,62,0.35)] active:scale-[0.98]"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#D4B475]" />
              <span>{chosenSize ? `OK • ${chosenSize}` : "OK"}</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5 text-[#D4B475]" />
              <span>{currentRegion.ui.addToBag}</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-1 gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => handleDirectWhatsApp("TR")}
            className="omar-wa-btn-tr w-full py-2.5 px-3 text-[#FAF8F5] rounded-lg active:scale-[0.98] transition-all duration-300 flex items-center justify-between gap-2 cursor-pointer border border-[#E6D5B8]/65"
          >
            <span className="relative z-10 flex items-center gap-2 min-w-0">
              <span className="omar-wa-icon-pulse w-7 h-7 rounded-md bg-[#D4B475]/20 border border-[#E6D5B8]/45 flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5 text-[#FFF4D6]" />
              </span>
              <span className="flex flex-col items-start text-left min-w-0">
                <span className="text-[10.5px] font-extrabold tracking-[0.14em] uppercase leading-tight truncate w-full text-white">
                  {trTitle}
                </span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#E6D5B8] mt-0.5">
                  {trBadge}
                </span>
              </span>
            </span>
            <span className="relative z-10 px-2 py-0.5 rounded bg-black/35 border border-[#E6D5B8]/35 text-[9px] text-[#FFF4D6] font-semibold whitespace-nowrap shrink-0">
              +90 (582) 558 18 15
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleDirectWhatsApp("AZ")}
            className="omar-wa-btn-az w-full py-2.5 px-3 text-white rounded-lg active:scale-[0.98] transition-all duration-300 flex items-center justify-between gap-2 cursor-pointer border border-[#FFF1CE]/60"
          >
            <span className="relative z-10 flex items-center gap-2 min-w-0">
              <span className="omar-wa-icon-pulse w-7 h-7 rounded-md bg-white/15 border border-white/35 flex items-center justify-center shrink-0">
                <MessageCircle className="w-3.5 h-3.5 text-white" />
              </span>
              <span className="flex flex-col items-start text-left min-w-0">
                <span className="text-[10.5px] font-extrabold tracking-[0.14em] uppercase leading-tight truncate w-full text-white">
                  {azTitle}
                </span>
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#FFF3D6] mt-0.5">
                  {azBadge}
                </span>
              </span>
            </span>
            <span className="relative z-10 px-2 py-0.5 rounded bg-black/30 border border-white/30 text-[9px] text-white font-semibold whitespace-nowrap shrink-0">
              0513562838
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Collections() {
  const { region } = useRegion();
  const { addToCart, setIsCartOpen } = useCart();
  const pageRef = useScrollReveal();

  const [selectedSizes, setSelectedSizes] = useState({});
  const [addedId, setAddedId] = useState(null);

  const collectionProducts = useMemo(() => {
    const items = products.filter((item) => item.category === "collections");
    return items.length > 0 ? items : products.slice(0, 18);
  }, []);

  const { sec1Items, sec2Items, sec3Items, sec4Items, heroImages } = useMemo(() => {
    const s1 = collectionProducts.slice(0, 4);
    const s2 = collectionProducts.slice(4, 8);
    const s3 = collectionProducts.slice(8, 14);
    const s4 = collectionProducts.slice(14, 18);

    const imgs = [
      collectionProducts[0]?.image || FALLBACK_IMG,
      collectionProducts[1]?.image || FALLBACK_IMG,
      collectionProducts[2]?.image || FALLBACK_IMG,
    ];

    return {
      sec1Items: s1,
      sec2Items: s2,
      sec3Items: s3,
      sec4Items: s4,
      heroImages: imgs,
    };
  }, [collectionProducts]);

  const handleSelectSize = (id, size) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  const handleAddToBag = (item, size) => {
    addToCart(item, size || undefined);
    setAddedId(item.id);
    setIsCartOpen(true);
    setTimeout(() => setAddedId(null), 1300);
  };

  const t = {
    AZ: {
      marqueeTop:
        "OMAR BRAND • 2026 KOLLEKSİYA • BAKI • İSTANBUL • AVROPA • SAKİT LÜKS • SƏBƏTƏ ƏLAVƏ ET VƏ WHATSAPPLA RƏSMİLƏŞDİR •",
      s1Badge: "01 / OMAR ATELIER",
      s1Title: "Bütöv Obraz, Sıfır Tərəddüd",
      s1Sub:
        "Bir-biri ilə uyğunlaşdırılmış geyim, köynək və ayaqqabı kombinasiyaları — gündəlik zərif hərəkət üçün.",
      s2Badge: "02 / LAYERS FOR THE CITY",
      s2Title: "ŞƏHƏR ÜÇÜN QATLAR",
      s2Sub:
        "Hər qatı bir-birini tamamlayan kapsul kolleksiya seçkisi.",
      marqueeMid:
        "NO LOGO LOUDNESS • PURE TEXTURE • MODERN SILHOUETTE • OMAR BRAND 2026 •",
      s3Badge: "03 / YENİ KOLLEKSİYA",
      s3Title: "YENİ KOLLEKSİYA",
      s3Sub: "Təzə kombinasiyalar. Eyni sakit lüks xətti.",
      comfortLabel: "KOMFORT STİLLƏ QOVUŞUR",
      pillars: [
        { icon: Award, label: "PREMİUM PARÇALAR" },
        { icon: ShieldCheck, label: "UZUNÖMÜRLÜ" },
        { icon: Layers, label: "MÜASİR KƏSİM" },
        { icon: Zap, label: "GÜNDƏLİK SEÇKİ" },
      ],
      s4Badge: "04 / LİMİTED RELEASE • 2026",
      s4Title: "YENİ DÖVR",
      s4Sub:
        "Seçilmiş kombinasiyalar və xüsusi buraxılış kolleksiya dəstləri — birbaşa səbətə əlavə edin.",
      neverBasic: "HEÇ VAXT SADƏ DEYİL",
    },
    TR: {
      marqueeTop:
        "OMAR BRAND • 2026 KOLEKSİYON • İSTANBUL • BAKÜ • AVRUPA • SESSİZ LÜKS • SEPETE EKLE VE WHATSAPP İLE ONAYLA •",
      s1Badge: "01 / OMAR ATELIER",
      s1Title: "Tam Kombin, Sıfır Tereddüt",
      s1Sub:
        "Birbiriyle uyumlu giyim, gömlek ve ayakkabı kombinasyonları — akıcı şehir hareketi için.",
      s2Badge: "02 / LAYERS FOR THE CITY",
      s2Title: "ŞEHİR İÇİN KATMANLAR",
      s2Sub:
        "Her katmanı birbirini tamamlayan kapsül koleksiyon seçkisi.",
      marqueeMid:
        "PURE TEXTURE • MODERN SILHOUETTE • OMAR BRAND 2026 •",
      s3Badge: "03 / YENİ KOLEKSİYON",
      s3Title: "YENİ KOLEKSİYON",
      s3Sub: "Taze kombinasyonlar. Aynı seçkin ruh.",
      comfortLabel: "KONFOR STİLLE BULUŞUYOR",
      pillars: [
        { icon: Award, label: "PREMİUM KUMAŞ" },
        { icon: ShieldCheck, label: "UZUN ÖMÜRLÜ" },
        { icon: Layers, label: "MODERN KALIP" },
        { icon: Zap, label: "GÜNLÜK SEÇKİ" },
      ],
      s4Badge: "04 / LİMİTED RELEASE • 2026",
      s4Title: "YENİ DÖNEM",
      s4Sub:
        "Sınırlı üretim koleksiyon setleri ve keskin siluetler — hemen sepete ekle.",
      neverBasic: "ASLA SIRADAN DEĞİL",
    },
    EN: {
      marqueeTop:
        "OMAR BRAND • 2026 COLLECTION • BAKU • ISTANBUL • EUROPE • QUIET LUXURY • ADD TO BAG & ORDER VIA WHATSAPP •",
      s1Badge: "01 / OMAR ATELIER",
      s1Title: "Complete Look, Zero Hesitation",
      s1Sub:
        "Coordinated clothing, shirt, and footwear combinations crafted for everyday movement.",
      s2Badge: "02 / LAYERS FOR THE CITY",
      s2Title: "LAYERS FOR THE CITY",
      s2Sub:
        "Curated capsule combinations designed to work in harmony.",
      marqueeMid:
        "PURE TEXTURE • ARCHITECTURAL FIT • OMAR BRAND 2026 •",
      s3Badge: "03 / THE NEW COLLECTION",
      s3Title: "THE NEW COLLECTION",
      s3Sub: "Fresh pairings. Same quiet luxury vibe.",
      comfortLabel: "COMFORT MEETS STYLE",
      pillars: [
        { icon: Award, label: "PREMIUM FABRICS" },
        { icon: ShieldCheck, label: "LONG LASTING" },
        { icon: Layers, label: "MODERN FIT" },
        { icon: Zap, label: "EVERYDAY ESSENTIALS" },
      ],
      s4Badge: "04 / LIMITED RELEASE • 2026",
      s4Title: "THE NEW ERA",
      s4Sub:
        "A new chapter of coordinated essentials and statement sets — add straight to bag.",
      neverBasic: "NEVER BASIC",
    },
  }[region] || {
    marqueeTop: "OMAR BRAND • 2026 COLLECTION • QUIET LUXURY •",
    s1Badge: "01 / COLLECTION",
    s1Title: "BUILT FOR THE STREETS",
    s1Sub: "Curated combinations for everyday movement.",
    s2Badge: "02 / LAYERS FOR THE CITY",
    s2Title: "LAYERS FOR THE CITY",
    s2Sub: "Layered essentials.",
    marqueeMid: "PURE TEXTURE • OMAR BRAND 2026 •",
    s3Badge: "03 / NEW COLLECTION",
    s3Title: "THE NEW COLLECTION",
    s3Sub: "Fresh pairings. Same vibe.",
    comfortLabel: "COMFORT MEETS STYLE",
    pillars: [],
    s4Badge: "04 / LIMITED RELEASE",
    s4Title: "THE NEW ERA",
    s4Sub: "Elevated sets.",
    neverBasic: "NEVER BASIC",
  };

  return (
    <div ref={pageRef} className="bg-[#FAF8F5] text-[#1A1715] overflow-x-clip">
      <style>{`
        @keyframes omarMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes omarFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes omarSway {
          0%, 100% { transform: rotate(-1.1deg) translateY(0px); }
          50% { transform: rotate(1.1deg) translateY(-5px); }
        }
        @keyframes omarShimmerSweep {
          0% { left: -120%; opacity: 0; }
          30% { opacity: 0.65; }
          100% { left: 140%; opacity: 0; }
        }
        @keyframes omarSunbeamDrift {
          0%, 100% { transform: skewX(-20deg) translate3d(0, 0, 0); opacity: 0.55; }
          50% { transform: skewX(-16deg) translate3d(28px, 8px, 0); opacity: 0.85; }
        }
        @keyframes omarWaWaveSweep {
          0% {
            transform: translateX(-145%) skewX(-24deg);
          }
          58%, 100% {
            transform: translateX(280%) skewX(-24deg);
          }
        }
        @keyframes omarWaPulseRing {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(212, 180, 117, 0.45);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(212, 180, 117, 0);
          }
        }
        .omar-wa-btn-tr {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #161311 0%, #2B231C 52%, #8C6B32 100%);
          box-shadow:
            0 10px 22px rgba(26, 23, 21, 0.24),
            inset 0 1px 0 rgba(255, 244, 214, 0.28);
        }
        .omar-wa-btn-az {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #7D5D28 0%, #B89352 48%, #1F1A16 100%);
          box-shadow:
            0 10px 22px rgba(158, 123, 62, 0.28),
            inset 0 1px 0 rgba(255, 250, 235, 0.42);
        }
        .omar-wa-btn-tr::before,
        .omar-wa-btn-az::before {
          content: "";
          position: absolute;
          top: -20%;
          left: 0;
          width: 48%;
          height: 140%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 248, 226, 0.16) 25%,
            rgba(255, 252, 240, 0.55) 50%,
            rgba(212, 180, 117, 0.22) 75%,
            transparent
          );
          animation: omarWaWaveSweep 3.1s cubic-bezier(0.22, 1, 0.36, 1) infinite;
          pointer-events: none;
        }
        .omar-wa-btn-az::before {
          animation-delay: 1.55s;
        }
        .omar-wa-btn-tr:hover,
        .omar-wa-btn-az:hover {
          transform: translateY(-1.5px);
          filter: brightness(1.08);
        }
        .omar-wa-icon-pulse {
          animation: omarWaPulseRing 2.4s ease-in-out infinite;
        }
        .omar-marquee-track {
          display: flex;
          width: max-content;
          animation: omarMarquee 26s linear infinite;
        }
        .omar-marquee-track:hover {
          animation-play-state: paused;
        }
        .omar-float-slow {
          animation: omarFloat 5.6s ease-in-out infinite;
        }
        .omar-sway {
          transform-origin: top center;
          animation: omarSway 5.2s ease-in-out infinite;
        }
        .omar-sunbeam {
          position: absolute;
          inset: -25% -15%;
          background: repeating-linear-gradient(
            90deg,
            rgba(255, 250, 238, 0.45) 0px,
            rgba(255, 250, 238, 0.45) 64px,
            rgba(184, 147, 82, 0.08) 64px,
            rgba(184, 147, 82, 0.08) 88px,
            rgba(255, 246, 224, 0.28) 88px,
            rgba(255, 246, 224, 0.28) 156px
          );
          filter: blur(10px);
          pointer-events: none;
          animation: omarSunbeamDrift 12s ease-in-out infinite;
        }
        .omar-shimmer-sweep {
          position: absolute;
          top: 0;
          width: 55%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(212, 180, 117, 0.28),
            transparent
          );
          pointer-events: none;
          z-index: 20;
        }
        .omar-card:hover .omar-shimmer-sweep {
          animation: omarShimmerSweep 0.95s ease forwards;
        }
        .omar-reveal {
          opacity: 0;
          transform: translateY(24px) scale(0.985);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .omar-reveal.is-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        @media (prefers-reduced-motion: reduce) {
          .omar-marquee-track,
          .omar-float-slow,
          .omar-sway,
          .omar-sunbeam {
            animation: none !important;
          }
          .omar-reveal {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          1-Cİ HİSSƏ: BUILT FOR THE STREETS (Editorial Hero + 4 Kolleksiya)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3EFE8] via-[#ECE6DC] to-[#E2D8C7] border-b border-[#B89352]/35">
        <div className="omar-sunbeam" />

        <div className="relative z-10 bg-[#1A1715] text-[#E6D5B8] py-2 border-b border-[#B89352]/30 overflow-hidden">
          <div className="omar-marquee-track text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase">
            <span className="px-4">{t.marqueeTop}</span>
            <span className="px-4">{t.marqueeTop}</span>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div data-omar-reveal className="omar-reveal lg:col-span-5 space-y-4 min-w-0">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF8F5] border border-[#B89352]/45 text-[10px] font-bold tracking-[0.2em] uppercase text-[#8C6B32] shadow-xs">
                <Sparkles className="w-3 h-3 text-[#9E7B3E]" />
                {t.s1Badge}
              </span>
              <h1 className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.03] tracking-tight text-[#1A1715]">
                {t.s1Title}
              </h1>
              <p className="text-sm text-[#4A423B] leading-relaxed max-w-md">
                {t.s1Sub}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-3 gap-2.5 sm:gap-5 items-end min-w-0">
              <div className="rounded-xl overflow-hidden aspect-[3/4] bg-[#DFD7C8] border border-[#B89352]/35 shadow-[12px_18px_32px_rgba(26,23,21,0.18)] omar-float-slow">
                <img
                  src={heroImages[0]}
                  alt="Collection Look 1"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div
                className="rounded-xl overflow-hidden aspect-[3/4.4] bg-[#DFD7C8] border-2 border-[#B89352]/60 shadow-[18px_24px_44px_rgba(26,23,21,0.24)] omar-float-slow"
                style={{ animationDelay: "1.1s" }}
              >
                <img
                  src={heroImages[1]}
                  alt="Collection Look 2"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div
                className="rounded-xl overflow-hidden aspect-[3/4] bg-[#DFD7C8] border border-[#B89352]/35 shadow-[12px_18px_32px_rgba(26,23,21,0.18)] omar-float-slow"
                style={{ animationDelay: "2.2s" }}
              >
                <img
                  src={heroImages[2]}
                  alt="Collection Look 3"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sec1Items.map((item, idx) => (
              <CollectionCard
                key={item.id}
                item={item}
                index={idx}
                selectedSizes={selectedSizes}
                onSelectSize={handleSelectSize}
                onAdd={handleAddToBag}
                addedId={addedId}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2-Cİ HİSSƏ: LAYERS FOR THE CITY (4 Kolleksiya + Marquee)
         ===================================================================== */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] border-b border-[#B89352]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div
            data-omar-reveal
            className="omar-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
          >
            <div>
              <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#9E7B3E]">
                {t.s2Badge}
              </span>
              <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#1A1715] mt-1">
                {t.s2Title}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5046] mt-1">
                {t.s2Sub}
              </p>
            </div>
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full bg-[#EFE6D8] border border-[#B89352]/40 text-[#8C6B32] self-start shadow-xs">
              [ DROP 02 • 2026 ]
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sec2Items.map((item, idx) => (
              <CollectionCard
                key={item.id}
                item={item}
                index={idx}
                selectedSizes={selectedSizes}
                onSelectSize={handleSelectSize}
                onAdd={handleAddToBag}
                addedId={addedId}
              />
            ))}
          </div>

          <div className="mt-10 py-3 border-y border-[#B89352]/35 bg-[#F4EDE2] overflow-hidden rounded-sm">
            <div className="omar-marquee-track text-[11px] font-bold tracking-[0.26em] uppercase text-[#1A1715]">
              <span className="px-6">{t.marqueeMid}</span>
              <span className="px-6">{t.marqueeMid}</span>
              <span className="px-6">{t.marqueeMid}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3-CÜ HİSSƏ: THE NEW COLLECTION (Asılqan Vitrin + 6 Kolleksiya)
         ===================================================================== */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F4EFE6] to-[#FAF8F5] border-b border-[#B89352]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div data-omar-reveal className="omar-reveal text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#9E7B3E]">
              {t.s3Badge}
            </span>
            <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-[#1A1715] mt-1">
              {t.s3Title}
            </h2>
            <p className="text-xs sm:text-sm tracking-[0.16em] uppercase text-[#5A5046] mt-2">
              {t.s3Sub}
            </p>
          </div>

          <div className="relative pt-3 mb-8">
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#8C6B32] via-[#D4B475] to-[#1A1715] shadow-sm mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sec3Items.map((item, idx) => (
                <div
                  key={item.id}
                  className="omar-sway min-w-0"
                  style={{ animationDelay: `${idx * 0.65}s` }}
                >
                  <CollectionCard
                    item={item}
                    index={idx}
                    selectedSizes={selectedSizes}
                    onSelectSize={handleSelectSize}
                    onAdd={handleAddToBag}
                    addedId={addedId}
                  />
                </div>
              ))}
            </div>
          </div>

          <div
            data-omar-reveal
            className="omar-reveal mt-12 rounded-2xl bg-[#FAF8F5] border border-[#B89352]/40 p-6 sm:p-8 shadow-[14px_20px_36px_rgba(26,23,21,0.12)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-3 border-l-2 border-[#9E7B3E] pl-4">
                <p className="font-luxury text-lg font-bold tracking-wider uppercase text-[#1A1715] leading-snug">
                  {t.comfortLabel}
                </p>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                {t.pillars.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.label}
                      className="flex flex-col items-center text-center p-3.5 rounded-xl bg-[#F4EDE2]/80 border border-[#B89352]/25 hover:border-[#9E7B3E] hover:-translate-y-1 transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 text-[#9E7B3E] mb-2" />
                      <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#1A1715]">
                        {p.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4-CÜ HİSSƏ: THE NEW ERA (Limited Release + 4 Kolleksiya)
         ===================================================================== */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#1A1715] via-[#231F1C] to-[#1A1715] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div
            data-omar-reveal
            className="omar-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#B89352]/30 mb-10"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-xs bg-[#D4B475]/15 border border-[#D4B475]/40 text-[10px] font-bold tracking-[0.22em] uppercase text-[#D4B475] mb-2">
                {t.s4Badge}
              </span>
              <h2 className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white">
                {t.s4Title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#E6D5B8]/85 max-w-md leading-relaxed">
              {t.s4Sub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sec4Items.map((item, idx) => (
              <CollectionCard
                key={item.id}
                item={item}
                index={idx}
                selectedSizes={selectedSizes}
                onSelectSize={handleSelectSize}
                onAdd={handleAddToBag}
                addedId={addedId}
              />
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-[#B89352]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-luxury text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-[#D4B475]">
              {t.neverBasic}
            </span>
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#E6D5B8]/80">
              OMAR BRAND MENSWEAR • 2026{" "}
              <ArrowRight className="w-4 h-4 text-[#D4B475]" />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}