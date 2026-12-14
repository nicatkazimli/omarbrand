import { createContext, useContext, useState, useEffect } from "react";

const RegionContext = createContext();

const RATES_CACHE_KEY = "omar_live_rates_azn_v1";
const RATES_CACHE_TTL_MS = 1000 * 60 * 60; // 1 saat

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
    rate: 30.13, // Ehtiyat (fallback) məzənnə: 1 AZN -> TRY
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
    rate: 0.55, // Ehtiyat (fallback) məzənnə: 1 AZN -> EUR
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

function getInitialRates() {
  try {
    const cached = JSON.parse(localStorage.getItem(RATES_CACHE_KEY) || "null");
    if (cached && Date.now() - cached.timestamp < RATES_CACHE_TTL_MS && cached.rates) {
      return cached.rates;
    }
  } catch {
    // ignore storage errors
  }
  return {
    AZ: REGIONS.AZ.rate,
    TR: REGIONS.TR.rate,
    EN: REGIONS.EN.rate,
  };
}

export function RegionProvider({ children }) {
  const [region, setRegion] = useState(() => {
    try {
      const saved = localStorage.getItem("verno_region");
      return saved && REGIONS[saved] ? saved : "AZ";
    } catch {
      return "AZ";
    }
  });

  const [liveRates, setLiveRates] = useState(getInitialRates);
  const [ratesUpdatedAt, setRatesUpdatedAt] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("verno_region", region);
    } catch {
      // ignore
    }
  }, [region]);

  useEffect(() => {
    let active = true;

    async function fetchLiveRates() {
      try {
        const res = await fetch("https://open.er-api.com/v6/latest/AZN");
        if (!res.ok) throw new Error("Failed to load live FX rates");
        const data = await res.json();

        const nextRates = {
          AZ: 1,
          TR: Number(data?.rates?.TRY) > 0 ? Number(data.rates.TRY) : REGIONS.TR.rate,
          EN: Number(data?.rates?.EUR) > 0 ? Number(data.rates.EUR) : REGIONS.EN.rate,
        };

        if (active) {
          setLiveRates(nextRates);
          setRatesUpdatedAt(new Date().toISOString());
          try {
            localStorage.setItem(
              RATES_CACHE_KEY,
              JSON.stringify({ timestamp: Date.now(), rates: nextRates })
            );
          } catch {
            // ignore
          }
        }
      } catch {
        // API əlçatan olmadıqda mövcud / fallback məzənnələr qalır
      }
    }

    fetchLiveRates();
    return () => {
      active = false;
    };
  }, []);

  const baseRegion = REGIONS[region] || REGIONS.AZ;
  const activeRate = liveRates[region] ?? baseRegion.rate;
  const currentRegion = {
    ...baseRegion,
    rate: activeRate,
  };

  // Baza AZN qiymətini seçilmiş regionun valyutasına canlı məzənnə ilə çevirir
  const getPrice = (pricesOrAmount) => {
    const baseAzn =
      typeof pricesOrAmount === "number"
        ? pricesOrAmount
        : pricesOrAmount?.AZ ?? 0;

    return Math.round(baseAzn * activeRate);
  };

  // Formatlanmış qiymət qaytarır (məs: ₺3,013 və ya ₼100)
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
        liveRates,
        ratesUpdatedAt,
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