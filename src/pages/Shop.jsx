import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  Warehouse,
  Sparkles,
  CheckCircle2,
  Search,
  X,
  Activity,
} from "lucide-react";
import { products } from "../data/products";
import { useRegion } from "../context/RegionContext";
import ProductCard from "../components/ui/ProductCard";

export default function Shop() {
  const { region, currentRegion, liveRates, ratesUpdatedAt } = useRegion();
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
      { id: "knitwear", label: "TRİKOTAJ" },
      { id: "hoodies", label: "HOODIE & SWEAT" },
      { id: "accessories", label: "AKSESSUARLAR" },
    ],
    TR: [
      { id: "all", label: "TÜMÜ" },
      { id: "outerwear", label: "DIŞ GİYİM" },
      { id: "knitwear", label: "TRİKO" },
      { id: "hoodies", label: "HOODIE & SWEAT" },
      { id: "accessories", label: "AKSESUARLAR" },
    ],
    EN: [
      { id: "all", label: "ALL MENSWEAR" },
      { id: "outerwear", label: "OUTERWEAR" },
      { id: "knitwear", label: "KNITWEAR" },
      { id: "hoodies", label: "HOODIES" },
      { id: "accessories", label: "ACCESSORIES" },
    ],
  };

  const pageText = {
    AZ: {
      badge: "KİŞİ ATELIER KATALOQU",
      titleStart: "Premium Kişi",
      titleAccent: "Kolleksiyası",
      subtitle:
        "Seçilmiş regionun anbar stokuna uyğun canlı qiymət və mövcudluq siyahısı.",
      onlyStockLabel: "Yalnız stokda olanlar",
      totalUnitsLabel: "Ümumi anbar stoku:",
      modelsLabel: "model göstərilir",
      emptyTitle: "Bu filtr üzrə məhsul tapılmadı",
      emptyReset: "Filtrləri sıfırla",
      searchPlaceholder: "Ad və ya SKU axtar...",
      liveRateLabel: "Canlı kurs",
    },
    TR: {
      badge: "ERKEK ATELIER KATALOĞU",
      titleStart: "Premium Erkek",
      titleAccent: "Koleksiyonu",
      subtitle:
        "Seçili bölgenin depo stoğuna göre canlı fiyat ve stok durumu.",
      onlyStockLabel: "Sadece stoktakiler",
      totalUnitsLabel: "Toplam depo stoğu:",
      modelsLabel: "model listeleniyor",
      emptyTitle: "Bu filtreye uygun ürün bulunamadı",
      emptyReset: "Filtreleri sıfırla",
      searchPlaceholder: "Model veya SKU ara...",
      liveRateLabel: "Canlı kur",
    },
    EN: {
      badge: "MENSWEAR ATELIER CATALOG",
      titleStart: "Curated Men's",
      titleAccent: "Wardrobe",
      subtitle:
        "Live regional inventory, hub availability, and tailored menswear essentials.",
      onlyStockLabel: "In stock only",
      totalUnitsLabel: "Total hub stock:",
      modelsLabel: "styles shown",
      emptyTitle: "No menswear items match this filter",
      emptyReset: "Reset filters",
      searchPlaceholder: "Search style or SKU...",
      liveRateLabel: "Live FX",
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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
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

  const totalWarehouseUnits = useMemo(() => {
    return products.reduce((sum, item) => sum + (item.stock?.[region] ?? 0), 0);
  }, [region]);

  const rateSummary = useMemo(() => {
    if (region === "TR") {
      return `1 AZN = ${(liveRates?.TR ?? currentRegion.rate).toFixed(2)} ₺`;
    }
    if (region === "EN") {
      return `1 AZN = ${(liveRates?.EN ?? currentRegion.rate).toFixed(2)} €`;
    }
    return "1 AZN = 1.00 ₼";
  }, [region, liveRates, currentRegion.rate]);

  const hasActiveFilters =
    selectedCategory !== "all" || onlyInStock || searchQuery.trim() !== "";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF8F5] via-[#F4EDE2] to-[#FAF8F5] text-[#1A1715]">
      <style>{`
        @keyframes omarFadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes omarFloatGlow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.22;
          }
          50% {
            transform: scale(1.12);
            opacity: 0.36;
          }
        }
        .omar-fade-up {
          animation: omarFadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .omar-glow {
          animation: omarFloatGlow 8s ease-in-out infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* 1. Editorial Banner + Ambient Glow */}
      <section className="relative overflow-hidden border-b border-[#B89352]/25 bg-gradient-to-br from-[#FBF8F3] via-[#F2E8D8] to-[#E8DAC3]/70 py-11 sm:py-16">
        <div className="omar-glow pointer-events-none absolute -top-24 right-8 w-80 h-80 rounded-full bg-gradient-to-tr from-[#D4B475]/45 to-[#9E7B3E]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-[#B89352]/20 blur-3xl" />

        <div className="omar-fade-up relative max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5]/90 border border-[#B89352]/45 text-[#8C6B32] text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
                <span>{t.badge}</span>
              </div>

              <div
                title={ratesUpdatedAt || "FX sync"}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1715]/90 text-[#E6D5B8] border border-[#B89352]/35 text-[10px] sm:text-xs font-medium tracking-wider"
              >
                <Activity className="w-3 h-3 text-emerald-400 animate-pulse" />
                <span>
                  {t.liveRateLabel}:{" "}
                  <strong className="text-[#D4B475]">{rateSummary}</strong>
                </span>
              </div>
            </div>

            <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl font-bold text-[#1A1715] tracking-tight leading-[1.05]">
              {t.titleStart}{" "}
              <span className="italic bg-gradient-to-r from-[#8C6B32] via-[#C5A059] to-[#9E7B3E] bg-clip-text text-transparent">
                {t.titleAccent}
              </span>
            </h1>

            <p className="mt-3 text-xs sm:text-sm md:text-base text-[#5A5046] max-w-xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Aktiv Anbar İstatistik Kartı */}
          <div className="relative group bg-gradient-to-br from-[#1F1B18] via-[#1A1715] to-[#12100E] text-[#FAF8F5] px-5 py-4 rounded-2xl border border-[#B89352]/45 shadow-[0_14px_35px_rgba(26,23,21,0.18)] hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4 self-start lg:self-end overflow-hidden">
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-[#D4B475]/10 to-transparent" />
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#9E7B3E] via-[#C5A059] to-[#E6D5B8] flex items-center justify-center text-[#1A1715] shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
              <Warehouse className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4B475] font-semibold">
                {currentRegion.warehouseName}
              </p>
              <p className="font-luxury text-xl sm:text-2xl font-bold mt-0.5">
                {t.totalUnitsLabel}{" "}
                <span className="text-[#E6D5B8]">
                  {totalWarehouseUnits} {currentRegion.ui.units}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Filtr, Axtarış və Stok Paneli */}
      <section className="sticky top-16 md:top-[88px] z-30 bg-[#FAF8F5]/90 backdrop-blur-xl border-b border-[#B89352]/25 shadow-[0_6px_24px_rgba(26,23,21,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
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
                  className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-[#1A1715] text-[#D4B475] border border-[#B89352]/60 shadow-[0_6px_18px_rgba(26,23,21,0.18)] scale-[1.02]"
                      : "bg-[#EFE7DA]/85 text-[#4A423B] border border-[#B89352]/30 hover:border-[#9E7B3E] hover:text-[#1A1715] hover:bg-[#FAF8F5]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Axtarış + Stok Keçiricisi + Model Sayı */}
          <div className="flex flex-wrap items-center justify-between xl:justify-end gap-3">
            <div className="relative flex-1 sm:flex-initial min-w-[180px] sm:w-52">
              <Search className="w-3.5 h-3.5 text-[#8C6B32] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-8 pr-7 py-1.5 rounded-full bg-[#F5EFE4] border border-[#B89352]/35 focus:border-[#9E7B3E] focus:bg-[#FAF8F5] focus:outline-none text-xs text-[#1A1715] placeholder:text-[#8A7E72] transition-all"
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
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wider border transition-all duration-300 cursor-pointer ${
                onlyInStock
                  ? "bg-gradient-to-r from-[#9E7B3E] via-[#B89352] to-[#9E7B3E] text-white border-transparent shadow-[0_4px_14px_rgba(158,123,62,0.35)]"
                  : "bg-[#FAF8F5] text-[#4A423B] border-[#B89352]/40 hover:border-[#9E7B3E]"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.onlyStockLabel}</span>
            </button>

            <span className="text-xs font-medium text-[#6B5E52] pl-1">
              <strong className="text-[#1A1715] font-bold">
                {filteredProducts.length}
              </strong>{" "}
              {t.modelsLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Məhsul Grid Vitrini */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {filteredProducts.length === 0 ? (
          <div className="omar-fade-up text-center py-20 px-4 rounded-2xl bg-[#F4EDE2]/90 border border-[#B89352]/35 shadow-inner">
            <p className="font-luxury text-2xl sm:text-3xl font-bold text-[#1A1715] mb-5">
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
                className="px-6 py-3 bg-[#1A1715] text-[#D4B475] text-xs font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-gradient-to-r hover:from-[#9E7B3E] hover:to-[#B89352] hover:text-white transition-all duration-300 cursor-pointer shadow-sm"
              >
                {t.emptyReset}
              </button>
            )}
          </div>
        ) : (
          <div
            key={`${selectedCategory}-${onlyInStock}-${region}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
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
                className="h-full"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}