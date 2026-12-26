import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRegion } from "../../context/RegionContext";

const HERO_RACK_ITEMS = [
  {
    id: 1,
    slug: "outerwear",
    image: "/images/ustgeyim1.jpeg",
    fallback: "/images/ustgeyim2.jpeg",
    alt: {
      AZ: "Üst geyim 1",
      TR: "Dış giyim 1",
      EN: "Outerwear 1",
    },
  },
  {
    id: 2,
    slug: "outerwear",
    image: "/images/ustgeyim2.jpeg",
    fallback: "/images/ustgeyim3.jpeg",
    alt: {
      AZ: "Üst geyim 2",
      TR: "Dış giyim 2",
      EN: "Outerwear 2",
    },
  },
  {
    id: 3,
    slug: "outerwear",
    image: "/images/ustgeyim3.jpeg",
    fallback: "/images/ustgeyim4.jpeg",
    alt: {
      AZ: "Üst geyim 3",
      TR: "Dış giyim 3",
      EN: "Outerwear 3",
    },
  },
  {
    id: 4,
    slug: "outerwear",
    image: "/images/ustgeyim4.jpeg",
    fallback: "/images/ustgeyim1.jpeg",
    alt: {
      AZ: "Üst geyim 4",
      TR: "Dış giyim 4",
      EN: "Outerwear 4",
    },
  },
];

const STACK_LAYERS = [
  {
    src: "/images/ustgeyim4.jpeg",
    offsetClass: "top-6 left-2 sm:left-4 w-44 sm:w-56 md:w-64 -rotate-6",
    animClass: "omar-stack-float-a",
    zClass: "z-10",
  },
  {
    src: "/images/ustgeyim3.jpeg",
    offsetClass:
      "top-14 left-12 sm:left-20 md:left-24 w-48 sm:w-60 md:w-68 rotate-3",
    animClass: "omar-stack-float-b",
    zClass: "z-20",
  },
  {
    src: "/images/ustgeyim2.jpeg",
    offsetClass:
      "bottom-6 left-6 sm:left-10 md:left-14 w-48 sm:w-60 md:w-68 -rotate-3",
    animClass: "omar-stack-float-c",
    zClass: "z-30",
  },
  {
    src: "/images/ustgeyim1.jpeg",
    offsetClass:
      "bottom-4 right-2 sm:right-6 md:right-8 w-52 sm:w-64 md:w-72 rotate-2",
    animClass: "omar-stack-float-d",
    zClass: "z-40",
  },
];

export default function Hero() {
  const { region, currentRegion } = useRegion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_RACK_ITEMS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const stats = {
    AZ: [
      { value: "100%", label: "İtalyan & Orqanik Parça" },
      { value: "3 Hub", label: "Bakı • İstanbul • Avropa" },
      { value: "24/7", label: "VIP Şəxsi Stilist" },
    ],
    TR: [
      { value: "100%", label: "İtalyan & Organik Kumaş" },
      { value: "3 Depo", label: "İstanbul • Bakü • Avrupa" },
      { value: "24/7", label: "VIP Kişisel Stilist" },
    ],
    EN: [
      { value: "100%", label: "Italian & Organic Fabrics" },
      { value: "3 Hubs", label: "Europe • Istanbul • Baku" },
      { value: "24/7", label: "VIP Personal Stylist" },
    ],
  };

  const shopBtnText = {
    AZ: "MAĞAZAYA KEÇ",
    TR: "MAĞAZAYA GİT",
    EN: "GO TO SHOP",
  };

  const setsBtnText = {
    AZ: "DƏSTLƏRƏ KEÇ",
    TR: "SETLERE GİT",
    EN: "GO TO SETS",
  };

  const currentStats = stats[region] || stats.AZ;
  const currentItem = HERO_RACK_ITEMS[activeIndex] || HERO_RACK_ITEMS[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F3ECE0] to-[#E9DEC9] border-b border-[#B89352]/25">
      <style>{`
        @keyframes omarRackSway {
          0%, 100% {
            transform: rotate(-1.6deg) translateY(0px);
          }
          50% {
            transform: rotate(1.6deg) translateY(3px);
          }
        }
        @keyframes omarFrameSwap {
          0% {
            opacity: 0.35;
            transform: translateX(14px);
          }
          100% {
            opacity: 1;
            transform: translateX(0px);
          }
        }
        @keyframes omarStackDriftA {
          0%, 100% { transform: translate3d(0px, 0px, 0px) rotate(-6deg); }
          50% { transform: translate3d(6px, -7px, 0px) rotate(-4.2deg); }
        }
        @keyframes omarStackDriftB {
          0%, 100% { transform: translate3d(0px, 0px, 0px) rotate(3deg); }
          50% { transform: translate3d(-6px, 6px, 0px) rotate(4.8deg); }
        }
        @keyframes omarStackDriftC {
          0%, 100% { transform: translate3d(0px, 0px, 0px) rotate(-3deg); }
          50% { transform: translate3d(7px, -5px, 0px) rotate(-1.5deg); }
        }
        @keyframes omarStackDriftD {
          0%, 100% { transform: translate3d(0px, 0px, 0px) rotate(2deg); }
          50% { transform: translate3d(-5px, -6px, 0px) rotate(3.6deg); }
        }
        @keyframes omarSetsSheen {
          0% { transform: translateX(-140%) skewX(-20deg); }
          60%, 100% { transform: translateX(260%) skewX(-20deg); }
        }
        @keyframes omarArrowPulse {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(4px); }
        }
        .omar-rack-hanger-sway {
          transform-origin: top center;
          animation: omarRackSway 4s ease-in-out infinite;
        }
        .omar-sharp-swap {
          animation: omarFrameSwap 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .omar-stack-float-a {
          animation: omarStackDriftA 6.5s ease-in-out infinite;
        }
        .omar-stack-float-b {
          animation: omarStackDriftB 7.2s ease-in-out infinite;
        }
        .omar-stack-float-c {
          animation: omarStackDriftC 6.8s ease-in-out infinite;
        }
        .omar-stack-float-d {
          animation: omarStackDriftD 7.6s ease-in-out infinite;
        }
        .omar-sets-cta {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #1A1715 0%, #2C241D 52%, #8C6B32 100%);
          box-shadow:
            0 14px 30px rgba(26, 23, 21, 0.24),
            0 0 0 1px rgba(212, 180, 117, 0.55),
            inset 0 1px 0 rgba(255, 244, 214, 0.35);
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      filter 0.3s ease;
        }
        .omar-sets-cta::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 244, 214, 0.35),
            transparent
          );
          animation: omarSetsSheen 3.6s ease-in-out infinite;
          pointer-events: none;
        }
        .omar-sets-cta:hover {
          transform: translateY(-2px);
          box-shadow:
            0 20px 38px rgba(158, 123, 62, 0.36),
            0 0 0 1px rgba(243, 226, 190, 0.85),
            inset 0 1px 0 rgba(255, 248, 230, 0.55);
          filter: brightness(1.06);
        }
        .omar-sets-cta:active {
          transform: scale(0.98);
        }
        .omar-arrow-nudge {
          animation: omarArrowPulse 1.8s ease-in-out infinite;
        }
        /* Yalnız sol kənarın qoparılmış oboy/kağız kənarı kimi kəsilməsi (şəkil tam kəskin qalır) */
        .omar-left-torn-edge {
          clip-path: polygon(
            7% 0%,
            100% 0%,
            100% 100%,
            6% 100%,
            9% 93%,
            4.5% 86%,
            8.5% 79%,
            4% 72%,
            9% 65%,
            5% 58%,
            9.5% 51%,
            4.5% 44%,
            8.5% 37%,
            4% 30%,
            9% 23%,
            5% 16%,
            8.5% 9%,
            4.5% 3%
          );
        }
      `}</style>

      {/* Arxa fonda zərif qızılı işıq aurası */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-[480px] sm:h-[480px] rounded-full bg-[#D4B475]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#B89352]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Sol Hissə: Dinamik 3-Dilli Mətnlər + Üst-Üstə Qatlanmış Vitrin */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* Üst Lüks Etiket */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5]/85 border border-[#B89352]/40 shadow-xs mb-5 sm:mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#8C6B32]">
                {currentRegion.ui.heroBadge}
              </span>
            </div>

            {/* Əsas Böyük Başlıq */}
            <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl lg:text-[58px] font-bold leading-[1.08] tracking-tight text-[#1A1715] mb-5">
              {currentRegion.ui.heroTitleTop}{" "}
              <span className="block font-semibold gold-shimmer">
                {currentRegion.ui.heroTitleAccent}
              </span>
              {currentRegion.ui.heroTitleBottom}
            </h1>

            {/* Alt Təsvir Mətni */}
            <p className="text-sm sm:text-base md:text-lg text-[#4A423B] leading-relaxed max-w-lg mb-7">
              {currentRegion.ui.heroDesc}
            </p>

            {/* Kapsul Dəstlər CTA Düyməsi */}
            <div className="w-full sm:w-auto flex items-center">
              <Link
                to="/collections"
                className="omar-sets-cta group relative inline-flex items-center justify-between sm:justify-center gap-4 px-8 py-4 w-full sm:w-auto text-[#FAF8F5] text-xs font-bold tracking-[0.2em] uppercase rounded-md"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#E6D5B8] shadow-[0_0_10px_#E6D5B8]" />
                  <span>{setsBtnText[region] || setsBtnText.AZ}</span>
                </span>
                <span className="relative z-10 w-7 h-7 rounded-full bg-[#FAF8F5]/12 border border-[#E6D5B8]/45 flex items-center justify-center group-hover:bg-[#E6D5B8] group-hover:text-[#1A1715] transition-all duration-300">
                  <ArrowRight className="omar-arrow-nudge w-4 h-4 text-[#E6D5B8] group-hover:text-[#1A1715] group-hover:translate-x-0.5 transition-all" />
                </span>
              </Link>
            </div>

            {/* Alt Prestij Göstəriciləri */}
            <div className="mt-8 pt-6 border-t border-[#B89352]/25 w-full grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
              {currentStats.map((item) => (
                <div key={item.label}>
                  <p className="font-luxury text-lg sm:text-2xl font-bold text-[#1A1715]">
                    {item.value}
                  </p>
                  <p className="text-[11px] text-[#6B5E52] leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Sol Vitrində Üst-Üstə Qatlanmış Paltarlar (ustgeyim1-4) */}
            <div className="relative mt-8 w-full h-[330px] sm:h-[370px] rounded-2xl bg-gradient-to-br from-[#F7F2E8]/90 via-[#EFE5D4]/80 to-[#E5D8C1]/85 border border-[#B89352]/35 shadow-[0_16px_40px_rgba(26,23,21,0.08)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,rgba(212,180,117,0.22),transparent_65%)]"
              />

              {STACK_LAYERS.map((layer, idx) => (
                <Link
                  key={`${layer.src}-${idx}`}
                  to="/shop?category=outerwear"
                  className={`omar-stack-float ${layer.animClass} ${layer.offsetClass} ${layer.zClass} absolute rounded-xl overflow-hidden aspect-[3/4] bg-[#E5D9C5] border-2 border-[#FAF8F5] shadow-[0_14px_30px_rgba(26,23,21,0.22)] hover:scale-105 hover:z-50 transition-transform duration-300`}
                >
                  <img
                    src={layer.src}
                    alt={`OMAR VITRIN ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Sağ Hissə: Sabit Qutu + Asılqanda 2 Saniyədən Bir Avtomatik Dəyişən Geyim + Sol Oboy Kənarı */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="hidden sm:block absolute -inset-3 rounded-2xl border border-[#B89352]/40 translate-x-2 translate-y-2 pointer-events-none" />

              {/* Sabit ölçülü vitrin qutusu */}
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#F6F0E6] via-[#EAE0CE] to-[#DECFAE] aspect-[4/5] sm:aspect-[4/4.8] shadow-[0_20px_50px_rgba(26,23,21,0.16)] border border-[#B89352]/35 pt-7 px-4 pb-4">
                {/* Soyulmuş oboy altındakı krem divar qatı */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#EFE5D4] pointer-events-none"
                />

                {/* Üfüqi Asılqan Çubuğu */}
                <div className="relative z-20 mx-auto w-[92%] h-[3px] bg-gradient-to-r from-[#8E8577] via-[#D8CBB4] to-[#7D7466] rounded-full shadow-xs" />

                {/* Asılqanda sallanan və 2 saniyədən bir avtomatik dəyişən geyim */}
                <div
                  key={currentItem.id}
                  className="omar-sharp-swap omar-rack-hanger-sway relative z-10 flex flex-col items-center h-[calc(100%-8px)]"
                >
                  {/* Metal Asılqan Qarmağı və Çiyin Xətti */}
                  <div className="flex flex-col items-center shrink-0">
                    <span className="w-3 h-3 rounded-full border-2 border-[#1A1715] -mb-0.5" />
                    <span className="w-[2px] h-2.5 bg-[#1A1715]" />
                    <span className="w-24 h-[2.5px] bg-[#1A1715] rounded-full" />
                  </div>

                  {/* Yalnız sol kənarı qoparılmış oboy kimi görünən kəskin geyim şəkli */}
                  <div className="omar-left-torn-edge relative mt-1 flex-1 w-full overflow-hidden rounded-r-xl shadow-[0_14px_30px_rgba(26,23,21,0.18)]">
                    <img
                      src={currentItem.image}
                      alt={currentItem.alt[region] || currentItem.alt.AZ}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Şəklin içində yalnız mağazaya yönləndirən düymə */}
                <Link
                  to={`/shop?category=${currentItem.slug}`}
                  className="absolute bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-5 py-3 bg-[#1A1715]/92 hover:bg-[#9E7B3E] text-[#FAF8F5] text-[11px] font-bold tracking-[0.16em] uppercase rounded-sm border border-[#D4B475]/50 shadow-xl transition-all duration-300"
                >
                  <span>{shopBtnText[region] || shopBtnText.AZ}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4B475]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}