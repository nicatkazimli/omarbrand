import { Link } from "react-router-dom";
import { ArrowUpRight, Compass } from "lucide-react";
import { useRegion } from "../../context/RegionContext";

const categoriesData = [
  {
    id: 1,
    slug: "outerwear",
    titles: { AZ: "ÜST GEYİM", TR: "DIŞ GİYİM", EN: "OUTERWEAR" },
    subtitles: {
      AZ: "Kaşmir paltolar və italyan pencəklər",
      TR: "Kaşmir kabanlar ve İtalyan ceketler",
      EN: "Cashmere coats & Italian tailored jackets",
    },
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    slug: "knitwear",
    titles: { AZ: "TRİKOTAJ", TR: "TRİKO", EN: "KNITWEAR" },
    subtitles: {
      AZ: "İncə merinos yunu və polo sviterlər",
      TR: "İnce merinos yünü ve polo kazaklar",
      EN: "Fine merino wool & polo sweaters",
    },
    image:
      "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    slug: "hoodies",
    titles: { AZ: "HOODIE & SWEAT", TR: "HOODIE & SWEAT", EN: "HOODIES" },
    subtitles: {
      AZ: "520 GSM ağır qramajlı orqanik pambıq",
      TR: "520 GSM ağır gramajlı organik pamuk",
      EN: "520 GSM heavyweight organic cotton",
    },
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    slug: "accessories",
    titles: { AZ: "AKSESSUARLAR", TR: "AKSESUARLAR", EN: "ACCESSORIES" },
    subtitles: {
      AZ: "Əl işi dəri kəmərlər və qızılı detallar",
      TR: "El yapımı deri kemerler ve altın detaylar",
      EN: "Handcrafted leather belts & gold accents",
    },
    image:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=85",
  },
];

export default function CategoryGrid() {
  const { region } = useRegion();

  const headerText = {
    AZ: {
      tag: "KİŞİ QARDEROBU ÜZRƏ SEÇKİ",
      titleStart: "İmza",
      titleAccent: "Siluetlər",
      desc: "Hər detalında yüksək dərzilik və müasir kişi zövqü hiss olunan dörd əsas istiqamət.",
      cta: "İNDİ BAX",
    },
    TR: {
      tag: "ERKEK GARDIROBU SEÇKİSİ",
      titleStart: "İmza",
      titleAccent: "Siluetler",
      desc: "Her detayında ince terzilik ve modern erkek stili hissedilen dört temel kategori.",
      cta: "HEMEN İNCELE",
    },
    EN: {
      tag: "MENSWEAR WARDROBE EDIT",
      titleStart: "Signature",
      titleAccent: "Silhouettes",
      desc: "Four foundational menswear pillars defined by precision tailoring and quiet luxury.",
      cta: "EXPLORE NOW",
    },
  };

  const t = headerText[region] || headerText.AZ;

  return (
    <section className="relative py-14 sm:py-20 bg-gradient-to-b from-[#F4EDE2] via-[#FAF8F5] to-[#F1E8DA] border-b border-[#B89352]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Bölmə Başlığı */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-[#9E7B3E] text-[11px] font-semibold tracking-[0.2em] uppercase mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>{t.tag}</span>
            </div>
            <h2 className="font-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1715] tracking-tight">
              {t.titleStart} <span className="italic gold-shimmer">{t.titleAccent}</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5A5046] max-w-sm leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* 4 Kartlı Lüks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {categoriesData.map((cat, index) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="group relative block rounded-xl overflow-hidden bg-[#E7DCC9] aspect-[3/4] border border-[#B89352]/30 shadow-[0_12px_35px_rgba(26,23,21,0.10)] hover:shadow-[0_22px_50px_rgba(158,123,62,0.24)] hover:-translate-y-1.5 active:scale-[0.98] transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.titles[region] || cat.titles.AZ}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1715]/90 via-[#1A1715]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Daxili Zərif Qızılı Çərçivə */}
              <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#D4B475]/35 group-hover:border-[#D4B475]/80 group-hover:inset-2.5 transition-all duration-500" />

              {/* Nömrə Etiketi */}
              <span className="absolute top-5 right-5 text-[11px] font-semibold tracking-[0.2em] text-[#E6D5B8]/80 bg-[#1A1715]/50 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#D4B475]/25">
                0{index + 1}
              </span>

              {/* Aşağı Məzmun */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end z-10">
                <p className="text-[11px] tracking-[0.1em] text-[#E6D5B8]/90 mb-1 transform group-hover:-translate-y-0.5 transition-transform duration-300">
                  {cat.subtitles[region] || cat.subtitles.AZ}
                </p>

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-luxury text-2xl sm:text-2xl font-bold tracking-[0.06em] text-[#FAF8F5] group-hover:text-[#E6D5B8] transition-colors">
                    {cat.titles[region] || cat.titles.AZ}
                  </h3>

                  <span className="w-9 h-9 shrink-0 rounded-full bg-[#FAF8F5]/15 backdrop-blur-xs border border-[#D4B475]/50 flex items-center justify-center text-[#E6D5B8] group-hover:bg-gradient-to-tr group-hover:from-[#9E7B3E] group-hover:to-[#D4B475] group-hover:text-[#1A1715] group-hover:border-transparent transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>

                <span className="mt-3 inline-block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D4B475] border-b border-[#D4B475]/40 pb-1 w-fit group-hover:border-[#D4B475] transition-colors">
                  {t.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}