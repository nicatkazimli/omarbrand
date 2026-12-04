import { useState } from "react";
import {
  ShoppingBag,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Layers,
  Award,
  Zap,
} from "lucide-react";
import { useRegion } from "../context/RegionContext";
import { useCart } from "../context/CartContext";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85";

const COLLECTION_ITEMS = [
  // Hissə 1: Streetwear Editorial
  {
    id: "col-101",
    section: 1,
    sku: "VRN-STR-01",
    category: "OUTERWEAR",
    names: {
      AZ: "Urban Zip Hoodie",
      TR: "Urban Fermuarlı Hoodie",
      EN: "Urban Zip Hoodie",
    },
    prices: { AZ: 195 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 8, TR: 10, EN: 6 },
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-102",
    section: 1,
    sku: "VRN-STR-02",
    category: "PANTS",
    names: {
      AZ: "Architectural Cargo Pant",
      TR: "Mimari Kargo Pantolon",
      EN: "Architectural Cargo Pant",
    },
    prices: { AZ: 175 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 12, TR: 7, EN: 9 },
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85",
  },
  // Hissə 2: Layers For The City
  {
    id: "col-201",
    section: 2,
    sku: "VRN-LYR-01",
    category: "HOODIES",
    names: {
      AZ: "Zero Zip Oversized Hoodie",
      TR: "Zero Zip Oversized Hoodie",
      EN: "Zero Zip Oversized Hoodie",
    },
    prices: { AZ: 210 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 6, TR: 9, EN: 5 },
    image:
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-202",
    section: 2,
    sku: "VRN-LYR-02",
    category: "T-SHIRTS",
    names: {
      AZ: "Raw Heavyweight Tee",
      TR: "Raw Heavyweight Tişört",
      EN: "Raw Heavyweight Tee",
    },
    prices: { AZ: 95 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 15, TR: 14, EN: 11 },
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-203",
    section: 2,
    sku: "VRN-LYR-03",
    category: "SWEATPANTS",
    names: {
      AZ: "Tailored Studio Sweatpant",
      TR: "Tailored Studio Eşofman Altı",
      EN: "Tailored Studio Sweatpant",
    },
    prices: { AZ: 155 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 9, TR: 8, EN: 7 },
    image:
      "https://images.unsplash.com/photo-1517438476312-105eb1c2d37e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-204",
    section: 2,
    sku: "VRN-LYR-04",
    category: "JACKETS",
    names: {
      AZ: "Monolith Block Jacket",
      TR: "Monolith Block Ceket",
      EN: "Monolith Block Jacket",
    },
    prices: { AZ: 285 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 5, TR: 6, EN: 4 },
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
  },
  // Hissə 3: The New Collection
  {
    id: "col-301",
    section: 3,
    sku: "VRN-NEW-01",
    category: "HOODIES",
    names: {
      AZ: "Obsidian Atelier Hoodie",
      TR: "Obsidian Atelier Hoodie",
      EN: "Obsidian Atelier Hoodie",
    },
    prices: { AZ: 220 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 7, TR: 8, EN: 6 },
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-302",
    section: 3,
    sku: "VRN-NEW-02",
    category: "PANTS",
    names: {
      AZ: "Sandstone Utility Cargo",
      TR: "Sandstone Utility Kargo",
      EN: "Sandstone Utility Cargo",
    },
    prices: { AZ: 185 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 10, TR: 5, EN: 8 },
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-303",
    section: 3,
    sku: "VRN-NEW-03",
    category: "T-SHIRTS",
    names: {
      AZ: "Forest Olive Studio Tee",
      TR: "Forest Olive Studio Tişört",
      EN: "Forest Olive Studio Tee",
    },
    prices: { AZ: 105 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 14, TR: 12, EN: 9 },
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85",
  },
  // Hissə 4: The New Era
  {
    id: "col-401",
    section: 4,
    sku: "VRN-ERA-01",
    category: "KNITWEAR",
    names: {
      AZ: "Distressed Noir Knit",
      TR: "Distressed Noir Triko",
      EN: "Distressed Noir Knit",
    },
    prices: { AZ: 240 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 4, TR: 6, EN: 5 },
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-402",
    section: 4,
    sku: "VRN-ERA-02",
    category: "DENIM",
    names: {
      AZ: "Vintage Wash Wide Denim",
      TR: "Vintage Wash Geniş Denim",
      EN: "Vintage Wash Wide Denim",
    },
    prices: { AZ: 215 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 7, TR: 7, EN: 6 },
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "col-403",
    section: 4,
    sku: "VRN-ERA-03",
    category: "BLAZERS",
    names: {
      AZ: "Structured Noir Blazer",
      TR: "Structured Noir Blazer",
      EN: "Structured Noir Blazer",
    },
    prices: { AZ: 340 },
    sizes: ["S", "M", "L", "XL"],
    stock: { AZ: 3, TR: 5, EN: 4 },
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
  },
];

function CollectionCard({ item, selectedSizes, onSelectSize, onAdd, addedId }) {
  const { region, formatPrice, currentRegion } = useRegion();
  const [imgSrc, setImgSrc] = useState(item.image);
  const chosenSize = selectedSizes[item.id] || "L";
  const isAdded = addedId === item.id;
  const stockCount = item.stock?.[region] ?? 0;

  return (
    <div className="verno-card group relative rounded-xl bg-gradient-to-b from-[#FAF8F5] to-[#F2EAE0] border border-[#B89352]/35 p-3.5 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_rgba(158,123,62,0.22)] overflow-hidden">
      {/* Şüa / Shimmer keçidi */}
      <span className="pointer-events-none verno-shimmer-sweep" />

      <div>
        <div className="relative aspect-[4/4.6] rounded-lg overflow-hidden bg-[#E5DEC9] mb-3 border border-[#B89352]/20">
          <img
            src={imgSrc}
            alt={item.names[region] || item.names.AZ}
            loading="lazy"
            onError={() => setImgSrc(FALLBACK_IMG)}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-xs bg-[#1A1715]/85 text-[#D4B475] text-[9px] font-bold tracking-[0.18em] uppercase">
            {item.category}
          </span>
          <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-xs bg-[#FAF8F5]/90 text-[#1A1715] text-[9px] font-semibold tracking-wider">
            {stockCount} {currentRegion.ui.units}
          </span>
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-luxury text-lg font-bold text-[#1A1715] leading-tight group-hover:text-[#9E7B3E] transition-colors">
            {item.names[region] || item.names.AZ}
          </h3>
          <span className="font-luxury text-lg font-bold text-[#9E7B3E] shrink-0">
            {formatPrice(item.prices)}
          </span>
        </div>
        <p className="text-[10px] tracking-[0.14em] uppercase text-[#6B5E52] mt-0.5">
          {item.sku}
        </p>
      </div>

      <div className="mt-3.5 pt-3 border-t border-[#B89352]/20 space-y-2.5">
        <div className="flex items-center justify-between gap-1">
          {item.sizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => onSelectSize(item.id, sz)}
              className={`flex-1 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                chosenSize === sz
                  ? "bg-[#1A1715] text-[#D4B475] shadow-xs"
                  : "bg-[#FAF8F5] text-[#4A423B] border border-[#B89352]/30 hover:border-[#9E7B3E]"
              }`}
            >
              {sz}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={stockCount <= 0}
          onClick={() => onAdd(item, chosenSize)}
          className={`w-full py-2.5 px-3 rounded-sm text-[10px] font-bold tracking-[0.18em] uppercase flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${
            isAdded
              ? "bg-emerald-800 text-white"
              : "bg-[#1A1715] text-[#FAF8F5] hover:bg-gradient-to-r hover:from-[#9E7B3E] hover:to-[#B89352] active:scale-[0.98]"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#D4B475]" />
              <span>OK • {chosenSize}</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5 text-[#D4B475]" />
              <span>{currentRegion.ui.addToBag}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function Collections() {
  const { region } = useRegion();
  const { addToCart, setIsCartOpen } = useCart();

  const [selectedSizes, setSelectedSizes] = useState({});
  const [addedId, setAddedId] = useState(null);

  const handleSelectSize = (id, size) => {
    setSelectedSizes((prev) => ({ ...prev, [id]: size }));
  };

  const handleAddToBag = (item, size) => {
    addToCart(item, size);
    setAddedId(item.id);
    setIsCartOpen(true);
    setTimeout(() => setAddedId(null), 1300);
  };

  const t = {
    AZ: {
      marqueeTop:
        "VERNO ATELIER • 2026 KOLLEKSİYA • BAKI • İSTANBUL • AVROPA • SAKİT LÜKS • SƏBƏTƏ ƏLAVƏ ET VƏ WHATSAPPLA RƏSMİLƏŞDİR •",
      s1Badge: "01 / KÜÇƏ & ATELIER",
      s1Title: "KÜÇƏLƏR ÜÇÜN YARADILIB",
      s1Sub:
        "Təmiz kəsimlər, funksional siluetlər və gündəlik zərif hərəkət üçün hazırlanmış kişi kolleksiyası.",
      s2Badge: "02 / LAYERS FOR THE CITY",
      s2Title: "ŞƏHƏR ÜÇÜN QATLAR",
      s2Sub:
        "Hər qatı bir-birini tamamlayan üst geyim, köynək və şalvar seçkisi.",
      marqueeMid:
        "NO LOGO LOUDNESS • PURE TEXTURE • MODERN SILHOUETTE • VERNO 2026 •",
      s3Badge: "03 / YENİ KOLLEKSİYA",
      s3Title: "YENİ KOLLEKSİYA",
      s3Sub: "Təzə üslublar. Eyni sakit lüks xətti.",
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
        "Seçilmiş siluetlər və xüsusi buraxılış kapsul parçaları — birbaşa səbətə əlavə edin.",
      neverBasic: "HEÇ VAXT SADE DEYİL",
    },
    TR: {
      marqueeTop:
        "VERNO ATELIER • 2026 KOLEKSİYON • İSTANBUL • BAKÜ • AVRUPA • SESSİZ LÜKS • SEPETE EKLE VE WHATSAPP İLE ONAYLA •",
      s1Badge: "01 / SOKAK & ATELIER",
      s1Title: "SOKAKLAR İÇİN TASARLANDI",
      s1Sub:
        "Temiz kesimler, işlevsel formlar ve günlük akıcı hareket için özel erkek seçkisi.",
      s2Badge: "02 / LAYERS FOR THE CITY",
      s2Title: "ŞEHİR İÇİN KATMANLAR",
      s2Sub:
        "Her katmanı birbirini tamamlayan hoodie, tişört ve pantolon seçkisi.",
      marqueeMid:
        "PURE TEXTURE • MODERN SILHOUETTE • VERNO ATELIER 2026 •",
      s3Badge: "03 / YENİ KOLEKSİYON",
      s3Title: "YENİ KOLEKSİYON",
      s3Sub: "Taze stiller. Aynı seçkin ruh.",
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
        "Sınırlı üretim kapsül parçalar ve keskin siluetler — hemen sepete ekle.",
      neverBasic: "ASLA SIRADAN DEĞİL",
    },
    EN: {
      marqueeTop:
        "VERNO ATELIER • 2026 COLLECTION • BAKU • ISTANBUL • EUROPE • QUIET LUXURY • ADD TO BAG & ORDER VIA WHATSAPP •",
      s1Badge: "01 / STREET & ATELIER",
      s1Title: "BUILT FOR THE STREETS",
      s1Sub:
        "Clean designs, functional cuts, and effortless silhouettes crafted for everyday movement.",
      s2Badge: "02 / LAYERS FOR THE CITY",
      s2Title: "LAYERS FOR THE CITY",
      s2Sub:
        "Layered hoodies, heavy tees, and tailored bottoms designed to work in harmony.",
      marqueeMid:
        "PURE TEXTURE • ARCHITECTURAL FIT • VERNO 2026 •",
      s3Badge: "03 / THE NEW COLLECTION",
      s3Title: "THE NEW COLLECTION",
      s3Sub: "Fresh styles. Same quiet luxury vibe.",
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
        "A new chapter of elevated essentials and statement silhouettes — add straight to bag.",
      neverBasic: "NEVER BASIC",
    },
  }[region] || {
    marqueeTop: "VERNO ATELIER • 2026 COLLECTION • QUIET LUXURY •",
    s1Badge: "01 / COLLECTION",
    s1Title: "BUILT FOR THE STREETS",
    s1Sub: "Clean designs, functional cuts, made for everyday movement.",
    s2Badge: "02 / LAYERS FOR THE CITY",
    s2Title: "LAYERS FOR THE CITY",
    s2Sub: "Layered essentials.",
    marqueeMid: "PURE TEXTURE • VERNO 2026 •",
    s3Badge: "03 / NEW COLLECTION",
    s3Title: "THE NEW COLLECTION",
    s3Sub: "Fresh styles. Same vibe.",
    comfortLabel: "COMFORT MEETS STYLE",
    pillars: [],
    s4Badge: "04 / LIMITED RELEASE",
    s4Title: "THE NEW ERA",
    s4Sub: "Elevated essentials.",
    neverBasic: "NEVER BASIC",
  };

  const sec1Items = COLLECTION_ITEMS.filter((i) => i.section === 1);
  const sec2Items = COLLECTION_ITEMS.filter((i) => i.section === 2);
  const sec3Items = COLLECTION_ITEMS.filter((i) => i.section === 3);
  const sec4Items = COLLECTION_ITEMS.filter((i) => i.section === 4);

  return (
    <div className="bg-[#FAF8F5] text-[#1A1715] overflow-x-clip">
      {/* CSS Animasiyalar */}
      <style>{`
        @keyframes vernoMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes vernoFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes vernoSway {
          0%, 100% { transform: rotate(-1.4deg) translateY(0px); }
          50% { transform: rotate(1.4deg) translateY(-6px); }
        }
        @keyframes vernoShimmerSweep {
          0% { left: -120%; opacity: 0; }
          30% { opacity: 0.55; }
          100% { left: 140%; opacity: 0; }
        }
        .verno-marquee-track {
          display: flex;
          width: max-content;
          animation: vernoMarquee 24s linear infinite;
        }
        .verno-marquee-track:hover {
          animation-play-state: paused;
        }
        .verno-float-slow {
          animation: vernoFloat 5.2s ease-in-out infinite;
        }
        .verno-sway {
          transform-origin: top center;
          animation: vernoSway 4.6s ease-in-out infinite;
        }
        .verno-shimmer-sweep {
          position: absolute;
          top: 0;
          width: 55%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(212, 180, 117, 0.22),
            transparent
          );
          pointer-events: none;
          z-index: 20;
        }
        .verno-card:hover .verno-shimmer-sweep {
          animation: vernoShimmerSweep 0.95s ease forwards;
        }
      `}</style>

      {/* =====================================================================
          1-Cİ HİSSƏ: BUILT FOR THE STREETS (Editorial Hero + Səbətə Əlavə Et)
         ===================================================================== */}
      <section className="relative bg-gradient-to-br from-[#F3EFE8] via-[#ECE6DC] to-[#E2D8C7] border-b border-[#B89352]/30">
        {/* Sürüşən üst lüks zolaq */}
        <div className="bg-[#1A1715] text-[#E6D5B8] py-2 border-b border-[#B89352]/30 overflow-hidden">
          <div className="verno-marquee-track text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase">
            <span className="px-4">{t.marqueeTop}</span>
            <span className="px-4">{t.marqueeTop}</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#B89352]/40 text-[10px] font-bold tracking-[0.2em] uppercase text-[#8C6B32]">
                <Sparkles className="w-3 h-3 text-[#9E7B3E]" />
                {t.s1Badge}
              </span>
              <h1 className="font-luxury text-4xl sm:text-6xl font-bold leading-[1.02] tracking-tight text-[#1A1715]">
                {t.s1Title}
              </h1>
              <p className="text-sm text-[#4A423B] leading-relaxed max-w-md">
                {t.s1Sub}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-5 items-end">
              <div className="rounded-xl overflow-hidden aspect-[3/4] bg-[#DFD7C8] border border-[#B89352]/30 shadow-md verno-float-slow">
                <img
                  src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85"
                  alt="Street Look Left"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div
                className="rounded-xl overflow-hidden aspect-[3/4.4] bg-[#DFD7C8] border-2 border-[#B89352]/50 shadow-xl verno-float-slow"
                style={{ animationDelay: "1.1s" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85"
                  alt="Street Look Center"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div
                className="rounded-xl overflow-hidden aspect-[3/4] bg-[#DFD7C8] border border-[#B89352]/30 shadow-md verno-float-slow"
                style={{ animationDelay: "2.2s" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=85"
                  alt="Street Look Right"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* 1-ci hissənin səbətə əlavə edilə bilən geyimləri */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sec1Items.map((item) => (
              <CollectionCard
                key={item.id}
                item={item}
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
          2-Cİ HİSSƏ: LAYERS FOR THE CITY (Minimal Drop Grid + Marquee)
         ===================================================================== */}
      <section className="py-14 sm:py-18 bg-[#FAF8F5] border-b border-[#B89352]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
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
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full bg-[#EFE6D8] border border-[#B89352]/40 text-[#8C6B32] self-start">
              [ DROP 02 • 2026 ]
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sec2Items.map((item) => (
              <CollectionCard
                key={item.id}
                item={item}
                selectedSizes={selectedSizes}
                onSelectSize={handleSelectSize}
                onAdd={handleAddToBag}
                addedId={addedId}
              />
            ))}
          </div>

          {/* 2-ci hissənin axan mətn zolağı */}
          <div className="mt-10 py-3 border-y border-[#B89352]/35 bg-[#F4EDE2] overflow-hidden">
            <div className="verno-marquee-track text-[11px] font-bold tracking-[0.26em] uppercase text-[#1A1715]">
              <span className="px-6">{t.marqueeMid}</span>
              <span className="px-6">{t.marqueeMid}</span>
              <span className="px-6">{t.marqueeMid}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3-CÜ HİSSƏ: THE NEW COLLECTION (Asılqan Vitrin + 4 Keyfiyyət Sütunu)
         ===================================================================== */}
      <section className="py-14 sm:py-18 bg-gradient-to-b from-[#F4EFE6] to-[#FAF8F5] border-b border-[#B89352]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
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

          {/* Asılqan çubuğu effekti */}
          <div className="relative pt-4 mb-8">
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#8C6B32] via-[#D4B475] to-[#1A1715] shadow-sm mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sec3Items.map((item, idx) => (
                <div
                  key={item.id}
                  className="verno-sway"
                  style={{ animationDelay: `${idx * 0.7}s` }}
                >
                  <CollectionCard
                    item={item}
                    selectedSizes={selectedSizes}
                    onSelectSize={handleSelectSize}
                    onAdd={handleAddToBag}
                    addedId={addedId}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 3-cü hissənin alt "Comfort Meets Style" + 4 sütun zolağı */}
          <div className="mt-12 rounded-2xl bg-[#FAF8F5] border border-[#B89352]/35 p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-3 border-l-2 border-[#9E7B3E] pl-4">
                <p className="font-luxury text-lg font-bold tracking-wider uppercase text-[#1A1715] leading-snug">
                  {t.comfortLabel}
                </p>
              </div>

              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {t.pillars.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={p.label}
                      className="flex flex-col items-center text-center p-3 rounded-xl bg-[#F4EDE2]/70 border border-[#B89352]/20 hover:border-[#9E7B3E] transition-colors"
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
          4-CÜ HİSSƏ: THE NEW ERA (Limited Release + Səbətə Əlavə Et)
         ===================================================================== */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#1A1715] via-[#231F1C] to-[#1A1715] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#B89352]/30 mb-10">
            <div>
              <span className="inline-block px-3 py-1 rounded-xs bg-[#D4B475]/15 border border-[#D4B475]/40 text-[10px] font-bold tracking-[0.22em] uppercase text-[#D4B475] mb-2">
                {t.s4Badge}
              </span>
              <h2 className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white">
                {t.s4Title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#E6D5B8]/80 max-w-md leading-relaxed">
              {t.s4Sub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sec4Items.map((item) => (
              <CollectionCard
                key={item.id}
                item={item}
                selectedSizes={selectedSizes}
                onSelectSize={handleSelectSize}
                onAdd={handleAddToBag}
                addedId={addedId}
              />
            ))}
          </div>

          {/* Alt "NEVER BASIC" blok */}
          <div className="mt-12 pt-6 border-t border-[#B89352]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-luxury text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-[#D4B475]">
              {t.neverBasic}
            </span>
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#E6D5B8]/80">
              VERNO MENSWEAR • 2026 <ArrowRight className="w-4 h-4 text-[#D4B475]" />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}