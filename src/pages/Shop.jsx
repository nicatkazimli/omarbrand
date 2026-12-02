import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Warehouse, Sparkles, CheckCircle2 } from "lucide-react";
import { products } from "../data/products";
import { useRegion } from "../context/RegionContext";
import ProductCard from "../components/ui/ProductCard";

export default function Shop() {
  const { region, currentRegion } = useRegion();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [onlyInStock, setOnlyInStock] = useState(false);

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
    return products.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesStock =
        !onlyInStock || (item.stock?.[region] ?? 0) > 0;
      return matchesCat && matchesStock;
    });
  }, [selectedCategory, onlyInStock, region]);

  // Seçilmiş regionun anbarındakı ümumi geyim sayı
  const totalWarehouseUnits = useMemo(() => {
    return products.reduce((sum, item) => sum + (item.stock?.[region] ?? 0), 0);
  }, [region]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF8F5] via-[#F4EDE2] to-[#FAF8F5]">
      
      {/* 1. Lüks Səhifə Başlığı (Editorial Banner) */}
      <section className="relative overflow-hidden border-b border-[#B89352]/25 bg-gradient-to-r from-[#F6F0E6] via-[#EFE5D4] to-[#F6F0E6] py-10 sm:py-16">
        <div className="pointer-events-none absolute -top-20 right-10 w-72 h-72 rounded-full bg-[#D4B475]/20 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5]/85 border border-[#B89352]/40 text-[#8C6B32] text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
              <span>{t.badge}</span>
            </div>

            <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl font-bold text-[#1A1715] tracking-tight">
              {t.titleStart}{" "}
              <span className="italic gold-shimmer">{t.titleAccent}</span>
            </h1>

            <p className="mt-3 text-xs sm:text-sm md:text-base text-[#5A5046] max-w-xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Aktiv Anbar İstatistik Kartı */}
          <div className="bg-[#1A1715] text-[#FAF8F5] px-5 py-4 rounded-xl border border-[#B89352]/45 shadow-lg flex items-center gap-4 self-start lg:self-end">
            <div className="w-11 h-11 rounded-lg bg-gradient-to-tr from-[#9E7B3E] to-[#D4B475] flex items-center justify-center text-[#1A1715] shrink-0">
              <Warehouse className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.18em] uppercase text-[#D4B475] font-semibold">
                {currentRegion.warehouseName}
              </p>
              <p className="font-luxury text-xl sm:text-2xl font-bold">
                {t.totalUnitsLabel}{" "}
                <span className="text-[#E6D5B8]">
                  {totalWarehouseUnits} {currentRegion.ui.units}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filtr və Stok İdarə Paneli (Həm Mobil, həm Desktop üçün rahat) */}
      <section className="sticky top-16 md:top-[88px] z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#B89352]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Kateqoriya Düymələri (Mobildə üfüqi sürüşdürülə bilir) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            <SlidersHorizontal className="w-4 h-4 text-[#9E7B3E] shrink-0 mr-1" />
            {catList.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#1A1715] text-[#D4B475] border border-[#1A1715] shadow-xs"
                      : "bg-[#EFE7DA] text-[#4A423B] border border-[#B89352]/30 hover:border-[#9E7B3E] hover:text-[#1A1715]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sağ tərəf: Yalnız Stokda Olanlar Keçiricisi + Say */}
          <div className="flex items-center justify-between md:justify-end gap-4">
            <button
              type="button"
              onClick={() => setOnlyInStock(!onlyInStock)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wider border transition-all cursor-pointer ${
                onlyInStock
                  ? "bg-gradient-to-r from-[#9E7B3E] to-[#B89352] text-white border-transparent shadow-xs"
                  : "bg-[#FAF8F5] text-[#4A423B] border-[#B89352]/40 hover:border-[#9E7B3E]"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t.onlyStockLabel}</span>
            </button>

            <span className="text-xs font-medium text-[#6B5E52]">
              <strong className="text-[#1A1715]">{filteredProducts.length}</strong>{" "}
              {t.modelsLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Məhsul Grid Vitrini */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 px-4 rounded-2xl bg-[#F4EDE2] border border-[#B89352]/30">
            <p className="font-luxury text-2xl sm:text-3xl font-bold text-[#1A1715] mb-4">
              {t.emptyTitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setOnlyInStock(false);
              }}
              className="px-6 py-3 bg-[#1A1715] text-[#D4B475] text-xs font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-[#9E7B3E] hover:text-white transition-colors cursor-pointer"
            >
              {t.emptyReset}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}