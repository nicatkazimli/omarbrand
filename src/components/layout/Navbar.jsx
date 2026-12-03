import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, User, ShoppingBag, Menu, X, Sparkles, Globe } from "lucide-react";
import { useRegion } from "../../context/RegionContext";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { region, setRegion, currentRegion } = useRegion();
  const { totalItems, setIsCartOpen } = useCart();

  const regionOptions = [
    { code: "AZ", label: "AZ", currency: "₼" },
    { code: "TR", label: "TR", currency: "₺" },
    { code: "EN", label: "EN", currency: "€" },
  ];

  const navLinks = {
    AZ: [
      { name: "ANA SƏHİFƏ", path: "/" },
      { name: "MAĞAZA", path: "/shop" },
      { name: "KOLLEKSİYALAR", path: "/collections" },
      { name: "HAQQIMIZDA", path: "/about" },
      { name: "ƏLAQƏ", path: "/contact" },
    ],
    TR: [
      { name: "ANA SAYFA", path: "/" },
      { name: "MAĞAZA", path: "/shop" },
      { name: "KOLEKSİYONLAR", path: "/collections" },
      { name: "HAKKIMIZDA", path: "/about" },
      { name: "İLETİŞİM", path: "/contact" },
    ],
    EN: [
      { name: "HOME", path: "/" },
      { name: "SHOP", path: "/shop" },
      { name: "COLLECTIONS", path: "/collections" },
      { name: "ABOUT", path: "/about" },
      { name: "CONTACT", path: "/contact" },
    ],
  };

  const links = navLinks[region] || navLinks.AZ;

  return (
    <header className="sticky top-0 z-50 w-full select-none">
      {/* 1. Üst Prestige Elan Lenti (Seçilmiş regionun dilində canlı dəyişir) */}
      <div className="bg-[#1A1715] text-[#E6D5B8] px-3 sm:px-4 py-2 border-b border-[#B89352]/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Sol: Aktiv Stok Anbarı Göstəricisi (Desktopda görünür) */}
          <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#D4B475]/90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {currentRegion.warehouseName}
          </span>

          {/* Orta: Elan Mətni */}
          <p className="mx-auto text-[10px] sm:text-xs font-medium tracking-[0.14em] uppercase flex items-center justify-center gap-2 text-center">
            <Sparkles className="w-3 h-3 text-[#D4B475] shrink-0" />
            <span>{currentRegion.ui.announcement}</span>
            <Sparkles className="w-3 h-3 text-[#D4B475] shrink-0 hidden sm:inline" />
          </p>

          {/* Sağ: Kiçik Valyuta Etiketi (Desktopda görünür) */}
          <span className="hidden lg:inline-block text-[10px] tracking-[0.18em] uppercase text-[#E6D5B8]/80">
            {currentRegion.flagText}
          </span>
        </div>
      </div>

      {/* 2. Əsas Krem & Qızılı Naviqasiya Paneli */}
      <div className="bg-gradient-to-r from-[#FAF8F5]/95 via-[#F4EDE2]/95 to-[#FAF8F5]/95 backdrop-blur-md border-b border-[#B89352]/25 shadow-[0_4px_30px_rgba(184,147,82,0.08)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 h-16 md:h-22 flex items-center justify-between gap-2">
          
          {/* Sol tərəf: Mobil Düymə + Lüks VERNO Loqosu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 -ml-1.5 rounded-full text-[#1A1715] hover:bg-[#B89352]/10 active:scale-95 transition-all"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5] text-[#9E7B3E]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>

            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="group flex flex-col items-start"
            >
              <span className="font-luxury text-2xl sm:text-3xl font-bold tracking-[0.18em] text-[#1A1715] group-hover:text-[#9E7B3E] transition-colors duration-300">
                VERNO
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.34em] text-[#9E7B3E] font-semibold -mt-1 uppercase">
                MENSWEAR • 2026
              </span>
            </Link>
          </div>

          {/* Orta hissə: Desktop Naviqasiya Linkləri */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-2 text-xs font-semibold tracking-[0.16em] transition-colors duration-300 group ${
                    isActive
                      ? "text-[#9E7B3E]"
                      : "text-[#2C2622] hover:text-[#9E7B3E]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] bg-gradient-to-r from-transparent via-[#B89352] to-transparent transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Sağ tərəf: Region/Dil Keçiricisi (AZ | TR | EN) + İkonlar */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            
            {/* Lüks Dil & Stok Seçici Kapsulu (Həm Mobil, həm Desktopda görünür!) */}
            <div
              role="group"
              aria-label="Region and Language Selector"
              className="inline-flex items-center bg-[#EFE7DA] border border-[#B89352]/40 rounded-full p-0.5 shadow-inner"
            >
              <Globe className="w-3.5 h-3.5 text-[#9E7B3E] ml-2 mr-1 hidden sm:inline shrink-0" />
              {regionOptions.map((opt) => {
                const active = region === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setRegion(opt.code)}
                    className={`px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                      active
                        ? "bg-gradient-to-tr from-[#9E7B3E] to-[#D4B475] text-white shadow-xs"
                        : "text-[#4A423B] hover:text-[#1A1715]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Search"
              className="hidden sm:inline-flex p-2 rounded-full text-[#1A1715] hover:text-[#9E7B3E] hover:bg-[#B89352]/10 active:scale-95 transition-all cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.6]" />
            </button>

            <Link
              to="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-2 rounded-full text-[#1A1715] hover:text-[#9E7B3E] hover:bg-[#B89352]/10 active:scale-95 transition-all"
            >
              <User className="w-[18px] h-[18px] stroke-[1.6]" />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Cart"
              className="relative p-2 rounded-full text-[#1A1715] hover:text-[#9E7B3E] hover:bg-[#B89352]/10 active:scale-95 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.6]" />
              <span className="absolute top-0.5 right-0.5 bg-gradient-to-tr from-[#9E7B3E] to-[#D4B475] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm ring-2 ring-[#FAF8F5]">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Mobil Açılan Lüks Menyu */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-gradient-to-b from-[#FAF8F5] to-[#EFE6D8] border-b border-[#B89352]/30 px-5 py-5 flex flex-col shadow-2xl">
          {/* Mobil menyuda aktiv anbar məlumatı */}
          <div className="mb-3 px-3 py-2 rounded-lg bg-[#1A1715] text-[#E6D5B8] flex items-center justify-between text-[11px] tracking-[0.14em] uppercase">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {currentRegion.warehouseName}
            </span>
            <span className="text-[#D4B475] font-bold">{currentRegion.flagText}</span>
          </div>

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `py-3.5 px-3 rounded-lg text-xs font-semibold tracking-[0.18em] border-b border-[#B89352]/15 last:border-none flex items-center justify-between transition-all ${
                  isActive
                    ? "bg-[#B89352]/15 text-[#9E7B3E]"
                    : "text-[#1A1715] active:bg-[#B89352]/10"
                }`
              }
            >
              <span>{link.name}</span>
              <span className="text-[#B89352] text-sm">→</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}