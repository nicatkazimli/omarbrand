import { useState } from "react";
import {
  ShoppingBag,
  Check,
  MapPin,
  AlertCircle,
  MessageCircle,
} from "lucide-react";
import { useRegion } from "../../context/RegionContext";
import { useCart } from "../../context/CartContext";

const FALLBACK_MENSWEAR_IMG =
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85";

const WHATSAPP_NUMBERS = {
  TR: "905825581815",
  AZ: "994513562838",
};

const WA_BUTTON_LABELS = {
  TR: {
    trTitle: "ŞİMDİ AL • TÜRKİYE",
    trBadge: "KAPIDA ÖDE",
    azTitle: "ŞİMDİ AL • AZERBAYCAN",
    azBadge: "KAPIDA ÖDE",
  },
  EN: {
    trTitle: "BUY NOW • TURKEY",
    trBadge: "CASH ON DELIVERY",
    azTitle: "BUY NOW • AZERBAIJAN",
    azBadge: "CASH ON DELIVERY",
  },
  AZ: {
    trTitle: "İNDİ AL • TÜRKİYƏ",
    trBadge: "QAPIDA ÖDƏ",
    azTitle: "İNDİ AL • AZƏRBAYCAN",
    azBadge: "QAPIDA ÖDƏ",
  },
};

export default function ProductCard({ product }) {
  const { region, currentRegion, formatPrice, getPrice } = useRegion();
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[1] || product.sizes?.[0] || "M"
  );
  const [added, setAdded] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);

  const stockCount = product.stock?.[region] ?? 0;
  const isOutOfStock = stockCount === 0;
  const isLowStock = stockCount > 0 && stockCount <= 3;

  const otherAvailableRegions = Object.entries(product.stock || {})
    .filter(([code, qty]) => code !== region && qty > 0)
    .map(([code, qty]) => `${code} (${qty})`);

  const handleAddToBag = () => {
    if (isOutOfStock) return;
    addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const handleDirectWhatsApp = (targetCountry) => {
    const phone = WHATSAPP_NUMBERS[targetCountry];
    const name =
      product.names?.[region] ||
      product.names?.AZ ||
      product.names?.EN ||
      "Məhsul";
    const skuText = product.sku ? ` [${product.sku}]` : "";
    const sizeText = selectedSize || product.sizes?.[0] || "-";
    const priceVal = getPrice ? getPrice(product.prices) : "";
    const priceText = priceVal ? `${currentRegion.currency}${priceVal}` : "";

    const msg =
      targetCountry === "TR"
        ? region === "EN"
          ? `Hello, OMAR BRAND (Turkey line) order:\n• ${name}${skuText}\n• Size: ${sizeText}\n• Price: ${priceText}`
          : `Merhaba, OMAR BRAND (Türkiye hattı) sipariş:\n• ${name}${skuText}\n• Beden: ${sizeText}\n• Fiyat: ${priceText}`
        : region === "EN"
        ? `Hello, OMAR BRAND (Azerbaijan line) order:\n• ${name}${skuText}\n• Size: ${sizeText}\n• Price: ${priceText}`
        : `Salam, OMAR BRAND (Azərbaycan xətti) sifariş:\n• ${name}${skuText}\n• Ölçü: ${sizeText}\n• Qiymət: ${priceText}`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const { trTitle, trBadge, azTitle, azBadge } =
    WA_BUTTON_LABELS[region] || WA_BUTTON_LABELS.AZ;

  return (
    <article className="group relative flex flex-col rounded-xl bg-gradient-to-b from-[#FAF8F5] to-[#F3ECE0] border border-[#B89352]/30 overflow-hidden shadow-[0_10px_30px_rgba(26,23,21,0.07)] hover:shadow-[0_22px_50px_rgba(158,123,62,0.22)] hover:-translate-y-1.5 transition-all duration-500">
      <style>{`
        @keyframes omarWaWaveSweep {
          0% {
            transform: translateX(-145%) skewX(-24deg);
          }
          58%, 100% {
            transform: translateX(280%) skewX(-24deg);
          }
        }
        @keyframes omarWaPulseRing {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(212, 180, 117, 0.45);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(212, 180, 117, 0);
          }
        }
        .omar-wa-btn-tr {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #161311 0%, #2B231C 52%, #8C6B32 100%);
          box-shadow:
            0 10px 22px rgba(26, 23, 21, 0.24),
            inset 0 1px 0 rgba(255, 244, 214, 0.28);
        }
        .omar-wa-btn-az {
          position: relative;
          overflow: hidden;
          background: linear-gradient(120deg, #7D5D28 0%, #B89352 48%, #1F1A16 100%);
          box-shadow:
            0 10px 22px rgba(158, 123, 62, 0.28),
            inset 0 1px 0 rgba(255, 250, 235, 0.42);
        }
        .omar-wa-btn-tr::before,
        .omar-wa-btn-az::before {
          content: "";
          position: absolute;
          top: -20%;
          left: 0;
          width: 48%;
          height: 140%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 248, 226, 0.16) 25%,
            rgba(255, 252, 240, 0.55) 50%,
            rgba(212, 180, 117, 0.22) 75%,
            transparent
          );
          animation: omarWaWaveSweep 3.1s cubic-bezier(0.22, 1, 0.36, 1) infinite;
          pointer-events: none;
        }
        .omar-wa-btn-az::before {
          animation-delay: 1.55s;
        }
        .omar-wa-btn-tr:hover,
        .omar-wa-btn-az:hover {
          transform: translateY(-1.5px);
          filter: brightness(1.08);
        }
        .omar-wa-icon-pulse {
          animation: omarWaPulseRing 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Üst Şəkil Bloku */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E5D9C5]">
        <img
          src={imgSrc}
          alt={product.names[region] || product.names.AZ}
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_MENSWEAR_IMG)}
          className={`w-full h-full object-cover object-top transition-transform duration-700 ease-out ${
            isOutOfStock
              ? "grayscale-[45%] opacity-80"
              : "group-hover:scale-105"
          }`}
        />

        {/* Daxili Zərif Qızılı Çərçivə */}
        <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#D4B475]/35 group-hover:border-[#D4B475]/80 transition-all duration-500" />

        {/* Yuxarı Sol: Yeni / SKU Etiketi */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-sm bg-[#1A1715]/90 backdrop-blur-xs text-[#D4B475] text-[9px] font-bold tracking-[0.2em] uppercase border border-[#B89352]/40">
              NEW • 2026
            </span>
          )}
          <span className="px-2 py-0.5 rounded-sm bg-[#FAF8F5]/88 backdrop-blur-xs text-[#5A5046] text-[9px] font-semibold tracking-[0.14em] uppercase">
            {product.sku}
          </span>
        </div>

        {/* Yuxarı Sağ: Canlı Region Stok Statusu */}
        <div className="absolute top-4 right-4 z-10">
          {isOutOfStock ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1A1715]/90 text-rose-300 text-[10px] font-semibold tracking-wider border border-rose-400/30">
              <AlertCircle className="w-3 h-3" />
              {currentRegion.ui.outOfStock}
            </span>
          ) : isLowStock ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1A1715]/90 text-[#D4B475] text-[10px] font-semibold tracking-wider border border-[#D4B475]/45">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {currentRegion.ui.lowStock} {stockCount} {currentRegion.ui.units}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF8F5]/92 backdrop-blur-xs text-[#1A1715] text-[10px] font-semibold tracking-wider border border-[#B89352]/40 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              {currentRegion.ui.inStockPrefix} {stockCount}{" "}
              {currentRegion.ui.units}
            </span>
          )}
        </div>

        {/* Aşağı Hissə: Anbar Məlumatı Barı */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1715]/90 via-[#1A1715]/60 to-transparent px-4 pt-6 pb-3 flex items-center justify-between text-[10px] text-[#E6D5B8]">
          <span className="inline-flex items-center gap-1 tracking-[0.12em] uppercase">
            <MapPin className="w-3 h-3 text-[#D4B475]" />
            {currentRegion.warehouseName}
          </span>
          <span className="font-bold text-[#D4B475]">{region} HUB</span>
        </div>
      </div>

      {/* Aşağı Məzmun Bloku */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-luxury text-xl sm:text-2xl font-bold text-[#1A1715] leading-snug group-hover:text-[#9E7B3E] transition-colors">
              {product.names[region] || product.names.AZ}
            </h3>
            <span className="font-luxury text-xl sm:text-2xl font-bold text-[#9E7B3E] shrink-0">
              {formatPrice(product.prices)}
            </span>
          </div>

          <p className="text-xs text-[#5A5046] leading-relaxed line-clamp-2">
            {product.descriptions[region] || product.descriptions.AZ}
          </p>

          {isOutOfStock && otherAvailableRegions.length > 0 && (
            <div className="mt-2.5 px-2.5 py-1.5 rounded-md bg-[#EFE6D8] border border-[#B89352]/30 text-[10px] text-[#5A5046]">
              <span className="font-semibold text-[#8C6B32]">
                {currentRegion.ui.otherWarehouses}{" "}
              </span>
              <span className="font-bold text-[#1A1715]">
                {otherAvailableRegions.join(" • ")}
              </span>
            </div>
          )}
        </div>

        {/* Ölçü Seçimi + Səbət Düyməsi + WhatsApp Düymələri */}
        <div className="space-y-3 pt-2 border-t border-[#B89352]/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6B5E52]">
              SIZE
            </span>
            <div className="flex flex-wrap items-center justify-end gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[30px] h-7 px-2 rounded text-[11px] font-bold transition-all cursor-pointer ${
                    selectedSize === size && !isOutOfStock
                      ? "bg-[#1A1715] text-[#D4B475] border border-[#1A1715] shadow-xs"
                      : "bg-[#FAF8F5] text-[#4A423B] border border-[#B89352]/35 hover:border-[#9E7B3E] disabled:opacity-40"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleAddToBag}
            className={`omar-cta-btn w-full py-3 px-4 rounded-sm text-[11px] font-bold tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
              isOutOfStock
                ? "bg-[#E5DDD0] text-[#8C8074] border border-[#B89352]/20 cursor-not-allowed"
                : added
                ? "bg-emerald-800 text-white border border-emerald-700"
                : "bg-[#1A1715] text-[#FAF8F5] hover:bg-gradient-to-r hover:from-[#9E7B3E] hover:to-[#B89352] active:scale-[0.98] shadow-sm"
            }`}
          >
            {isOutOfStock ? (
              <span>{currentRegion.ui.outOfStock}</span>
            ) : added ? (
              <>
                <Check className="w-4 h-4 text-[#D4B475]" />
                <span>OK • {selectedSize}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-[#D4B475]" />
                <span>{currentRegion.ui.addToBag}</span>
              </>
            )}
          </button>

          <div className="grid grid-cols-1 gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => handleDirectWhatsApp("TR")}
              className="omar-wa-btn-tr group/wa w-full py-2.5 px-3 text-[#FAF8F5] rounded-lg active:scale-[0.98] transition-all duration-300 flex items-center justify-between gap-2 cursor-pointer border border-[#E6D5B8]/65"
            >
              <span className="relative z-10 flex items-center gap-2 min-w-0">
                <span className="omar-wa-icon-pulse w-7 h-7 rounded-md bg-[#D4B475]/20 border border-[#E6D5B8]/45 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3.5 h-3.5 text-[#FFF4D6]" />
                </span>
                <span className="flex flex-col items-start text-left min-w-0">
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] uppercase leading-tight truncate w-full text-white">
                    {trTitle}
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#E6D5B8] mt-0.5">
                    {trBadge}
                  </span>
                </span>
              </span>
              <span className="relative z-10 px-2 py-0.5 rounded bg-black/35 border border-[#E6D5B8]/35 text-[9px] text-[#FFF4D6] font-semibold whitespace-nowrap shrink-0">
                +90 (582) 558 18 15
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleDirectWhatsApp("AZ")}
              className="omar-wa-btn-az group/wa w-full py-2.5 px-3 text-white rounded-lg active:scale-[0.98] transition-all duration-300 flex items-center justify-between gap-2 cursor-pointer border border-[#FFF1CE]/60"
            >
              <span className="relative z-10 flex items-center gap-2 min-w-0">
                <span className="omar-wa-icon-pulse w-7 h-7 rounded-md bg-white/15 border border-white/35 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3.5 h-3.5 text-white" />
                </span>
                <span className="flex flex-col items-start text-left min-w-0">
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] uppercase leading-tight truncate w-full text-white">
                    {azTitle}
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#FFF3D6] mt-0.5">
                    {azBadge}
                  </span>
                </span>
              </span>
              <span className="relative z-10 px-2 py-0.5 rounded bg-black/30 border border-white/30 text-[9px] text-white font-semibold whitespace-nowrap shrink-0">
                0513562838
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
