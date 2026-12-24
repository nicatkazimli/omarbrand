import { useState, useEffect, useMemo } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  Warehouse,
  MessageCircle,
  PackageCheck,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useRegion } from "../../context/RegionContext";

const WHATSAPP_NUMBERS = {
  TR: "905825581815",
  AZ: "994513562838",
};

const TRANSLATIONS = {
  AZ: {
    title: "Sizin Səbətiniz",
    emptyTitle: "Səbətiniz hələ boşdur",
    emptyDesc:
      "Seçilmiş regionun anbarından premium kişi geyimlərini kəşf edin.",
    continueShopping: "ALIŞ-VERİŞƏ DAVAM ET",
    shippingLabel: "Ekspress Çatdırılma",
    shippingFree: "ÖDƏNİŞSİZ",
    subtotalLabel: "Ümumi Məbləğ",
    waTurkey: "Whatsappla Rəsmiləşdir • Türkiyə",
    waTurkeyBadge: "Kapıda öde",
    waAzerbaijan: "Whatsappla Rəsmiləşdir • Azərbaycan",
    waAzerbaijanBadge: "Qapıda ödə",
    orderSentTitle: "Sifariş Kartı Hazırlandı!",
    orderSentDesc:
      "Səbətdəki bütün məhsullar WhatsApp sifariş mesajına əlavə olundu.",
    outInHub: "Bu anbarda bitib",
    itemsCountLabel: "Məhsul sayı:",
    cardTitle: "SİFARİŞ KARTI",
    distinctItems: "fərqli məhsul",
    waHeaderTR: "OMAR BRAND — YENİ SİFARİŞ (TÜRKİYƏ XƏTTİ)",
    waHeaderAZ: "OMAR BRAND — YENİ SİFARİŞ (AZƏRBAYCAN XƏTTİ)",
    waRegion: "Region / Anbar",
    waTotalPieces: "Ümumi ədəd",
    waSize: "Ölçü",
    waQty: "Say",
    waUnit: "ədəd",
    waPrice: "Qiymət",
    waTotal: "Yekun Məbləğ",
    waShipping: "Çatdırılma",
    defaultProduct: "Məhsul",
  },
  TR: {
    title: "Alışveriş Sepetiniz",
    emptyTitle: "Sepetiniz henüz boş",
    emptyDesc:
      "Seçili bölgenin deposundan seçkin erkek giyim parçalarını keşfedin.",
    continueShopping: "ALIŞVERİŞE DEVAM ET",
    shippingLabel: "Ekspres Kargo",
    shippingFree: "ÜCRETSİZ",
    subtotalLabel: "Ara Toplam",
    waTurkey: "WhatsApp ile Onayla • Türkiye",
    waTurkeyBadge: "Kapıda öde",
    waAzerbaijan: "WhatsApp ile Onayla • Azerbaycan",
    waAzerbaijanBadge: "Qapıda ödə",
    orderSentTitle: "Sipariş Kartı Hazırlandı!",
    orderSentDesc:
      "Sepetteki tüm ürünler WhatsApp sipariş mesajına eklendi.",
    outInHub: "Bu depoda tükendi",
    itemsCountLabel: "Ürün adedi:",
    cardTitle: "SİPARİŞ KARTI",
    distinctItems: "farklı ürün",
    waHeaderTR: "OMAR BRAND — YENİ SİPARİŞ (TÜRKİYE HATTI)",
    waHeaderAZ: "OMAR BRAND — YENİ SİFARİŞ (AZERBAYCAN HATTI)",
    waRegion: "Bölge / Depo",
    waTotalPieces: "Toplam adet",
    waSize: "Beden",
    waQty: "Adet",
    waUnit: "adet",
    waPrice: "Fiyat",
    waTotal: "Genel Toplam",
    waShipping: "Kargo",
    defaultProduct: "Ürün",
  },
  EN: {
    title: "Your Shopping Bag",
    emptyTitle: "Your bag is currently empty",
    emptyDesc:
      "Explore tailored menswear essentials available in your regional hub.",
    continueShopping: "CONTINUE SHOPPING",
    shippingLabel: "Express Courier",
    shippingFree: "COMPLIMENTARY",
    subtotalLabel: "Estimated Total",
    waTurkey: "Order via WhatsApp • Turkey",
    waTurkeyBadge: "Cash on delivery",
    waAzerbaijan: "Order via WhatsApp • Azerbaijan",
    waAzerbaijanBadge: "Cash on delivery",
    orderSentTitle: "Order Card Prepared!",
    orderSentDesc:
      "All items in your bag have been formatted into your WhatsApp order.",
    outInHub: "Out of stock in hub",
    itemsCountLabel: "Total pieces:",
    cardTitle: "ORDER SUMMARY",
    distinctItems: "distinct items",
    waHeaderTR: "OMAR BRAND — NEW ORDER (TURKEY LINE)",
    waHeaderAZ: "OMAR BRAND — NEW ORDER (AZERBAIJAN LINE)",
    waRegion: "Region / Hub",
    waTotalPieces: "Total pieces",
    waSize: "Size",
    waQty: "Qty",
    waUnit: "pcs",
    waPrice: "Price",
    waTotal: "Estimated Total",
    waShipping: "Shipping",
    defaultProduct: "Item",
  },
};

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    subtotal,
  } = useCart();

  const { region, currentRegion, getPrice } = useRegion();
  const [lastOrderTarget, setLastOrderTarget] = useState(null);

  const t = TRANSLATIONS[region] || TRANSLATIONS.EN;

  useEffect(() => {
    if (!isCartOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const formattedSubtotal = useMemo(() => {
    return `${currentRegion.currency}${Number(subtotal || 0).toLocaleString(
      "en-US"
    )}`;
  }, [currentRegion.currency, subtotal]);

  if (!isCartOpen) return null;

  const getLocalizedName = (item) =>
    item.names?.[region] || item.names?.AZ || item.names?.EN || t.defaultProduct;

  const buildWhatsAppMessage = (targetCountry) => {
    const currency = currentRegion.currency;
    const header =
      targetCountry === "TR" ? t.waHeaderTR : t.waHeaderAZ;

    const lines = cartItems.map((item, index) => {
      const unitPrice = getPrice(item.prices);
      const lineTotal = unitPrice * item.quantity;
      const productName = getLocalizedName(item);
      const skuText = item.sku ? ` [${item.sku}]` : "";

      return `${index + 1}. ${productName}${skuText}
- ${t.waSize}: ${item.size} | ${t.waQty}: ${item.quantity} ${t.waUnit}
- ${t.waPrice}: ${currency}${unitPrice.toLocaleString("en-US")} × ${
        item.quantity
      } = ${currency}${lineTotal.toLocaleString("en-US")}`;
    });

    return [
      `✨ *${header}* ✨`,
      `📍 ${t.waRegion}: ${currentRegion.warehouseName} (${region})`,
      `📦 ${t.waTotalPieces}: ${totalItems} ${t.waUnit} (${cartItems.length} ${t.distinctItems})`,
      `--------------------------------`,
      ...lines,
      `--------------------------------`,
      `💰 *${t.waTotal}:* ${formattedSubtotal}`,
      `🚚 *${t.waShipping}:* ${t.shippingFree}`,
    ].join("\n");
  };

  const handleWhatsAppCheckout = (targetCountry) => {
    if (cartItems.length === 0) return;

    const phone = WHATSAPP_NUMBERS[targetCountry];
    const message = buildWhatsAppMessage(targetCountry);
    const encodedText = encodeURIComponent(message);
    const waUrl = `https://wa.me/${phone}?text=${encodedText}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");

    setLastOrderTarget(targetCountry);
    setTimeout(() => {
      clearCart();
      setLastOrderTarget(null);
      setIsCartOpen(false);
    }, 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <style>{`
        @keyframes omarDrawerSlide {
          from {
            opacity: 0.7;
            transform: translate3d(100%, 0, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes omarBackdropFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .omar-drawer-enter {
          animation: omarDrawerSlide 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .omar-backdrop-enter {
          animation: omarBackdropFade 0.25s ease-out both;
        }
      `}</style>

      <div
        onClick={() => setIsCartOpen(false)}
        className="omar-backdrop-enter fixed inset-0 bg-[#1A1715]/65 backdrop-blur-xs"
      />

      <aside className="omar-drawer-enter relative z-10 w-full max-w-md bg-gradient-to-b from-[#FAF8F5] via-[#F4EDE2] to-[#FAF8F5] h-full flex flex-col border-l border-[#B89352]/40 shadow-2xl">
        {/* Üst Başlıq */}
        <div className="px-5 py-4 bg-[#1A1715] text-[#FAF8F5] border-b border-[#B89352]/35 flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-luxury text-xl sm:text-2xl font-bold tracking-wide text-[#E6D5B8]">
              {t.title} ({totalItems})
            </h2>
            <p className="text-[10px] tracking-[0.16em] uppercase text-[#D4B475] flex items-center gap-1.5 mt-0.5">
              <Warehouse className="w-3 h-3 shrink-0" />
              <span>
                {currentRegion.warehouseName} • {currentRegion.flagText}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close Cart"
            className="p-2 rounded-full text-[#E6D5B8] hover:bg-[#B89352]/20 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orta Məzmun */}
        <div className="flex-grow overflow-y-auto px-5 py-5 space-y-4">
          {lastOrderTarget ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <div className="w-16 h-16 rounded-full bg-emerald-900/10 border border-emerald-700/30 flex items-center justify-center text-emerald-800 mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-[#1A1715] mb-2">
                {t.orderSentTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5046] leading-relaxed max-w-xs mb-3">
                {t.orderSentDesc}
              </p>
              <span className="px-3 py-1 rounded-full bg-[#1A1715] text-[#D4B475] text-[11px] font-bold tracking-wider">
                {lastOrderTarget === "TR"
                  ? "Türkiye • +90 (582) 558 18 15"
                  : "Azərbaycan • +994 51 356 28 38"}
              </span>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <div className="w-16 h-16 rounded-full bg-[#EFE6D8] border border-[#B89352]/40 flex items-center justify-center text-[#9E7B3E] mb-4">
                <ShoppingBag className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h3 className="font-luxury text-2xl font-bold text-[#1A1715] mb-2">
                {t.emptyTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5046] max-w-xs mb-6 leading-relaxed">
                {t.emptyDesc}
              </p>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-3 bg-[#1A1715] text-[#D4B475] text-xs font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-[#9E7B3E] hover:text-white transition-colors cursor-pointer"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : (
            <>
              {/* Səbətdəki Məhsulların Qısa Xülasə Kartı */}
              <div className="rounded-xl bg-[#EFE6D8]/80 border border-[#B89352]/35 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.14em] uppercase text-[#8C6B32] mb-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <PackageCheck className="w-3.5 h-3.5 text-[#9E7B3E]" />
                    {t.cardTitle} ({cartItems.length})
                  </span>
                  <span>
                    {t.itemsCountLabel} {totalItems}
                  </span>
                </div>

                <div className="space-y-1.5 text-[11px] text-[#3A322C] border-t border-[#B89352]/20 pt-2">
                  {cartItems.map((item, idx) => {
                    const unitPrice = getPrice(item.prices);
                    return (
                      <div
                        key={`summary-${item.id}-${item.size}`}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="truncate font-medium">
                          {idx + 1}. {getLocalizedName(item)}{" "}
                          <strong className="text-[#9E7B3E]">
                            ({item.size} × {item.quantity})
                          </strong>
                        </span>
                        <span className="font-bold text-[#1A1715] shrink-0">
                          {currentRegion.currency}
                          {(unitPrice * item.quantity).toLocaleString("en-US")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hər Bir Məhsulun Ətraflı İdarə Kartı */}
              {cartItems.map((item) => {
                const unitPrice = getPrice(item.prices);
                const regionStock = item.stock?.[region] ?? 0;
                const itemName = getLocalizedName(item);

                return (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-3.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#B89352]/30 hover:border-[#B89352]/65 transition-colors shadow-2xs"
                  >
                    <img
                      src={item.image}
                      alt={itemName}
                      className="w-20 h-24 rounded-lg object-cover object-top bg-[#E5D9C5] shrink-0 border border-[#B89352]/25"
                    />

                    <div className="flex-grow flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-luxury text-base sm:text-lg font-bold text-[#1A1715] leading-snug truncate">
                            {itemName}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id, item.size)}
                            aria-label="Remove item"
                            className="text-[#8C8074] hover:text-rose-700 transition-colors p-0.5 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 mt-1 text-[11px] text-[#6B5E52]">
                          <span className="px-2 py-0.5 rounded bg-[#EFE7DA] border border-[#B89352]/30 font-bold text-[#1A1715]">
                            {item.size}
                          </span>
                          <span>•</span>
                          <span className="font-semibold text-[#9E7B3E]">
                            {currentRegion.currency}
                            {unitPrice.toLocaleString("en-US")}
                          </span>
                        </div>

                        {regionStock === 0 && (
                          <p className="text-[10px] text-rose-700 font-semibold mt-1">
                            {t.outInHub}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#B89352]/15">
                        <div className="inline-flex items-center rounded-md border border-[#B89352]/40 bg-[#F4EDE2]">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(item.id, item.size, -1)
                            }
                            className="p-1.5 text-[#1A1715] hover:text-[#9E7B3E] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#1A1715]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            disabled={
                              regionStock <= 0 || item.quantity >= regionStock
                            }
                            onClick={() =>
                              updateQuantity(item.id, item.size, 1)
                            }
                            className="p-1.5 text-[#1A1715] hover:text-[#9E7B3E] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-luxury text-base font-bold text-[#1A1715]">
                          {currentRegion.currency}
                          {(unitPrice * item.quantity).toLocaleString("en-US")}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Alt Yekun & 2 Ədəd WhatsApp Rəsmiləşdirmə Düyməsi */}
        {cartItems.length > 0 && !lastOrderTarget && (
          <div className="p-5 bg-[#FAF8F5] border-t border-[#B89352]/35 space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs text-[#5A5046]">
              <span>{t.shippingLabel}</span>
              <span className="font-bold tracking-wider text-emerald-800">
                {t.shippingFree}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#B89352]/20">
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#1A1715]">
                {t.subtotalLabel}
              </span>
              <span className="font-luxury text-2xl font-bold text-[#9E7B3E]">
                {formattedSubtotal}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleWhatsAppCheckout("TR")}
                className="group relative w-full py-3 px-3.5 bg-gradient-to-r from-[#1A1715] via-[#26211D] to-[#1A1715] text-[#FAF8F5] rounded-lg hover:from-[#9E7B3E] hover:via-[#B89352] hover:to-[#8C6B32] active:scale-[0.99] transition-all duration-300 flex items-center justify-between gap-2.5 shadow-[0_10px_24px_rgba(26,23,21,0.22)] cursor-pointer border border-[#D4B475]/55 overflow-hidden"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-md bg-[#D4B475]/15 border border-[#D4B475]/40 flex items-center justify-center shrink-0 group-hover:bg-white/15">
                    <MessageCircle className="w-4 h-4 text-[#E6D5B8] group-hover:text-white" />
                  </span>
                  <span className="flex flex-col items-start text-left min-w-0">
                    <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase leading-tight truncate w-full">
                      {t.waTurkey}
                    </span>
                    <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#D4B475] group-hover:text-white/95 mt-0.5">
                      {t.waTurkeyBadge}
                    </span>
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#D4B475]/15 border border-[#D4B475]/35 text-[10px] text-[#E6D5B8] group-hover:bg-white/15 group-hover:text-white font-semibold tracking-wide whitespace-nowrap shrink-0">
                  +90 (582) 558 18 15
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleWhatsAppCheckout("AZ")}
                className="group relative w-full py-3 px-3.5 bg-gradient-to-r from-[#8C6B32] via-[#B89352] to-[#9E7B3E] text-white rounded-lg hover:from-[#1A1715] hover:via-[#26211D] hover:to-[#1A1715] active:scale-[0.99] transition-all duration-300 flex items-center justify-between gap-2.5 shadow-[0_10px_24px_rgba(158,123,62,0.28)] cursor-pointer border border-[#F3E2BE]/45 overflow-hidden"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-md bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </span>
                  <span className="flex flex-col items-start text-left min-w-0">
                    <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase leading-tight truncate w-full">
                      {t.waAzerbaijan}
                    </span>
                    <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#FFF3D6] mt-0.5">
                      {t.waAzerbaijanBadge}
                    </span>
                  </span>
                </span>
                <span className="px-2.5 py-1 rounded-md bg-black/20 border border-white/25 text-[10px] text-white font-semibold tracking-wide whitespace-nowrap shrink-0">
                  0513562838
                </span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}