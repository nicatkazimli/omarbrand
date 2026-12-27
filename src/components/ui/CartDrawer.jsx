import { useState, useEffect, useMemo, useRef } from "react";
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
  ChevronDown,
  ChevronUp,
  MapPin,
  Search,
  Truck,
  CreditCard,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useRegion } from "../../context/RegionContext";

const WHATSAPP_NUMBERS = {
  TR: "905825581815",
  AZ: "994513562838",
};

const WORLD_COUNTRIES = [
  "Azerbaijan",
  "Turkey",
  "United States",
  "United Kingdom",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Belgium",
  "Switzerland",
  "Austria",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Poland",
  "Czechia",
  "Hungary",
  "Romania",
  "Bulgaria",
  "Greece",
  "Portugal",
  "Ireland",
  "Ukraine",
  "Georgia",
  "Kazakhstan",
  "Uzbekistan",
  "Kyrgyzstan",
  "Turkmenistan",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Jordan",
  "Egypt",
  "Morocco",
  "Tunisia",
  "Israel",
  "Cyprus",
  "Canada",
  "Mexico",
  "Brazil",
  "Argentina",
  "Chile",
  "Colombia",
  "Peru",
  "Australia",
  "New Zealand",
  "Japan",
  "South Korea",
  "China",
  "Hong Kong",
  "Taiwan",
  "Singapore",
  "Malaysia",
  "Thailand",
  "Vietnam",
  "Indonesia",
  "India",
  "Pakistan",
  "South Africa",
  "Nigeria",
  "Kenya",
];

const TRANSLATIONS = {
  AZ: {
    title: "Sizin Səbətiniz",
    emptyTitle: "Səbətiniz hələ boşdur",
    emptyDesc:
      "Seçilmiş regionun anbarından premium kişi geyimlərini kəşf edin.",
    continueShopping: "ALIŞ-VERİŞƏ DAVAM ET",
    shippingLabel: "Çatdırılma üsulu",
    shippingMethod: "Ekspress çatdırılma • 1–3 gün",
    shippingFree: "ÖDƏNİŞSİZ",
    subtotalLabel: "Cəmi",
    waTurkey: "Whatsappla Rəsmiləşdir • Türkiyə",
    waTurkeyBadge: "Kapıda öde",
    waAzerbaijan: "Whatsappla Rəsmiləşdir • Azərbaycan",
    waAzerbaijanBadge: "Qapıda ödə",
    orderSentTitle: "Sifariş Kartı Hazırlandı!",
    orderSentDesc:
      "Məhsullar və çatdırılma ünvanı qutu formatında WhatsApp mesajına əlavə olundu.",
    outInHub: "Bu anbarda bitib",
    itemsCountLabel: "Məhsul sayı:",
    cardTitle: "Sifarişin məzmunu",
    productsLabel: "Məhsullar",
    distinctItems: "fərqli məhsul",
    addressTitle: "Çatdırılma ünvanı",
    countryLabel: "Ölkə",
    countrySearchPlaceholder: "Ölkə axtar...",
    countryNotFound: "Ölkə tapılmadı",
    firstNamePlaceholder: "Ad",
    lastNamePlaceholder: "Soyad",
    streetPlaceholder: "Ünvan (küçə, ev, mənzil)",
    postalPlaceholder: "Poçt indeksi (vacib deyil)",
    cityPlaceholder: "Şəhər / rayon",
    requiredField: "Bu xananı doldurun",
    requiredMessage: "Zəhmət olmasa məlumatlarınızı qeyd edin",
    paymentTitle: "Ödəniş",
    paymentSubtitle: "Ödəniş qapıda, kuryerə nağd və ya kartla edilir.",
    paymentCod: "Qapıda ödəniş (nağd / kart)",
    paymentCodDesc:
      "Sifarişi kuryerə qapıda nağd və ya kartla ödəyirsiniz. Onlayn kart məlumatı tələb olunmur.",
    waHeaderTR: "OMAR BRAND — YENİ SİFARİŞ (TÜRKİYƏ XƏTTİ)",
    waHeaderAZ: "OMAR BRAND — YENİ SİFARİŞ (AZƏRBAYCAN XƏTTİ)",
    waBoxProducts: "MƏHSULLAR QUTUSU",
    waBoxAddress: "ÇATDIRILMA ÜNVANI QUTUSU",
    waRegion: "Region / Anbar",
    waTotalPieces: "Ümumi ədəd",
    waSize: "Ölçü",
    waQty: "Say",
    waUnit: "ədəd",
    waPrice: "Qiymət",
    waTotal: "Cəmi",
    waShipping: "Çatdırılma",
    waPayment: "Ödəniş",
    waCountry: "Ölkə",
    waFullName: "Ad Soyad",
    waStreet: "Ünvan (küçə, ev, mənzil)",
    waCity: "Şəhər / rayon",
    waPostal: "Poçt indeksi",
    waNotEntered: "Qeyd edilməyib",
    defaultProduct: "Məhsul",
  },
  TR: {
    title: "Alışveriş Sepetiniz",
    emptyTitle: "Sepetiniz henüz boş",
    emptyDesc:
      "Seçili bölgenin deposundan seçkin erkek giyim parçalarını keşfedin.",
    continueShopping: "ALIŞVERİŞE DEVAM ET",
    shippingLabel: "Teslimat yöntemi",
    shippingMethod: "Ekspres kargo • 1–3 gün",
    shippingFree: "ÜCRETSİZ",
    subtotalLabel: "Toplam",
    waTurkey: "WhatsApp ile Onayla • Türkiye",
    waTurkeyBadge: "Kapıda öde",
    waAzerbaijan: "WhatsApp ile Onayla • Azerbaycan",
    waAzerbaijanBadge: "Qapıda ödə",
    orderSentTitle: "Sipariş Kartı Hazırlandı!",
    orderSentDesc:
      "Ürünler ve teslimat adresi kutu formatında WhatsApp mesajına eklendi.",
    outInHub: "Bu depoda tükendi",
    itemsCountLabel: "Ürün adedi:",
    cardTitle: "Sipariş içeriği",
    productsLabel: "Ürünler",
    distinctItems: "farklı ürün",
    addressTitle: "Teslimat adresi",
    countryLabel: "Ülke",
    countrySearchPlaceholder: "Ülke ara...",
    countryNotFound: "Ülke bulunamadı",
    firstNamePlaceholder: "Ad",
    lastNamePlaceholder: "Soyad",
    streetPlaceholder: "Adres (sokak, bina, daire)",
    postalPlaceholder: "Posta kodu (isteğe bağlı)",
    cityPlaceholder: "Şehir / ilçe",
    requiredField: "Bu alanı doldurun",
    requiredMessage: "Lütfen bilgilerinizi giriniz",
    paymentTitle: "Ödeme",
    paymentSubtitle: "Ödeme kapıda, kuryeye nakit veya kartla yapılır.",
    paymentCod: "Kapıda ödeme (nakit / kart)",
    paymentCodDesc:
      "Siparişi kuryeye kapıda nakit veya kartla ödersiniz. Online kart bilgisi gerekmez.",
    waHeaderTR: "OMAR BRAND — YENİ SİPARİŞ (TÜRKİYE HATTI)",
    waHeaderAZ: "OMAR BRAND — YENİ SİPARİŞ (AZERBAYCAN HATTI)",
    waBoxProducts: "ÜRÜNLER KUTUSU",
    waBoxAddress: "TESLİMAT ADRESİ KUTUSU",
    waRegion: "Bölge / Depo",
    waTotalPieces: "Toplam adet",
    waSize: "Beden",
    waQty: "Adet",
    waUnit: "adet",
    waPrice: "Fiyat",
    waTotal: "Toplam",
    waShipping: "Kargo",
    waPayment: "Ödeme",
    waCountry: "Ülke",
    waFullName: "Ad Soyad",
    waStreet: "Adres (sokak, bina, daire)",
    waCity: "Şehir / ilçe",
    waPostal: "Posta kodu",
    waNotEntered: "Belirtilmedi",
    defaultProduct: "Ürün",
  },
  EN: {
    title: "Your Shopping Bag",
    emptyTitle: "Your bag is currently empty",
    emptyDesc:
      "Explore tailored menswear essentials available in your regional hub.",
    continueShopping: "CONTINUE SHOPPING",
    shippingLabel: "Shipping method",
    shippingMethod: "Express courier • 1–3 days",
    shippingFree: "COMPLIMENTARY",
    subtotalLabel: "Total",
    waTurkey: "Order via WhatsApp • Turkey",
    waTurkeyBadge: "Cash on delivery",
    waAzerbaijan: "Order via WhatsApp • Azerbaijan",
    waAzerbaijanBadge: "Cash on delivery",
    orderSentTitle: "Order Card Prepared!",
    orderSentDesc:
      "Items and delivery address were formatted into your WhatsApp order.",
    outInHub: "Out of stock in hub",
    itemsCountLabel: "Total pieces:",
    cardTitle: "Order summary",
    productsLabel: "Items",
    distinctItems: "distinct items",
    addressTitle: "Delivery address",
    countryLabel: "Country",
    countrySearchPlaceholder: "Search country...",
    countryNotFound: "No country found",
    firstNamePlaceholder: "First name",
    lastNamePlaceholder: "Last name",
    streetPlaceholder: "Address (street, building, apt)",
    postalPlaceholder: "Postal code (optional)",
    cityPlaceholder: "City / district",
    requiredField: "Please fill in this field",
    requiredMessage: "Please enter your details",
    paymentTitle: "Payment",
    paymentSubtitle: "Pay the courier on delivery by cash or card.",
    paymentCod: "Cash / card on delivery",
    paymentCodDesc:
      "Pay on delivery by cash or card. No online card details required.",
    waHeaderTR: "OMAR BRAND — NEW ORDER (TURKEY LINE)",
    waHeaderAZ: "OMAR BRAND — NEW ORDER (AZERBAIJAN LINE)",
    waBoxProducts: "ITEMS BOX",
    waBoxAddress: "DELIVERY ADDRESS BOX",
    waRegion: "Region / Hub",
    waTotalPieces: "Total pieces",
    waSize: "Size",
    waQty: "Qty",
    waUnit: "pcs",
    waPrice: "Price",
    waTotal: "Total",
    waShipping: "Shipping",
    waPayment: "Payment",
    waCountry: "Country",
    waFullName: "Full name",
    waStreet: "Address (street, building, apt)",
    waCity: "City / district",
    waPostal: "Postal code",
    waNotEntered: "Not provided",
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
  const [isSummaryOpen, setIsSummaryOpen] = useState(true);

  const [country, setCountry] = useState(
    region === "TR" ? "Turkey" : "Azerbaijan"
  );
  const [countryPickerOpen, setCountryPickerOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [cityDistrict, setCityDistrict] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const addressRef = useRef(null);

  // Poçt indeksi məcburi deyil
  const isFormValid = [firstName, lastName, streetAddress, cityDistrict].every(
    (value) => value.trim()
  );

  const t = TRANSLATIONS[region] || TRANSLATIONS.EN;

  useEffect(() => {
    if (region === "TR") {
      setCountry("Turkey");
    } else if (region === "AZ") {
      setCountry("Azerbaijan");
    }
  }, [region]);

  useEffect(() => {
    if (!isCartOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setCountryPickerOpen(false);
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return WORLD_COUNTRIES;
    return WORLD_COUNTRIES.filter((c) => c.toLowerCase().includes(q));
  }, [countrySearch]);

  const formattedSubtotal = useMemo(() => {
    return `${currentRegion.currency}${Number(subtotal || 0).toLocaleString(
      "en-US"
    )}`;
  }, [currentRegion.currency, subtotal]);

  if (!isCartOpen) return null;

  const getLocalizedName = (item) =>
    item.names?.[region] || item.names?.AZ || item.names?.EN || t.defaultProduct;

  const inputClass = (value) =>
    `omar-checkout-input${
      showErrors && !value.trim() ? " omar-input-error" : ""
    }`;

  const fieldError = (value) =>
    showErrors && !value.trim() ? (
      <p className="text-[10px] text-red-600 font-semibold mt-1">
        {t.requiredField}
      </p>
    ) : null;

  const buildWhatsAppMessage = (targetCountry) => {
    const currency = currentRegion.currency;
    const header = targetCountry === "TR" ? t.waHeaderTR : t.waHeaderAZ;

    const productLines = cartItems.map((item, index) => {
      const unitPrice = getPrice(item.prices);
      const lineTotal = unitPrice * item.quantity;
      const productName = getLocalizedName(item);
      const skuText = item.sku ? ` [${item.sku}]` : "";

      return `▪ ${index + 1}. ${productName}${skuText}
  ${t.waSize}: ${item.size} | ${t.waQty}: ${item.quantity} ${t.waUnit}
  ${t.waPrice}: ${currency}${unitPrice.toLocaleString("en-US")} × ${
        item.quantity
      } = ${currency}${lineTotal.toLocaleString("en-US")}`;
    });

    const fullName =
      [firstName.trim(), lastName.trim()].filter(Boolean).join(" ") ||
      t.waNotEntered;

    const productsBox = [
      `┌─ *${t.waBoxProducts}* ─┐`,
      ...productLines,
      `│ ${t.waTotalPieces}: ${totalItems} ${t.waUnit} (${cartItems.length} ${t.distinctItems})`,
      `│ ${t.waShipping}: ${t.shippingFree}`,
      `│ *${t.waTotal}:* ${formattedSubtotal}`,
      `└────────────────────┘`,
    ].join("\n");

    const addressBox = [
      `┌─ *${t.waBoxAddress}* ─┐`,
      `│ ${t.waFullName}: ${fullName}`,
      `│ ${t.waCountry}: ${country || t.waNotEntered}`,
      `│ ${t.waCity}: ${cityDistrict.trim() || t.waNotEntered}`,
      `│ ${t.waStreet}: ${streetAddress.trim() || t.waNotEntered}`,
      `│ ${t.waPostal}: ${postalCode.trim() || t.waNotEntered}`,
      `│ ${t.waPayment}: ${t.paymentCod}`,
      `└──────────────────────────┘`,
    ].join("\n");

    return [
      `✨ *${header}* ✨`,
      `📍 ${t.waRegion}: ${currentRegion.warehouseName} (${region})`,
      "",
      productsBox,
      "",
      addressBox,
    ].join("\n");
  };

  const handleWhatsAppCheckout = (targetCountry) => {
    if (cartItems.length === 0) return;

    if (!isFormValid) {
      setShowErrors(true);
      addressRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    const phone = WHATSAPP_NUMBERS[targetCountry];
    const message = buildWhatsAppMessage(targetCountry);
    const encodedText = encodeURIComponent(message);
    const waUrl = `https://wa.me/${phone}?text=${encodedText}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");

    setLastOrderTarget(targetCountry);
    setTimeout(() => {
      clearCart();
      setFirstName("");
      setLastName("");
      setStreetAddress("");
      setPostalCode("");
      setCityDistrict("");
      setShowErrors(false);
      setLastOrderTarget(null);
      setIsCartOpen(false);
    }, 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 flex justify-end overflow-hidden"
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
        .omar-drawer-enter {
          animation: omarDrawerSlide 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .omar-backdrop-enter {
          animation: omarBackdropFade 0.25s ease-out both;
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
        .omar-checkout-input {
          width: 100%;
          min-height: 44px;
          padding: 0.65rem 0.85rem;
          border-radius: 0.65rem;
          background: #FAF8F5;
          border: 1px solid rgba(184, 147, 82, 0.42);
          color: #1A1715;
          font-size: 0.82rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .omar-checkout-input:focus {
          outline: none;
          border-color: #9E7B3E;
          box-shadow: 0 0 0 3px rgba(184, 147, 82, 0.18);
        }
        .omar-checkout-input.omar-input-error {
          border-color: #DC2626;
          box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.15);
        }
      `}</style>

      <div
        onClick={() => setIsCartOpen(false)}
        className="omar-backdrop-enter fixed inset-0 bg-[#1A1715]/65 backdrop-blur-xs"
      />

      <aside className="omar-drawer-enter relative z-10 w-full sm:max-w-md md:max-w-lg bg-gradient-to-b from-[#FAF8F5] via-[#F4EDE2] to-[#FAF8F5] h-[100dvh] flex flex-col border-l border-[#B89352]/40 shadow-2xl overflow-x-hidden">
        {/* Üst Başlıq */}
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 bg-[#1A1715] text-[#FAF8F5] border-b border-[#B89352]/35 flex items-center justify-between shrink-0">
          <div className="min-w-0">
            <h2 className="font-luxury text-lg sm:text-2xl font-bold tracking-wide text-[#E6D5B8] truncate">
              {t.title} ({totalItems})
            </h2>
            <p className="text-[10px] tracking-[0.16em] uppercase text-[#D4B475] flex items-center gap-1.5 mt-0.5 truncate">
              <Warehouse className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {currentRegion.warehouseName} • {currentRegion.flagText}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close Cart"
            className="p-2 rounded-full text-[#E6D5B8] hover:bg-[#B89352]/20 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orta Məzmun */}
        <div className="flex-grow overflow-y-auto overflow-x-hidden px-4 sm:px-5 py-4 sm:py-5 space-y-4">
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
              {/* 1. Açılıb-bağlanan Sifarişin məzmunu bloku */}
              <div className="rounded-xl bg-[#EFE6D8]/85 border border-[#B89352]/40 overflow-hidden shadow-2xs">
                <button
                  type="button"
                  onClick={() => setIsSummaryOpen((prev) => !prev)}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-[#E7DAC5]/60 transition-colors"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#1A1715]">
                    <PackageCheck className="w-4 h-4 text-[#9E7B3E] shrink-0" />
                    <span>{t.cardTitle}</span>
                    {isSummaryOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#8C6B32]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#8C6B32]" />
                    )}
                  </span>
                  <span className="font-luxury text-lg font-bold text-[#1A1715] shrink-0">
                    {formattedSubtotal}
                  </span>
                </button>

                {isSummaryOpen && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-[#B89352]/25 space-y-2 text-xs">
                    {cartItems.map((item) => {
                      const unitPrice = getPrice(item.prices);
                      const itemName = getLocalizedName(item);
                      return (
                        <div
                          key={`summary-${item.id}-${item.size}`}
                          className="flex items-center gap-2.5"
                        >
                          <div className="relative shrink-0">
                            <img
                              src={item.image}
                              alt={itemName}
                              className="w-11 h-12 rounded-md object-cover object-top bg-[#E5D9C5] border border-[#B89352]/30"
                            />
                            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#1A1715] text-[#E6D5B8] text-[9px] font-bold flex items-center justify-center">
                              {item.quantity}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-[#1A1715] truncate">
                              {itemName}
                            </p>
                            <p className="text-[10px] text-[#6B5E52]">
                              {item.size} • {t.itemsCountLabel} {item.quantity}
                            </p>
                          </div>
                          <span className="font-bold text-[#1A1715] shrink-0">
                            {currentRegion.currency}
                            {(unitPrice * item.quantity).toLocaleString("en-US")}
                          </span>
                        </div>
                      );
                    })}

                    <div className="pt-2 border-t border-[#B89352]/20 space-y-1 text-[11px]">
                      <div className="flex justify-between text-[#5A5046]">
                        <span>{t.productsLabel}</span>
                        <span className="font-semibold text-[#1A1715]">
                          {formattedSubtotal}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#5A5046]">
                        <span>{t.shippingLabel}</span>
                        <span className="font-bold text-emerald-800">
                          {t.shippingFree}
                        </span>
                      </div>
                      <div className="flex justify-between pt-1 text-xs font-bold text-[#1A1715]">
                        <span>{t.subtotalLabel}</span>
                        <span className="text-[#9E7B3E]">
                          {formattedSubtotal}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Hər Bir Məhsulun Ətraflı İdarə Kartı */}
              {cartItems.map((item) => {
                const unitPrice = getPrice(item.prices);
                const regionStock = item.stock?.[region] ?? 0;
                const itemName = getLocalizedName(item);

                return (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#B89352]/30 hover:border-[#B89352]/65 transition-colors shadow-2xs"
                  >
                    <img
                      src={item.image}
                      alt={itemName}
                      className="w-16 h-20 sm:w-20 sm:h-24 rounded-lg object-cover object-top bg-[#E5D9C5] shrink-0 border border-[#B89352]/25"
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

                      <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#B89352]/15">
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

              {/* 3. Çatdırılma ünvanı (Axtarışlı tam ölkə seçimi + Ad/Soyad/Ünvan/Poçt/Şəhər) */}
              <div
                ref={addressRef}
                className="rounded-xl bg-[#FAF8F5] border border-[#B89352]/38 p-3.5 sm:p-4 space-y-2.5 shadow-2xs"
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#1A1715]">
                  <MapPin className="w-4 h-4 text-[#9E7B3E] shrink-0" />
                  <span>{t.addressTitle}</span>
                </div>

                {showErrors && !isFormValid && (
                  <p
                    role="alert"
                    className="text-[11px] font-bold text-red-600 border-b border-red-600 pb-1.5"
                  >
                    {t.requiredMessage}
                  </p>
                )}

                {/* Axtarışlı Ölkə Seçimi */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setCountryPickerOpen((prev) => !prev)}
                    className="omar-checkout-input flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <span className="min-w-0">
                      <span className="block text-[9px] uppercase tracking-[0.14em] text-[#8C6B32] font-semibold">
                        {t.countryLabel}
                      </span>
                      <span className="block text-xs font-bold text-[#1A1715] truncate">
                        {country}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8C6B32] shrink-0 transition-transform ${
                        countryPickerOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {countryPickerOpen && (
                    <div className="mt-1.5 rounded-xl bg-[#FAF8F5] border border-[#B89352]/55 shadow-xl overflow-hidden">
                      <div className="p-2 border-b border-[#B89352]/25 bg-[#F4EDE2] flex items-center gap-2">
                        <Search className="w-3.5 h-3.5 text-[#8C6B32] shrink-0" />
                        <input
                          type="text"
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          placeholder={t.countrySearchPlaceholder}
                          className="w-full bg-transparent text-xs text-[#1A1715] placeholder:text-[#7A6E62] focus:outline-none"
                        />
                        {countrySearch && (
                          <button
                            type="button"
                            onClick={() => setCountrySearch("")}
                            aria-label="Clear country search"
                            className="text-[#7A6E62] hover:text-[#1A1715] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="max-h-44 overflow-y-auto divide-y divide-[#B89352]/15">
                        {filteredCountries.length === 0 ? (
                          <div className="px-3 py-2.5 text-xs text-[#6B5E52]">
                            {t.countryNotFound}
                          </div>
                        ) : (
                          filteredCountries.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => {
                                setCountry(c);
                                setCountrySearch("");
                                setCountryPickerOpen(false);
                              }}
                              className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between cursor-pointer transition-colors ${
                                country === c
                                  ? "bg-[#1A1715] text-[#E6D5B8] font-bold"
                                  : "text-[#1A1715] hover:bg-[#EFE6D8]"
                              }`}
                            >
                              <span>{c}</span>
                              {country === c && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4B475]" />
                              )}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder={t.firstNamePlaceholder}
                      className={inputClass(firstName)}
                    />
                    {fieldError(firstName)}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder={t.lastNamePlaceholder}
                      className={inputClass(lastName)}
                    />
                    {fieldError(lastName)}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder={t.streetPlaceholder}
                    className={inputClass(streetAddress)}
                  />
                  {fieldError(streetAddress)}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder={t.postalPlaceholder}
                      className="omar-checkout-input"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={cityDistrict}
                      onChange={(e) => setCityDistrict(e.target.value)}
                      placeholder={t.cityPlaceholder}
                      className={inputClass(cityDistrict)}
                    />
                    {fieldError(cityDistrict)}
                  </div>
                </div>
              </div>

              {/* 4. Çatdırılma üsulu & Ödəniş */}
              <div className="rounded-xl bg-[#FAF8F5] border border-[#B89352]/38 p-3.5 sm:p-4 space-y-3 shadow-2xs">
                <div>
                  <p className="text-xs font-bold text-[#1A1715] flex items-center gap-1.5 mb-1.5">
                    <Truck className="w-4 h-4 text-[#9E7B3E]" />
                    <span>{t.shippingLabel}</span>
                  </p>
                  <div className="px-3 py-2.5 rounded-lg bg-[#EFE6D8]/70 border border-[#9E7B3E]/55 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1A1715]">
                      {t.shippingMethod}
                    </span>
                    <span className="font-bold text-emerald-800 shrink-0">
                      {t.shippingFree}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#1A1715] flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-[#9E7B3E]" />
                    <span>{t.paymentTitle}</span>
                  </p>
                  <p className="text-[11px] text-[#5A5046] mt-0.5 mb-1.5">
                    {t.paymentSubtitle}
                  </p>
                  <div className="rounded-lg bg-[#EFE6D8]/55 border border-[#9E7B3E]/50 overflow-hidden">
                    <div className="px-3 py-2 text-xs font-bold text-[#1A1715] border-b border-[#B89352]/25">
                      {t.paymentCod}
                    </div>
                    <div className="px-3 py-2 text-[11px] text-[#4A423B] leading-relaxed">
                      {t.paymentCodDesc}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Alt Yekun & 2 Ədəd WhatsApp Rəsmiləşdirmə Düyməsi */}
        {cartItems.length > 0 && !lastOrderTarget && (
          <div className="p-4 sm:p-5 bg-[#FAF8F5] border-t border-[#B89352]/35 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#1A1715]">
                {t.subtotalLabel}
              </span>
              <span className="font-luxury text-xl sm:text-2xl font-bold text-[#9E7B3E]">
                {formattedSubtotal}
              </span>
            </div>

            {!isFormValid && (
              <p className="text-[11px] font-bold text-red-600 text-center">
                {t.requiredMessage}
              </p>
            )}

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleWhatsAppCheckout("TR")}
                aria-disabled={!isFormValid}
                className={`omar-wa-btn-tr group w-full py-3 px-3.5 text-[#FAF8F5] rounded-lg active:scale-[0.99] transition-all duration-300 flex items-center justify-between gap-2.5 border border-[#D4B475]/55 ${
                  isFormValid ? "cursor-pointer" : "opacity-50 cursor-not-allowed"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                  <span className="omar-wa-icon-pulse w-8 h-8 rounded-md bg-[#D4B475]/15 border border-[#D4B475]/40 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#E6D5B8]" />
                  </span>
                  <span className="flex flex-col items-start text-left min-w-0">
                    <span className="text-[10.5px] font-bold tracking-[0.12em] uppercase leading-tight truncate w-full">
                      {t.waTurkey}
                    </span>
                    <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#D4B475] mt-0.5">
                      {t.waTurkeyBadge}
                    </span>
                  </span>
                </span>
                <span className="relative z-10 px-2.5 py-1 rounded-md bg-[#D4B475]/15 border border-[#D4B475]/35 text-[10px] text-[#E6D5B8] font-semibold tracking-wide whitespace-nowrap shrink-0">
                  +90 (582) 558 18 15
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleWhatsAppCheckout("AZ")}
                aria-disabled={!isFormValid}
                className={`omar-wa-btn-az group w-full py-3 px-3.5 text-white rounded-lg active:scale-[0.99] transition-all duration-300 flex items-center justify-between gap-2.5 border border-[#F3E2BE]/45 ${
                  isFormValid ? "cursor-pointer" : "opacity-50 cursor-not-allowed"
                }`}
              >
                <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                  <span className="omar-wa-icon-pulse w-8 h-8 rounded-md bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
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
                <span className="relative z-10 px-2.5 py-1 rounded-md bg-black/20 border border-white/25 text-[10px] text-white font-semibold tracking-wide whitespace-nowrap shrink-0">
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