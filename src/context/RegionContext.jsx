import { createContext, useContext, useState, useEffect } from "react";

const RegionContext = createContext();

export const REGIONS = {
  AZ: {
    code: "AZ",
    currency: "₼",
    rate: 1, // 1 AZN = 1 AZN
    flagText: "AZ • AZN",
    warehouseName: "Bakı Stok Anbarı",
    ui: {
      announcement: "2026 KOLLEKSİYASI • BAKI ANBARINDAN EYNİ GÜN ÇATDIRILMA",
      heroBadge: "KİŞİ ATELIER KOLLEKSİYASI • 2026",
      heroTitleTop: "Sakit Lüksün",
      heroTitleAccent: "Zərif",
      heroTitleBottom: "İmzası.",
      heroDesc:
        "İtalyan kaşmiri, nəfəsalan təbii parçalar və müasir kişi silueti üçün xüsusi hazırlanmış zamansız qarderob.",
      shopNow: "KOLLEKSİYANI KƏŞF ET",
      exploreCollections: "KAPSUL DƏSTLƏR",
      inStockPrefix: "Stokda:",
      lowStock: "Son",
      outOfStock: "Bitib",
      units: "ədəd",
      otherWarehouses: "Digər anbarlarda:",
      addToBag: "SƏBƏTƏ ƏLAVƏ ET",
    },
  },
  TR: {
    code: "TR",
    currency: "₺",
    rate: 28.6612, // Real məzənnə əmsalı (245 AZN = 7,022 TL)
    flagText: "TR • TRY",
    warehouseName: "İstanbul Stok Deposu",
    ui: {
      announcement: "2026 KOLEKSİYONU • İSTANBUL DEPOSUNDAN HIZLI TESLİMAT",
      heroBadge: "ERKEK ATELIER KOLEKSİYONU • 2026",
      heroTitleTop: "Sessiz Lüksün",
      heroTitleAccent: "Kusursuz",
      heroTitleBottom: "İmzası.",
      heroDesc:
        "İtalyan kaşmiri, doğal dokular ve modern erkek silueti için özel olarak tasarlanmış zamansız gardırop.",
      shopNow: "KOLEKSİYONU KEŞFET",
      exploreCollections: "KAPSÜL SETLER",
      inStockPrefix: "Stokta:",
      lowStock: "Son",
      outOfStock: "Tükendi",
      units: "adet",
      otherWarehouses: "Diğer depolarda:",
      addToBag: "SEPETE EKLE",
    },
  },
  EN: {
    code: "EN",
    currency: "€",
    rate: 0.55, // Real məzənnə əmsalı (AZN -> EUR)
    flagText: "EU • EUR",
    warehouseName: "European Stock Hub",
    ui: {
      announcement: "2026 COLLECTION • EXPRESS SHIPPING FROM EUROPEAN HUB",
      heroBadge: "MENSWEAR ATELIER • 2026",
      heroTitleTop: "The Quiet",
      heroTitleAccent: "Art of",
      heroTitleBottom: "Tailoring.",
      heroDesc:
        "Italian cashmere, breathable natural weaves, and timeless menswear crafted for effortless authority.",
      shopNow: "EXPLORE COLLECTION",
      exploreCollections: "CAPSULE EDITS",
      inStockPrefix: "In stock:",
      lowStock: "Only",
      outOfStock: "Sold out",
      units: "pcs",
      otherWarehouses: "Available at:",
      addToBag: "ADD TO BAG",
    },
  },
};

export function RegionProvider({ children }) {
  const [region, setRegion] = useState(() => {
    try {
      const saved = localStorage.getItem("verno_region");
      return saved && REGIONS[saved] ? saved : "AZ";
    } catch {
      return "AZ";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("verno_region", region);
    } catch {
      // ignore
    }
  }, [region]);

  const currentRegion = REGIONS[region] || REGIONS.AZ;

  // Baza AZN qiymətini seçilmiş regionun valyutasına real məzənnə ilə çevirir
  const getPrice = (pricesOrAmount) => {
    const baseAzn =
      typeof pricesOrAmount === "number"
        ? pricesOrAmount
        : pricesOrAmount?.AZ ?? 0;

    return Math.round(baseAzn * currentRegion.rate);
  };

  // Formatlanmış qiymət qaytarır (məs: ₺7,022 və ya ₼245)
  const formatPrice = (pricesOrAmount) => {
    const converted = getPrice(pricesOrAmount);
    return `${currentRegion.currency}${converted.toLocaleString("en-US")}`;
  };

  return (
    <RegionContext.Provider
      value={{
        region,
        setRegion,
        currentRegion,
        getPrice,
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