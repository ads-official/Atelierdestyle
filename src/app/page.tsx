"use client";
import React, { useState, useEffect } from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Navbar } from '@/components/Navbar';
import { HeroSlider } from '@/components/HeroSlider';
import { Categories } from '@/components/Categories';
import { ProductShowcase } from '@/components/ProductShowcase';
import { FabricStory } from '@/components/FabricStory';
import { TrustBar } from '@/components/TrustBar';
import { CommunityGrid } from '@/components/CommunityGrid';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { SearchModal } from '@/components/SearchModal';
import { AccountModal } from '@/components/AccountModal';

import { HERO_SLIDES, CATEGORIES, PRODUCTS, INSTAGRAM_POSTS } from '@/data/mockData';
import { CartItem, Product } from '@/types/store';

const CART_STORAGE_KEY = "atelier_cart_v1";
const WISHLIST_STORAGE_KEY = "atelier_wishlist_v1";

export default function Home() {
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load saved cart & wishlist safely on client mount (prevents SSR hydration mismatch)
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Persist cart changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  // Persist wishlist changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist, hydrated]);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (product: Product, selectedSize = "M") => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.size === selectedSize && item.color === product.color
      );
      if (existing) {
        return prev.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: Date.now(),
          productId: product.id,
          name: product.name,
          price: product.price,
          size: selectedSize,
          color: product.color,
          quantity: 1,
          image: product.images[0]
        }
      ];
    });
    setWishlistOpen(false);
    setCartOpen(true);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => {
          if (idx === index) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A] font-sans antialiased selection:bg-[#F5E5DC] selection:text-[#1A1A1A]">
      <AnnouncementBar
        visible={announcementVisible}
        onClose={() => setAnnouncementVisible(false)}
      />

      <Navbar
        totalCartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <main className="relative z-0 -mt-16 sm:-mt-20">
        <HeroSlider slides={HERO_SLIDES} />
        <Categories categories={CATEGORIES} />
        <ProductShowcase
          products={PRODUCTS}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={(p) => setQuickViewProduct(p)}
        />
        <FabricStory />
        <TrustBar />
        <CommunityGrid posts={INSTAGRAM_POSTS} />
      </main>

      <Footer />

      {/* Slide-out Wishlist Drawer */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-[95] bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#E6DDD0] flex flex-col justify-between"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#EFE8DE] flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Heart className="w-4 h-4 fill-[#BA684B] text-[#BA684B]" />
                <h2 className="font-serif text-xl text-[#1A1A1A]">
                  Saved Pieces ({wishlistedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="w-8 h-8 rounded-full bg-[#EFE8DE] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center transition cursor-pointer"
                aria-label="Close Wishlist"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
                  <Heart className="w-10 h-10 text-[#C8BEB0]" />
                  <p className="font-serif text-lg text-[#1A1A1A]">Your wishlist is empty</p>
                  <p className="text-xs text-[#8C827A] max-w-xs">
                    Save your favourite garments while browsing to revisit or move them to your bag anytime.
                  </p>
                </div>
              ) : (
                wishlistedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 rounded-xl bg-white border border-[#E8DFC8]"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-lg bg-[#EAE2D5] shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-sm text-[#1A1A1A] leading-snug">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            className="text-[#8C827A] hover:text-[#BA684B] transition cursor-pointer"
                            aria-label="Remove from wishlist"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#8C827A] mt-0.5">{item.color}</p>
                        <p className="text-xs font-mono font-semibold text-[#1A1A1A] mt-1">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(item, item.sizes[0])}
                        className="mt-2 w-full py-2 bg-[#1A1A1A] hover:bg-[#332E2A] text-white text-[11px] uppercase tracking-widest rounded flex items-center justify-center space-x-1.5 transition cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag ({item.sizes[0]})</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          upsellProducts={PRODUCTS.slice(2, 4)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveFromCart}
          onAddToCart={handleAddToCart}
        />
      )}

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {searchOpen && (
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
        />
      )}

      {accountOpen && (
        <AccountModal
          isOpen={accountOpen}
          onClose={() => setAccountOpen(false)}
        />
      )}
    </div>
  );
}