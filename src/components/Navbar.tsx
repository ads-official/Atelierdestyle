"use client";
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronRight } from 'lucide-react';

interface NavbarProps {
  totalCartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalCartCount,
  wishlistCount,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EFE8DE] shadow-xs text-[#1A1A1A]'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">

          {/* Left: Mobile 3-Line Toggle */}

          <div className="flex items-center z-20">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`md:hidden p-2.5 -ml-2 rounded-full transition cursor-pointer ${
                isScrolled
                  ? 'text-[#1A1A1A] hover:bg-[#EFE8DE]/70'
                  : 'text-white hover:bg-white/15'
              }`}
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Center: Exact Centered Brand Logo */}
          <div className="absolute inset-x-0 flex justify-center pointer-events-none z-10">
            <a href="#" className="inline-block text-center pointer-events-auto group px-2">
              <span
                className={`font-serif text-sm sm:text-xl lg:text-2xl tracking-[0.16em] uppercase font-light transition duration-300 whitespace-nowrap ${
                  isScrolled
                    ? 'text-[#1A1A1A] group-hover:text-[#9B5B3E]'
                    : 'text-white drop-shadow-xs group-hover:opacity-85'
                }`}
              >
                atelier de style
              </span>
              <span
                className={`block text-[6.5px] sm:text-[8px] tracking-[0.26em] uppercase -mt-0.5 whitespace-nowrap transition duration-300 ${
                  isScrolled ? 'text-[#8C827A]' : 'text-white/80'
                }`}
              >
              </span>
            </a>
          </div>

          {/* Right: Mobile par Search | Desktop par Search, Wishlist, Cart, Account */}
          <div className="flex items-center justify-end space-x-1 sm:space-x-2.5 z-20">
            <button
              type="button"
              onClick={onOpenSearch}
              className={`p-2.5 rounded-full transition cursor-pointer ${
                isScrolled
                  ? 'text-[#1A1A1A] hover:bg-[#EFE8DE]/70 hover:text-[#9B5B3E]'
                  : 'text-white hover:bg-white/15'
              }`}
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              className={`hidden md:inline-flex relative p-2 rounded-full transition cursor-pointer ${
                isScrolled
                  ? 'text-[#1A1A1A] hover:bg-[#EFE8DE]/70 hover:text-[#9B5B3E]'
                  : 'text-white hover:bg-white/15'
              }`}
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#BA684B] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className={`hidden md:flex relative px-3 py-2 rounded-full transition items-center shadow-sm cursor-pointer ${
                isScrolled
                  ? 'bg-[#1A1A1A] text-white hover:bg-[#333]'
                  : 'bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-[#1A1A1A]'
              }`}
              aria-label="Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="ml-1.5 text-xs font-medium font-mono">
                {totalCartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              className={`hidden md:inline-flex p-2 rounded-full transition cursor-pointer ${
                isScrolled
                  ? 'text-[#1A1A1A] hover:bg-[#EFE8DE]/70 hover:text-[#9B5B3E]'
                  : 'text-white hover:bg-white/15'
              }`}
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Menu Drawer */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />

            <div className="relative w-72 max-w-[82vw] bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between p-6 z-10 text-[#1A1A1A]">
              <div>
                <div className="flex items-center justify-between border-b border-[#E8DEC8] pb-4">
                  <div>
                    <p className="font-serif text-base tracking-[0.16em] uppercase">
                      atelier de style
                    </p>
                    <p className="text-[7.5px] tracking-[0.25em] text-[#8C827A] uppercase">
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full hover:bg-[#EFE8DE] text-[#1A1A1A]"
                    aria-label="Close Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenWishlist();
                    }}
                    className="w-full flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-[#EFE8DE]/60 transition text-left"
                  >
                    <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                      <Heart className="w-4 h-4 text-[#9B5B3E]" />
                      Wishlist
                    </span>
                    <span className="flex items-center gap-2">
                      {wishlistCount > 0 && (
                        <span className="px-2 py-0.5 bg-[#BA684B] text-white text-[10px] font-bold rounded-full">
                          {wishlistCount}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-[#8C827A]" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCart();
                    }}
                    className="w-full flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-[#EFE8DE]/60 transition text-left"
                  >
                    <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                      <ShoppingBag className="w-4 h-4 text-[#9B5B3E]" />
                      Shopping Bag
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#1A1A1A] text-white text-[10px] font-mono rounded-full">
                        {totalCartCount}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#8C827A]" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAccount();
                    }}
                    className="w-full flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-[#EFE8DE]/60 transition text-left"
                  >
                    <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                      <User className="w-4 h-4 text-[#9B5B3E]" />
                      Account
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#8C827A]" />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8DEC8]">
                <p className="text-[11px] text-center text-[#8C827A]">
                  Free Shipping Across India Above ₹1,999
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};