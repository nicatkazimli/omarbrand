import { createContext, useContext, useState } from "react";

const RegionContext = createContext();

const REGION_CONFIG = {
  AZ: {
    code: "AZ",
    lang: "az",
    label: "Azərbaycan",
    shortLabel: "AZ",
    currency: "₼",
    currencyCode: "AZN",
    warehouseName: "Bakı Stok Anbarı",
    flagText: "AZ • ₼",
    ui: {
      announcement: "Ödənişsiz Ekspress Çatdırılma • Kişi Yeni Mövsüm Atelyesi",
      heroBadge: "YENİ MÖVSÜM • KİŞİ ATELIER 2026",
      heroTitleTop: "ZƏRİF KİŞİ",
      heroTitleAccent: "SİLUETİ",
      heroTitleBottom: "YÜKSƏK DƏRZİLİK",
      heroDesc:
        "Müasir kişi üslubu üçün italyan kəsimli üst geyimlər, ağır qramajlı trikotaj və seçilmiş parçaların qızıl balansı.",
      shopNow: "İNDİ ALIŞ-VERİŞ ET",
      exploreCollections: "KOLLEKSİYALARI KƏŞF ET",
      inStockPrefix: "Stokda var:",
      lowStock: "Son ədədlər:",
      outOfStock: "Bu anbarda bitib",
      otherWarehouses: "Digər stoklarda mövcuddur:",
      addToBag: "SƏBƏTƏ ƏLAVƏ ET",
      units: "ədəd",
    },
  },
  TR: {
    code: "TR",
    lang: "tr",
    label: "Türkiye",
    shortLabel: "TR",
    currency: "₺",
    currencyCode: "TRY",
    warehouseName: "İstanbul Stok Deposu",
    flagText: "TR • ₺",
    ui: {
      announcement: "Ücretsiz Ekspres Kargo • Erkek Yeni Sezon Atelier",
      heroBadge: "YENİ SEZON • ERKEK ATELIER 2026",
      heroTitleTop: "MODERN ERKEK",
      heroTitleAccent: "TERZİLİĞİ",
      heroTitleBottom: "SEÇKİN PARÇALAR",
      heroDesc:
        "Modern erkek stili için ince işçilikli dış giyim, ağır gramajlı triko ve zamansız siluetlerin altın dengesi.",
      shopNow: "HEMEN KEŞFET",
      exploreCollections: "KOLEKSİYONLARI İNCELE",
      inStockPrefix: "Stokta var:",
      lowStock: "Son adetler:",
      outOfStock: "Bu depoda tükendi",
      otherWarehouses: "Diğer depolarda mevcut:",
      addToBag: "SEPETE EKLE",
      units: "adet",
    },
  },
  EN: {
    code: "EN",
    lang: "en",
    label: "Europe",
    shortLabel: "EN",
    currency: "€",
    currencyCode: "EUR",
    warehouseName: "European Stock Hub",
    flagText: "EN • €",
    ui: {
      announcement: "Complimentary Express Shipping • Menswear New Season Atelier",
      heroBadge: "NEW SEASON • MENSWEAR ATELIER 2026",
      heroTitleTop: "REFINED MEN'S",
      heroTitleAccent: "TAILORING",
      heroTitleBottom: "ESSENTIAL EDIT",
      heroDesc:
        "Timeless cuts, heavyweight knits, and Italian-grade fabrics crafted for modern menswear across Europe.",
      shopNow: "SHOP MENSWEAR",
      exploreCollections: "VIEW COLLECTIONS",
      inStockPrefix: "In stock:",
      lowStock: "Low stock:",
      outOfStock: "Out of stock in hub",
      otherWarehouses: "Available in other hubs:",
      addToBag: "ADD TO BAG",
      units: "pcs",
    },
  },
};

export function RegionProvider({ children }) {
  const [region, setRegion] = useState("AZ");

  const currentRegion = REGION_CONFIG[region] || REGION_CONFIG.AZ;

  const formatPrice = (pricesObj) => {
    if (!pricesObj) return "";
    const amount = pricesObj[region] ?? pricesObj.AZ;
    return `${currentRegion.currency}${Number(amount).toLocaleString()}`;
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        setRegion,
        regions: REGION_CONFIG,
        currentRegion,
        formatPrice,
      }}
    >
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const ctx = useContext(RegionContext);
  if (!ctx) {
    throw new Error("useRegion must be used inside RegionProvider");
  }
  return ctx;
}