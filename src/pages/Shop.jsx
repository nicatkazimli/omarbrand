import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  Warehouse,
  Sparkles,
  CheckCircle2,
  Search,
  X,
  MessageCircle,
} from "lucide-react";
import { products } from "../data/products";
import { useRegion } from "../context/RegionContext";
import ProductCard from "../components/ui/ProductCard";

const WHATSAPP_NUMBERS = {
  TR: "905825581815",
  AZ: "994513562838",
};

export default function Shop() {
  const { region, currentRegion } = useRegion();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCat = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState(urlCat);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setSelectedCategory(urlCat);
  }, [urlCat]);

  const categories = {
    AZ: [
      { id: "all", label: "HAMISI" },
      { id: "outerwear", label: "ÜST GEYİM" },
      { id: "shirts", label: "KÖYNƏKLƏR" },
      { id: "pants", label: "ŞALVARLAR" },
      { id: "shoes", label: "AYAQQABILAR" },
      { id: "accessories", label: "AKSESSUARLAR" },
    ],
    TR: [
      { id: "all", label: "TÜMÜ" },
      { id: "outerwear", label: "DIŞ GİYİM" },
      { id: "shirts", label: "GÖMLEKLER" },
      { id: "pants", label: "PANTALON" },
      { id: "shoes", label: "AYAKKABILAR" },
      { id: "accessories", label: "AKSESUARLAR" },
    ],
    EN: [
      { id: "all", label: "ALL MENSWEAR" },
      { id: "outerwear", label: "OUTERWEAR" },
      { id: "shirts", label: "SHIRTS" },
      { id: "pants", label: "PANTS" },
      { id: "shoes", label: "SHOES" },
      { id: "accessories", label: "ACCESSORIES" },
    ],
  };

  const pageText = {
    AZ: {
      badge: "KİŞİ ATELIER KATALOQU",
      titleStart: "Premium Kişi",
      titleAccent: "Mağazası",
      subtitle:
        "Seçilmiş regionun stokuna uyğun canlı qiymət və mövcudluq siyahısı.",
      onlyStockLabel: "Yalnız stokda olanlar",
      totalUnitsLabel: "Ümumi stok:",
      modelsLabel: "model göstərilir",
      emptyTitle: "Bu filtr üzrə məhsul tapılmadı",
      emptyReset: "Filtrləri sıfırla",
      searchPlaceholder: "Ad və ya SKU axtar...",
      waTurkey: "Whatsappla Rəsmiləşdir • Türkiyə",
      waTurkeyBadge: "Kapıda öde",
      waAzerbaijan: "Whatsappla Rəsmiləşdir • Azərbaycan",
      waAzerbaijanBadge: "Qapıda ödə",
      waMsgTR: "Salam, OMAR BRAND kataloqundan (Türkiyə xətti) sifariş vermək istəyirəm.",
      waMsgAZ: "Salam, OMAR BRAND kataloqundan (Azərbaycan xətti) sifariş vermək istəyirəm.",
    },
    TR: {
      badge: "ERKEK ATELIER KATALOĞU",
      titleStart: "Premium Erkek",
      titleAccent: "Mağazası",
      subtitle:
        "Seçili bölgenin stoğuna göre canlı fiyat ve stok durumu.",
      onlyStockLabel: "Sadece stoktakiler",
      totalUnitsLabel: "Toplam stok:",
      modelsLabel: "model listeleniyor",
      emptyTitle: "Bu filtreye uygun ürün bulunamadı",
      emptyReset: "Filtreleri sıfırla",
      searchPlaceholder: "Model veya SKU ara...",
      waTurkey: "WhatsApp ile Onayla • Türkiye",
      waTurkeyBadge: "Kapıda öde",
      waAzerbaijan: "WhatsApp ile Onayla • Azerbaycan",
      waAzerbaijanBadge: "Qapıda ödə",
      waMsgTR: "Merhaba, OMAR BRAND kataloğundan (Türkiye hattı) sipariş vermek istiyorum.",
      waMsgAZ: "Merhaba, OMAR BRAND kataloğundan (Azerbaycan hattı) sipariş vermek istiyorum.",
    },
    EN: {
      badge: "MENSWEAR ATELIER CATALOG",
      titleStart: "Premium Men's",
      titleAccent: "Store",
      subtitle:
        "Live regional stock, availability, and tailored menswear essentials.",
      onlyStockLabel: "In stock only",
      totalUnitsLabel: "Total stock:",
      modelsLabel: "styles shown",
      emptyTitle: "No menswear items match this filter",
      emptyReset: "Reset filters",
      searchPlaceholder: "Search style or SKU...",
      waTurkey: "Order via WhatsApp • Turkey",
      waTurkeyBadge: "Cash on delivery",
      waAzerbaijan: "Order via WhatsApp • Azerbaijan",
      waAzerbaijanBadge: "Cash on delivery",
      waMsgTR: "Hello, I would like to place an order from OMAR BRAND (Turkey line).",
      waMsgAZ: "Hello, I would like to place an order from OMAR BRAND (Azerbaijan line).",
    },
  };

  const t = pageText[region] || pageText.AZ;
  const catList = categories[region] || categories.AZ;

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    if (catId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const handleWhatsAppCheckout = (targetCountry) => {
    const phone = WHATSAPP_NUMBERS[targetCountry];
    const message = targetCountry === "TR" ? t.waMsgTR : t.waMsgAZ;
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (item.category === "collections") return false;
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesStock =
        !onlyInStock || (item.stock?.[region] ?? 0) > 0;

      if (!q) return matchesCat && matchesStock;

      const nameMatch =
        item.names?.AZ?.toLowerCase().includes(q) ||
        item.names?.TR?.toLowerCase().includes(q) ||
        item.names?.EN?.toLowerCase().includes(q);
      const skuMatch = item.sku?.toLowerCase().includes(q);

      return matchesCat && matchesStock && (nameMatch || skuMatch);
    });
  }, [selectedCategory, onlyInStock, region, searchQuery]);

  const totalStockUnits = useMemo(() => {
    return products
      .filter((item) => item.category !== "collections")
      .reduce((sum, item) => sum + (item.stock?.[region] ?? 0), 0);
  }, [region]);

  const hasActiveFilters =
    selectedCategory !== "all" || onlyInStock || searchQuery.trim() !== "";

  return (
    <div className="min-h-screen overflow-x-clip bg-gradient-to-b from-[#FAF8F5] via-[#F4EDE2] to-[#FAF8F5] text-[#1A1715]">
      <style>{`
        @keyframes omarFadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes omarWindowSunDrift {
          0%, 100% {
            transform: skewX(-22deg) translate3d(0px, 0px, 0px);
            opacity: 0.72;
          }
          50% {
            transform: skewX(-18deg) translate3d(26px, 8px, 0px);
            opacity: 0.92;
          }
        }
        @keyframes omarWindowShadowDrift {
          0%, 100% {
            transform: skewX(-22deg) translate3d(0px, 0px, 0px);
            opacity: 0.24;
          }
          50% {
            transform: skewX(-18deg) translate3d(-18px, 6px, 0px);
            opacity: 0.34;
          }
        }
        .omar-fade-up {
          animation: omarFadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .omar-window-sunbeam {
          position: absolute;
          inset: -25% -15%;
          background: repeating-linear-gradient(
            90deg,
            rgba(255, 250, 238, 0.52) 0px,
            rgba(255, 250, 238, 0.52) 64px,
            rgba(26, 23, 21, 0.08) 64px,
            rgba(26, 23, 21, 0.08) 84px,
            rgba(255, 246, 224, 0.36) 84px,
            rgba(255, 246, 224, 0.36) 156px,
            rgba(26, 23, 21, 0.06) 156px,
            rgba(26, 23, 21, 0.06) 174px
          );
          filter: blur(8px);
          pointer-events: none;
          animation: omarWindowSunDrift 11s ease-in-out infinite;
        }
        .omar-window-shadow-cast {
          position: absolute;
          inset: -20% -10%;
          background: linear-gradient(
            125deg,
            rgba(26, 23, 21, 0.16) 0%,
            rgba(26, 23, 21, 0.04) 38%,
            transparent 65%,
            rgba(26, 23, 21, 0.12) 100%
          );
          filter: blur(14px);
          pointer-events: none;
          animation: omarWindowShadowDrift 11s ease-in-out infinite;
        }
        .omar-sunlit-text-box {
          box-shadow:
            14px 18px 34px rgba(26, 23, 21, 0.22),
            -6px -6px 20px rgba(255, 252, 245, 0.9),
            inset 0 1px 0 rgba(255, 255, 255, 0.88);
        }
        .omar-sunlit-heading {
          text-shadow:
            8px 12px 20px rgba(26, 23, 21, 0.2),
            -3px -3px 12px rgba(255, 252, 245, 0.8);
        }
        .omar-sunlit-card-shadow {
          box-shadow:
            12px 18px 32px rgba(26, 23, 21, 0.22),
            6px 10px 18px rgba(158, 123, 62, 0.16),
            -4px -4px 16px rgba(255, 250, 238, 0.78),
            0 0 0 1px rgba(184, 147, 82, 0.26);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .omar-sunlit-card-shadow:hover {
            transform: translateY(-4px);
            box-shadow:
              20px 28px 48px rgba(26, 23, 21, 0.3),
              10px 14px 24px rgba(158, 123, 62, 0.24),
              -6px -6px 22px rgba(255, 252, 245, 0.92),
              0 0 0 1px rgba(184, 147, 82, 0.42);
          }
        }

        /* Mobil, tablet və desktop üçün tam mərkəzləşdirilmiş, bərabər kart quruluşu */
        .omar-product-grid > div,
        .omar-product-grid > div > * {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .omar-product-grid .aspect-square,
        .omar-product-grid [class*="aspect-"] {
          width: 100% !important;
          height: 260px !important;
          min-height: 260px !important;
          max-height: 260px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          background-color: #F6F1E7 !important;
          overflow: hidden !important;
          flex-shrink: 0;
        }
        @media (min-width: 1024px) {
          .omar-product-grid .aspect-square,
          .omar-product-grid [class*="aspect-"] {
            height: 280px !important;
            min-height: 280px !important;
            max-height: 280px !important;
          }
        }
        .omar-product-grid img {
          display: block !important;
          width: auto !important;
          height: auto !important;
          max-width: 92% !important;
          max-height: 92% !important;
          margin: 0 auto !important;
          object-fit: contain !important;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (hover: hover) {
          .omar-product-grid > div:hover img {
            transform: scale(1.04);
          }
        }
        .omar-product-grid h3,
        .omar-product-grid [class*="title"] {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 3rem;
        }
        .omar-product-grid p {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .omar-product-grid > div > * > :last-child {
          margin-top: auto;
        }
        .omar-product-grid button.omar-cta-btn {
          width: 100%;
          min-height: 44px;
          white-space: nowrap;
        }
        .omar-product-grid [class*="gap-1.5"] {
          display: flex !important;
          flex-direction: row !important;
          flex-wrap: nowrap !important;
          align-items: center !important;
          width: auto !important;
          height: auto !important;
          overflow: visible !important;
        }
        .omar-product-grid [class*="gap-1.5"] > button {
          width: auto !important;
          min-width: 30px !important;
          height: 28px !important;
          min-height: 28px !important;
          padding: 0 8px !important;
          flex: 0 0 auto !important;
          white-space: nowrap !important;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* 1. Editorial Banner */}
      <section className="relative overflow-hidden border-b border-[#B89352]/30 bg-gradient-to-br from-[#FBF8F3] via-[#F2E8D8] to-[#E6D7BE] py-9 sm:py-15">
        <div className="omar-window-sunbeam" />
        <div className="omar-window-shadow-cast" />

        <div className="omar-fade-up relative z-10 max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="omar-sunlit-text-box rounded-2xl bg-[#FAF8F5]/80 backdrop-blur-xs border border-[#B89352]/30 p-5 sm:p-7 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#B89352]/45 text-[#8C6B32] text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase shadow-[6px_8px_18px_rgba(26,23,21,0.14)]">
                <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
                <span>{t.badge}</span>
              </div>
            </div>

            <h1 className="omar-sunlit-heading font-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#1A1715] tracking-tight leading-[1.06]">
              {t.titleStart}{" "}
              <span className="bg-gradient-to-r from-[#8C6B32] via-[#C5A059] to-[#9E7B3E] bg-clip-text text-transparent">
                {t.titleAccent}
              </span>
            </h1>

            <p className="mt-3 text-xs sm:text-sm md:text-base text-[#4A4137] max-w-xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Ümumi Stok Kartı */}
          <div className="omar-sunlit-card-shadow relative group bg-gradient-to-br from-[#1F1B18] via-[#1A1715] to-[#12100E] text-[#FAF8F5] px-5 py-4 rounded-2xl border border-[#B89352]/50 flex items-center gap-4 w-full sm:w-auto self-start lg:self-end overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#9E7B3E] via-[#C5A059] to-[#E6D5B8] flex items-center justify-center text-[#1A1715] shrink-0 shadow-[6px_8px_16px_rgba(0,0,0,0.45)]">
              <Warehouse className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4B475] font-semibold truncate">
                {currentRegion.flagText}
              </p>
              <p className="font-luxury text-lg sm:text-2xl font-bold mt-0.5 truncate">
                {t.totalUnitsLabel}{" "}
                <span className="text-[#E6D5B8]">
                  {totalStockUnits} {currentRegion.ui.units}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Filtr, Axtarış və Stok Paneli */}
      <section className="sticky top-14 sm:top-16 md:top-20 z-30 bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#B89352]/30 shadow-[0_10px_28px_rgba(26,23,21,0.14)]">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-8 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Kateqoriya Düymələri */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 xl:pb-0 no-scrollbar">
            <SlidersHorizontal className="w-4 h-4 text-[#9E7B3E] shrink-0 mr-1" />
            {catList.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-[#1A1715] text-[#D4B475] border border-[#B89352]/60 shadow-[6px_8px_18px_rgba(26,23,21,0.24)]"
                      : "bg-[#EFE7DA]/90 text-[#4A423B] border border-[#B89352]/30 hover:border-[#9E7B3E] hover:text-[#1A1715] hover:bg-[#FAF8F5]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Axtarış + Stok Keçiricisi + Model Sayı */}
          <div className="flex flex-wrap items-center justify-between xl:justify-end gap-2.5 sm:gap-3">
            <div className="relative flex-1 min-w-[150px] sm:flex-initial sm:w-52">
              <Search className="w-3.5 h-3.5 text-[#8C6B32] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-8 pr-7 py-2 rounded-full bg-[#F5EFE4] border border-[#B89352]/35 focus:border-[#9E7B3E] focus:bg-[#FAF8F5] focus:outline-none text-xs text-[#1A1715] placeholder:text-[#8A7E72] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A6E62] hover:text-[#1A1715] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyInStock((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wider whitespace-nowrap border transition-all duration-300 cursor-pointer ${
                onlyInStock
                  ? "bg-gradient-to-r from-[#9E7B3E] via-[#B89352] to-[#9E7B3E] text-white border-transparent shadow-[6px_8px_18px_rgba(158,123,62,0.34)]"
                  : "bg-[#FAF8F5] text-[#4A423B] border-[#B89352]/40 hover:border-[#9E7B3E]"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{t.onlyStockLabel}</span>
            </button>

            <span className="text-xs font-medium text-[#6B5E52] whitespace-nowrap">
              <strong className="text-[#1A1715] font-bold">
                {filteredProducts.length}
              </strong>{" "}
              {t.modelsLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Məhsul Grid Vitrini */}
      <section className="relative overflow-hidden max-w-7xl mx-auto px-3.5 sm:px-8 py-8 sm:py-14">
        <div className="omar-window-sunbeam opacity-50" />
        <div className="omar-window-shadow-cast opacity-60" />

        {filteredProducts.length === 0 ? (
          <div className="omar-fade-up omar-sunlit-card-shadow relative z-10 text-center py-16 px-4 rounded-2xl bg-[#F4EDE2]/95 border border-[#B89352]/35">
            <p className="omar-sunlit-heading font-luxury text-2xl sm:text-3xl font-bold text-[#1A1715] mb-5">
              {t.emptyTitle}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange("all");
                  setOnlyInStock(false);
                  setSearchQuery("");
                }}
                className="px-6 py-3 bg-[#1A1715] text-[#D4B475] text-xs font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-gradient-to-r hover:from-[#9E7B3E] hover:to-[#B89352] hover:text-white transition-all duration-300 cursor-pointer"
              >
                {t.emptyReset}
              </button>
            )}
          </div>
        ) : (
          <div
            key={`${selectedCategory}-${onlyInStock}-${region}`}
            className="omar-product-grid relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 items-stretch"
          >
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  animation: `omarFadeUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(
                    index * 35,
                    350
                  )}ms both`,
                }}
                className="omar-sunlit-card-shadow rounded-xl h-full flex flex-col bg-[#FAF8F5] min-w-0"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* Səbətə Əlavə Et / Vitrin Altı WhatsApp Sifariş Düymələri */}
        <div className="relative z-10 mt-10 sm:mt-14 pt-6 border-t border-[#B89352]/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <button
              type="button"
              onClick={() => handleWhatsAppCheckout("TR")}
              className="group relative w-full min-h-[60px] py-3 px-3.5 sm:px-4 bg-gradient-to-r from-[#1A1715] via-[#26211D] to-[#1A1715] text-[#FAF8F5] rounded-lg hover:from-[#9E7B3E] hover:via-[#B89352] hover:to-[#8C6B32] active:scale-[0.99] transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-2.5 shadow-[0_10px_24px_rgba(26,23,21,0.22)] cursor-pointer border border-[#D4B475]/55 overflow-hidden"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-md bg-[#D4B475]/15 border border-[#D4B475]/40 flex items-center justify-center shrink-0 group-hover:bg-white/15">
                  <MessageCircle className="w-4 h-4 text-[#E6D5B8] group-hover:text-white" />
                </span>
                <span className="flex flex-col items-start text-left min-w-0">
                  <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase leading-tight truncate w-full">
                    {t.waTurkey}
                  </span>
                  <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#D4B475] group-hover:text-white/95 mt-0.5">
                    {t.waTurkeyBadge}
                  </span>
                </span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-[#D4B475]/15 border border-[#D4B475]/35 text-[10px] text-[#E6D5B8] group-hover:bg-white/15 group-hover:text-white font-semibold tracking-wide whitespace-nowrap shrink-0 self-end sm:self-center">
                +90 (582) 558 18 15
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleWhatsAppCheckout("AZ")}
              className="group relative w-full min-h-[60px] py-3 px-3.5 sm:px-4 bg-gradient-to-r from-[#8C6B32] via-[#B89352] to-[#9E7B3E] text-white rounded-lg hover:from-[#1A1715] hover:via-[#26211D] hover:to-[#1A1715] active:scale-[0.99] transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-2.5 shadow-[0_10px_24px_rgba(158,123,62,0.28)] cursor-pointer border border-[#F3E2BE]/45 overflow-hidden"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-md bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </span>
                <span className="flex flex-col items-start text-left min-w-0">
                  <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase leading-tight truncate w-full">
                    {t.waAzerbaijan}
                  </span>
                  <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#FFF3D6] mt-0.5">
                    {t.waAzerbaijanBadge}
                  </span>
                </span>
              </span>
              <span className="px-2.5 py-1 rounded-md bg-black/20 border border-white/25 text-[10px] text-white font-semibold tracking-wide whitespace-nowrap shrink-0 self-end sm:self-center">
                0513562838
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}