import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useRegion } from "../../context/RegionContext";

const rackItems = [
  {
    id: 1,
    slug: "knitwear",
    label: { AZ: "TRİKOTAJ", TR: "TRİKO", EN: "KNITWEAR" },
    title: {
      AZ: "Merinos Yunu Sviter",
      TR: "Merinos Yünü Kazak",
      EN: "Merino Wool Knit",
    },
    image: "/images/ustgeyim12.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80",
    offsetY: "0px",
    hangerWidth: "w-14",
  },
  {
    id: 2,
    slug: "hoodies",
    label: { AZ: "HOODIE", TR: "HOODIE", EN: "HOODIE" },
    title: {
      AZ: "Atelier 520 GSM Hoodie",
      TR: "Atelier 520 GSM Hoodie",
      EN: "Atelier 520 GSM Hoodie",
    },
    image: "/images/ustgeyim10.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
    offsetY: "8px",
    hangerWidth: "w-16",
  },
  {
    id: 3,
    slug: "outerwear",
    label: { AZ: "ÜST GEYİM", TR: "DIŞ GİYİM", EN: "OUTERWEAR" },
    title: {
      AZ: "Milano Kaşmir Palto",
      TR: "Milano Kaşmir Kaban",
      EN: "Milano Cashmere Coat",
    },
    image: "/images/ustgeyim4.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80",
    offsetY: "2px",
    hangerWidth: "w-16",
  },
  {
    id: 4,
    slug: "accessories",
    label: { AZ: "AKSESSUAR", TR: "AKSESUAR", EN: "ACCESSORY" },
    title: {
      AZ: "Florensiya Dəri Kəmər",
      TR: "Floransa Deri Kemer",
      EN: "Florentine Leather Belt",
    },
    image: "/images/ustgeyim19.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=700&q=80",
    offsetY: "10px",
    hangerWidth: "w-12",
  },
  {
    id: 5,
    slug: "outerwear",
    label: { AZ: "KAPSUL", TR: "KAPSÜL", EN: "CAPSULE" },
    title: {
      AZ: "OMAR Signature Gödəkçə",
      TR: "OMAR Signature Mont",
      EN: "OMAR Signature Jacket",
    },
    image: "/images/ustgeyim24.jpeg",
    fallback:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=700&q=80",
    offsetY: "4px",
    hangerWidth: "w-16",
  },
];

export default function CategoryGrid() {
  const { region } = useRegion();
  const [activeId, setActiveId] = useState(null);

  const copy = {
    AZ: {
      headline: "THE NEW ERA",
      sublineTop: "Seçilmiş kişi qarderobu və kəskin siluetlərdə",
      sublineBottom: "yeni mərhələ.",
      bottomTag: "OMAR ATELIER • 2026",
      bottomLeft: ["HƏR ZAMAN", "FƏRQLİ"],
      bottomCenterTop: "Kütləni təkrarlamayanlar üçün hazırlanıb.",
      bottomCenterBottom: "Müasir kişi estetikasında yeni kolleksiya.",
      bottomRight: ["MAĞAZAYA", "KEÇ"],
    },
    TR: {
      headline: "THE NEW ERA",
      sublineTop: "Seçkin erkek gardırobu ve keskin silüetlerde",
      sublineBottom: "yeni bir dönem.",
      bottomTag: "OMAR ATELIER • 2026",
      bottomLeft: ["ASLA", "SIRADAN DEĞİL"],
      bottomCenterTop: "Kalabalığı takip etmeyenler için tasarlandı.",
      bottomCenterBottom: "Modern erkek stilinde yeni koleksiyon.",
      bottomRight: ["SHOP", "NOW"],
    },
    EN: {
      headline: "THE NEW ERA",
      sublineTop: "A new chapter of elevated essentials",
      sublineBottom: "and statement silhouettes.",
      bottomTag: "OMAR ATELIER • 2026",
      bottomLeft: ["NEVER", "BASIC"],
      bottomCenterTop: "Designed for those who never follow the crowd.",
      bottomCenterBottom:
        "A new chapter of elevated essentials and statement silhouettes.",
      bottomRight: ["SHOP", "NOW"],
    },
  };

  const t = copy[region] || copy.AZ;
  const hoveredItem = rackItems.find((item) => item.id === activeId);

  return (
    <section className="relative py-14 sm:py-20 bg-gradient-to-b from-[#F5EFE4] via-[#EFE5D4] to-[#E6D8C1] text-[#1A1715] border-y border-[#B89352]/30 overflow-hidden select-none">
      <style>{`
        @keyframes omarRackSlide {
          0% {
            transform: translateX(-28px);
          }
          50% {
            transform: translateX(28px);
          }
          100% {
            transform: translateX(-28px);
          }
        }
        @keyframes omarGarmentPendulum {
          0% {
            transform: rotate(-1.4deg) translateY(0px);
          }
          50% {
            transform: rotate(1.4deg) translateY(3px);
          }
          100% {
            transform: rotate(-1.4deg) translateY(0px);
          }
        }
        @keyframes omarShadowShift {
          0% {
            transform: translateX(-22px) scaleX(0.96);
            opacity: 0.22;
          }
          50% {
            transform: translateX(22px) scaleX(1.03);
            opacity: 0.32;
          }
          100% {
            transform: translateX(-22px) scaleX(0.96);
            opacity: 0.22;
          }
        }
        @keyframes omarTagSway {
          0%, 100% {
            transform: rotate(-2deg);
          }
          50% {
            transform: rotate(2deg);
          }
        }
        @keyframes omarShimmerSweep {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(220%);
          }
        }
        .omar-rack-glide {
          animation: omarRackSlide 11s ease-in-out infinite;
        }
        .omar-rack-paused {
          animation-play-state: paused;
        }
        .omar-garment-sway {
          transform-origin: top center;
          animation: omarGarmentPendulum 5.5s ease-in-out infinite;
        }
        .omar-shadow-glide {
          animation: omarShadowShift 11s ease-in-out infinite;
        }
        .omar-tag-sway {
          transform-origin: top center;
          animation: omarTagSway 4.6s ease-in-out infinite;
        }
        .omar-btn-sheen::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            110deg,
            transparent,
            rgba(212, 180, 117, 0.35),
            transparent
          );
          animation: omarShimmerSweep 3.4s ease-in-out infinite;
        }
      `}</style>

      {/* İsti krem-qızılı studiya işığı */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,248,235,0.65),transparent_70%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8">
        {/* Mərkəz Kampaniya Başlığı */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center gap-1 text-[#9E7B3E] mb-2">
            <span className="text-xs leading-none -rotate-12">✦</span>
            <span className="text-sm leading-none">✦</span>
            <span className="text-xs leading-none rotate-12">✦</span>
          </div>

          <h2 className="font-luxury text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[-0.03em] uppercase text-[#1A1715] leading-none">
            {t.headline}
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-medium text-[#4A4035] max-w-md mx-auto leading-snug">
            {t.sublineTop}
            <br />
            {t.sublineBottom}
          </p>
        </div>

        {/* Paltar Asılqanı və Sürüşən Geyimlər */}
        <div className="relative mt-8 sm:mt-10 pt-2 pb-6">
          {/* Üfüqi Asılqan Çubuğu */}
          <div className="relative h-[3px] w-full bg-gradient-to-r from-[#9E8863] via-[#DFCDAE] to-[#8F7955] shadow-[0_2px_6px_rgba(26,23,21,0.16)] rounded-full" />

          {/* Sağa-Sola Yavaş Sürüşən Geyim Qrupu */}
          <div className="overflow-x-auto no-scrollbar pt-1 pb-2">
            <div
              className={`omar-rack-glide ${
                activeId !== null ? "omar-rack-paused" : ""
              } min-w-[680px] sm:min-w-0 flex items-start justify-center gap-4 sm:gap-7 px-6`}
            >
              {rackItems.map((item, idx) => {
                const isDimmed = activeId !== null && activeId !== item.id;
                const isSelected = activeId === item.id;

                return (
                  <Link
                    key={item.id}
                    to={`/shop?category=${item.slug}`}
                    onMouseEnter={() => setActiveId(item.id)}
                    onMouseLeave={() => setActiveId(null)}
                    style={{
                      marginTop: item.offsetY,
                      animationDelay: `${idx * -0.9}s`,
                    }}
                    className={`omar-garment-sway group relative flex flex-col items-center transition-all duration-300 ${
                      isDimmed ? "opacity-55 scale-[0.97]" : "opacity-100"
                    } ${isSelected ? "-translate-y-1 z-20" : "z-10"}`}
                  >
                    {/* Asılqan Qarmağı və Çiyin Xətti */}
                    <div className="flex flex-col items-center">
                      <span className="w-2.5 h-2.5 rounded-full border-[1.8px] border-[#262320] -mb-0.5" />
                      <span className="w-[1.5px] h-2 bg-[#262320]" />
                      <span
                        className={`${item.hangerWidth} h-[2px] bg-[#262320] rounded-full`}
                      />
                    </div>

                    {/* Geyim Kartı / Silueti */}
                    <div className="relative mt-1 w-28 sm:w-36 md:w-40 aspect-[3/4] rounded-md overflow-hidden bg-[#DFD2BC] shadow-[0_14px_24px_rgba(26,23,21,0.15)] group-hover:shadow-[0_20px_32px_rgba(158,123,62,0.26)] transition-shadow duration-300">
                      <img
                        src={item.image}
                        alt={item.title[region] || item.title.AZ}
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== item.fallback) {
                            e.currentTarget.src = item.fallback;
                          }
                        }}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#11100F]/85 via-[#11100F]/35 to-transparent text-[#FAF8F5] opacity-90 group-hover:opacity-100 transition-opacity">
                        <p className="text-[9px] font-bold tracking-[0.16em] uppercase text-[#E6D5B8]">
                          {item.label[region] || item.label.AZ}
                        </p>
                        <p className="text-[11px] font-semibold leading-tight truncate">
                          {item.title[region] || item.title.AZ}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Döşəmədə Sürüşən Kölgə */}
          <div className="omar-shadow-glide mx-auto mt-3 h-4 w-3/4 max-w-2xl rounded-full bg-[#1A1715]/25 blur-md pointer-events-none" />

          {/* Aktiv Geyim İpucusu */}
          <div className="h-5 mt-2 flex items-center justify-center text-[11px] font-semibold tracking-[0.12em] uppercase text-[#3A3530]">
            {hoveredItem ? (
              <span className="inline-flex items-center gap-1">
                {hoveredItem.title[region] || hoveredItem.title.AZ}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            ) : null}
          </div>
        </div>

        {/* CategoryGrid Aşağı (Footer) Bölməsi — Kreativ Krem-Qızılı Editorial Bar */}
        <div className="relative mt-6 rounded-2xl bg-gradient-to-r from-[#FAF5EC]/85 via-[#F4EBDC]/90 to-[#FAF5EC]/85 backdrop-blur-xs border border-[#B89352]/40 px-5 py-5 sm:px-8 sm:py-6 shadow-[0_14px_34px_rgba(26,23,21,0.08)]">
          {/* Üst qızılı dekorativ xətt */}
          <div className="pointer-events-none absolute -top-px left-1/2 -translate-x-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#9E7B3E] to-transparent" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            {/* Sol: Sallanan geyim etiketi üslubunda nişan */}
            <div className="omar-tag-sway inline-flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#EFE5D4]/90 border border-[#B89352]/35 shadow-2xs">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-[#9E7B3E] bg-[#FAF8F5] shrink-0" />
              <div className="text-[10px] sm:text-xs font-extrabold tracking-[0.14em] uppercase leading-tight text-[#1A1715]">
                <p>{t.bottomLeft[0]}</p>
                <p className="text-[#8C6B32]">{t.bottomLeft[1]}</p>
              </div>
            </div>

            {/* Mərkəz: Manifesto */}
            <div className="text-[11px] sm:text-xs font-medium text-[#3D362E] leading-relaxed max-w-md">
              <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#9E7B3E] mb-1">
                {t.bottomTag}
              </p>
              <p>{t.bottomCenterTop}</p>
              <p className="text-[#5C5145]">{t.bottomCenterBottom}</p>
            </div>

            {/* Sağ: Parıltılı Lüks CTA Düyməsi */}
            <Link
              to="/shop"
              className="omar-btn-sheen group relative overflow-hidden inline-flex items-center gap-3 px-6 py-3.5 rounded-lg bg-[#1A1715] text-[#FAF8F5] hover:bg-[#9E7B3E] border border-[#B89352]/50 shadow-[0_10px_24px_rgba(26,23,21,0.16)] transition-all duration-300 active:scale-[0.98]"
            >
              <div className="text-left text-[10px] sm:text-xs font-extrabold tracking-[0.15em] uppercase leading-tight">
                <span className="block text-[#E6D5B8] group-hover:text-white transition-colors">
                  {t.bottomRight[0]}
                </span>
                <span className="block">{t.bottomRight[1]}</span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#FAF8F5]/10 border border-[#D4B475]/45 flex items-center justify-center text-[#D4B475] group-hover:bg-[#FAF8F5] group-hover:text-[#1A1715] transition-all duration-300">
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}