import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Layers } from "lucide-react";
import { useRegion } from "../context/RegionContext";
import {products as PRODUCTS} from "../data/products";

export default function Collections() {
  const { region, formatPrice } = useRegion();

  const content = {
    AZ: {
      badge: "KAPSUL DƏSTLƏR • 2026",
      title: "Seçilmiş Kişi Kolleksiyaları",
      subtitle:
        "Hər mövsüm üçün balanslı, sakit lüks üslubunda hazırlanmış dörd əsas qarderob istiqaməti.",
      exploreBtn: "KOLLEKSİYAYA BAX",
      featuredTitle: "Mövsümün Seçilmiş Parçaları",
      capsules: [
        {
          id: "outerwear",
          code: "CAPSULE 01",
          name: "İtalyan Yun & Kaşmir Paltolar",
          desc: "Soyuq günlərdə belə yüngül və nəcib duruş bəxş edən əl işi üst geyimləri.",
          image:
            "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=900&q=85",
          filter: "outerwear",
        },
        {
          id: "knitwear",
          code: "CAPSULE 02",
          name: "Merinos & Kaşmir Trikotaj",
          desc: "Nəfəsalan incə toxunuşlu polo sviterlər və boğazlı modellər.",
          image:
            "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=85",
          filter: "knitwear",
        },
        {
          id: "tailoring",
          code: "CAPSULE 03",
          name: "Klassik Pencək & Şalvarlar",
          desc: "Gündəlik iş görüşmələrindən axşam dəvətlərinə qədər qüsursuz kəsim.",
          image:
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
          filter: "tailoring",
        },
        {
          id: "shirts",
          code: "CAPSULE 04",
          name: "Orqanik Kətan & Pambıq Köynəklər",
          desc: "Təbii krem və torpaq tonlarında rahat və aristokratik köynəklər.",
          image:
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
          filter: "shirts",
        },
      ],
    },
    TR: {
      badge: "KAPSÜL SETLER • 2026",
      title: "Seçkin Erkek Koleksiyonları",
      subtitle:
        "Her sezon için dengeli, sessiz lüks anlayışıyla hazırlanan dört temel gardırop seçkisi.",
      exploreBtn: "KOLEKSİYONU İNCELE",
      featuredTitle: "Sezonun Öne Çıkan Parçaları",
      capsules: [
        {
          id: "outerwear",
          code: "CAPSULE 01",
          name: "İtalyan Yün & Kaşmir Kabanlar",
          desc: "Soğuk havalarda bile hafif ve asil duruş sunan el işçiliği dış giyim.",
          image:
            "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=900&q=85",
          filter: "outerwear",
        },
        {
          id: "knitwear",
          code: "CAPSULE 02",
          name: "Merinos & Kaşmir Trikolar",
          desc: "Nefes alan ince dokulu polo kazaklar ve balıkçı yaka tasarımlar.",
          image:
            "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=85",
          filter: "knitwear",
        },
        {
          id: "tailoring",
          code: "CAPSULE 03",
          name: "Klasik Ceket & Pantolonlar",
          desc: "İş toplantılarından akşam davetlerine uzanan kusursuz kalıplar.",
          image:
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
          filter: "tailoring",
        },
        {
          id: "shirts",
          code: "CAPSULE 04",
          name: "Organik Keten & Pamuk Gömlekler",
          desc: "Doğal krem ve toprak tonlarında konforlu ve sofistike gömlekler.",
          image:
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
          filter: "shirts",
        },
      ],
    },
    EN: {
      badge: "CAPSULE EDITS • 2026",
      title: "Curated Menswear Collections",
      subtitle:
        "Four foundational wardrobe pillars crafted around quiet luxury and effortless tailoring.",
      exploreBtn: "VIEW COLLECTION",
      featuredTitle: "Season Signature Pieces",
      capsules: [
        {
          id: "outerwear",
          code: "CAPSULE 01",
          name: "Italian Wool & Cashmere Coats",
          desc: "Hand-finished outerwear engineered for warmth without visual weight.",
          image:
            "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=900&q=85",
          filter: "outerwear",
        },
        {
          id: "knitwear",
          code: "CAPSULE 02",
          name: "Merino & Cashmere Knitwear",
          desc: "Breathable fine-gauge polo sweaters and understated turtlenecks.",
          image:
            "https://images.unsplash.com/photo-1614975059251-992f11792b9f?auto=format&fit=crop&w=900&q=85",
          filter: "knitwear",
        },
        {
          id: "tailoring",
          code: "CAPSULE 03",
          name: "Relaxed Tailoring & Trousers",
          desc: "Unstructured blazers and pleated trousers built for modern poise.",
          image:
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85",
          filter: "tailoring",
        },
        {
          id: "shirts",
          code: "CAPSULE 04",
          name: "Organic Linen & Cotton Shirts",
          desc: "Crisp cream and earth-toned shirting for refined everyday ease.",
          image:
            "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85",
          filter: "shirts",
        },
      ],
    },
  };

  const t = content[region] || content.AZ;
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="bg-[#FAF8F5] text-[#1A1715]">
      {/* Üst Başlıq Bloku */}
      <section className="bg-gradient-to-b from-[#F3ECE0] to-[#FAF8F5] border-b border-[#B89352]/25 py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto text-center max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#B89352]/40 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#9E7B3E]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#8C6B32]">
              {t.badge}
            </span>
          </div>

          <h1 className="font-luxury text-3xl sm:text-5xl font-bold text-[#1A1715] mb-4">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-[#5A5046] leading-relaxed">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* 4 Böyük Kapsul Kolleksiya Kartı */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
          {t.capsules.map((cap) => (
            <Link
              key={cap.id}
              to={`/shop?category=${cap.filter}`}
              className="group relative overflow-hidden rounded-2xl bg-[#1A1715] border border-[#B89352]/35 shadow-lg aspect-[4/4.3] flex flex-col justify-end"
            >
              <img
                src={cap.image}
                alt={cap.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-85 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1715] via-[#1A1715]/45 to-transparent" />
              <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4B475]/35 group-hover:border-[#D4B475]/80 transition-colors" />

              <div className="relative z-10 p-6 sm:p-8 text-[#FAF8F5]">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.22em] uppercase text-[#D4B475] mb-2">
                  <Layers className="w-3 h-3" />
                  {cap.code}
                </span>
                <h2 className="font-luxury text-2xl sm:text-3xl font-bold mb-2">
                  {cap.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#E6D5B8]/90 max-w-md mb-5 leading-relaxed">
                  {cap.desc}
                </p>

                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#D4B475] group-hover:text-white transition-colors">
                  <span>{t.exploreBtn}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Seçilmiş Məhsullar Zolağı */}
        <div className="mt-16 pt-12 border-t border-[#B89352]/25">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-[#1A1715]">
              {t.featuredTitle}
            </h3>
            <Link
              to="/shop"
              className="text-xs font-bold tracking-[0.16em] uppercase text-[#9E7B3E] hover:text-[#1A1715] flex items-center gap-1.5"
            >
              <span>{t.exploreBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {featuredProducts.map((item) => (
              <Link
                key={item.id}
                to="/shop"
                className="group rounded-xl bg-[#F4EDE2] border border-[#B89352]/30 p-3.5 flex items-center gap-4 hover:border-[#9E7B3E] transition-all"
              >
                <img
                  src={item.image}
                  alt={item.names[region] || item.names.AZ}
                  className="w-20 h-24 rounded-lg object-cover object-top shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[#8C6B32] font-semibold">
                    {item.sku}
                  </p>
                  <h4 className="font-luxury text-lg font-bold text-[#1A1715] truncate group-hover:text-[#9E7B3E]">
                    {item.names[region] || item.names.AZ}
                  </h4>
                  <p className="font-luxury text-base font-bold text-[#9E7B3E] mt-1">
                    {formatPrice(item.prices)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}