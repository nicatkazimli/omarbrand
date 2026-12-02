import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRegion } from "../../context/RegionContext";

export default function Hero() {
  const { region, currentRegion } = useRegion();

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

  const lookCard = {
    AZ: { tag: "İMZA KİŞİ OBRAZI", title: "Krem Kaşmir & Yun Palto" },
    TR: { tag: "İMZA ERKEK GÖRÜNÜMÜ", title: "Krem Kaşmir & Yün Kaban" },
    EN: { tag: "SIGNATURE MENSWEAR LOOK", title: "Cream Cashmere & Wool Overcoat" },
  };

  const currentStats = stats[region] || stats.AZ;
  const currentLook = lookCard[region] || lookCard.AZ;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF8F5] via-[#F3ECE0] to-[#E9DEC9] border-b border-[#B89352]/25">
      {/* Arxa fonda zərif qızılı işıq aurası */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-[480px] sm:h-[480px] rounded-full bg-[#D4B475]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#B89352]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Sol Hissə: Dinamik 3-Dilli Mətnlər və Düymələr */}
          <div className="lg:col-span-6 flex flex-col items-start text-left z-10">
            
            {/* Üst Lüks Etiket */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5]/85 border border-[#B89352]/40 shadow-xs mb-5 sm:mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#8C6B32]">
                {currentRegion.ui.heroBadge}
              </span>
            </div>

            {/* Əsas Böyük Başlıq */}
            <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-bold leading-[1.08] tracking-tight text-[#1A1715] mb-5">
              {currentRegion.ui.heroTitleTop}{" "}
              <span className="block italic font-semibold gold-shimmer">
                {currentRegion.ui.heroTitleAccent}
              </span>
              {currentRegion.ui.heroTitleBottom}
            </h1>

            {/* Alt Təsvir Mətni */}
            <p className="text-sm sm:text-base md:text-lg text-[#4A423B] leading-relaxed max-w-md mb-8">
              {currentRegion.ui.heroDesc}
            </p>

            {/* Düymələr Qrupu */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                to="/shop"
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#1A1715] text-[#FAF8F5] text-xs font-semibold tracking-[0.16em] uppercase rounded-sm border border-[#1A1715] hover:bg-[#9E7B3E] hover:border-[#9E7B3E] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_25px_rgba(26,23,21,0.18)]"
              >
                <span>{currentRegion.ui.shopNow}</span>
                <ArrowRight className="w-4 h-4 text-[#D4B475] group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>

              <Link
                to="/collections"
                className="inline-flex items-center justify-center px-7 py-4 bg-[#FAF8F5]/75 backdrop-blur-xs text-[#1A1715] text-xs font-semibold tracking-[0.16em] uppercase rounded-sm border border-[#B89352]/60 hover:bg-[#B89352]/15 hover:border-[#9E7B3E] active:scale-[0.98] transition-all duration-300"
              >
                {currentRegion.ui.exploreCollections}
              </Link>
            </div>

            {/* Alt Prestij Göstəriciləri */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-[#B89352]/25 w-full grid grid-cols-3 gap-3 sm:gap-4 max-w-md">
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
          </div>

          {/* Sağ Hissə: Premium Kişi Modeli Şəkli */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="hidden sm:block absolute -inset-3 rounded-2xl border border-[#B89352]/40 translate-x-2 translate-y-2 pointer-events-none" />
              
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-[#E5D9C5] aspect-[4/5] sm:aspect-[4/4.6] shadow-[0_20px_50px_rgba(26,23,21,0.16)] border border-[#B89352]/30">
                <img
                  src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85"
                  alt="VERNO Premium Menswear"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />

                {/* Şəklin aşağı sol küncündə lüks etiket kartı */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#FAF8F5]/92 backdrop-blur-md border border-[#B89352]/45 px-4 py-3 rounded-lg shadow-lg">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E7B3E] font-semibold">
                    {currentLook.tag}
                  </p>
                  <p className="font-luxury text-base sm:text-lg font-bold text-[#1A1715]">
                    {currentLook.title}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}