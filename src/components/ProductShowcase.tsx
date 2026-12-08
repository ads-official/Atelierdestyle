"use client";
import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Heart,
  X,
  Star,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  ChevronRight,
  ChevronLeft,
  PenLine,
  ArrowDown,
  ArrowUp
} from 'lucide-react';
import { Product } from '@/types/store';

interface ProductShowcaseProps {
  products: Product[];
  wishlist: number[];
  onToggleWishlist: (id: number) => void;
  onAddToCart: (product: Product, size: string) => void;
  onQuickView?: (product: Product) => void;
}

interface CustomerReview {
  id: string;
  productId: number;
  author: string;
  rating: number;
  size: string;
  title: string;
  comment: string;
  date: string;
}

const COLOR_SWATCHES = [
  { name: "Obsidian Black", hex: "#1A1A1A" },
  { name: "Warm Sand", hex: "#D8CBB8" },
  { name: "Espresso", hex: "#4A3528" },
  { name: "Sage Olive", hex: "#5C6454" },
];

const REVIEWS_STORAGE_KEY = "atelier_customer_reviews_v1";
const INITIAL_VISIBLE_COUNT = 6;

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  products,
  wishlist,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [activeTab, setActiveTab] = useState("Best Sellers");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Real customer reviews state (persisted in localStorage)
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSize, setReviewSize] = useState("M");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) setReviews(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      setActiveImageIdx(0);
      const defaultSize = selectedProduct.sizes?.[0] || "M";
      setSelectedSize(defaultSize);
      setReviewSize(defaultSize);
      setSelectedColor(selectedProduct.color || "Obsidian Black");
      setAddedFeedback(false);
      setShowReviewForm(false);
      setReviewSubmitted(false);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    if (activeTab === "Signature Heavyweight") {
      return products.filter((p) => p.category === "Signature Heavyweight");
    }
    if (activeTab === "New In") {
      return products.filter((p) => p.category === "New In");
    }
    return products;
  }, [activeTab, products]);

  // Show 6 initially; show all when "View All" is clicked
  const visibleProducts = useMemo(() => {
    if (showAllProducts) return filteredProducts;
    return filteredProducts.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredProducts, showAllProducts]);

  const hasMoreProducts = filteredProducts.length > INITIAL_VISIBLE_COUNT;

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setShowAllProducts(false);
  };

  const handleToggleShowAll = () => {
    if (showAllProducts && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setShowAllProducts((prev) => !prev);
  };

  const getProductReviewStats = (productId: number) => {
    const productReviews = reviews.filter((r) => r.productId === productId);
    const count = productReviews.length;
    const avg =
      count > 0
        ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / count).toFixed(1)
        : null;
    return { productReviews, count, avg };
  };

  const selectedProductStats = useMemo(() => {
    if (!selectedProduct) return { productReviews: [], count: 0, avg: null };
    return getProductReviewStats(selectedProduct.id);
  }, [selectedProduct, reviews]);

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameCategory = products.filter(
      (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
    );
    const others = products.filter(
      (p) => p.id !== selectedProduct.id && p.category !== selectedProduct.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [selectedProduct, products]);

  const handleDetailAddToCart = () => {
    if (!selectedProduct) return;
    const customizedProduct: Product = {
      ...selectedProduct,
      color: selectedColor || selectedProduct.color,
    };
    onAddToCart(customizedProduct, selectedSize || selectedProduct.sizes[0]);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !reviewAuthor.trim() || !reviewComment.trim()) return;

    const newReview: CustomerReview = {
      id: `${Date.now()}`,
      productId: selectedProduct.id,
      author: reviewAuthor.trim(),
      rating: reviewRating,
      size: reviewSize,
      title: reviewTitle.trim() || "Verified Purchase Experience",
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    setReviewAuthor("");
    setReviewTitle("");
    setReviewComment("");
    setReviewRating(5);
    setShowReviewForm(false);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const handleImageTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleImageTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !selectedProduct) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    const total = selectedProduct.images.length;
    if (Math.abs(diff) > 40 && total > 1) {
      if (diff > 0) {
        setActiveImageIdx((prev) => (prev + 1) % total);
      } else {
        setActiveImageIdx((prev) => (prev - 1 + total) % total);
      }
    }
    touchStartX.current = null;
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="product-showcase"
        className="py-12 sm:py-20 bg-[#F6F1EA] border-y border-[#EFE8DE]"
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          {/* Header & Responsive Filter Tabs */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-medium text-[#8C827A]">
                SEASONAL CURATION
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#1A1A1A] mt-1 font-normal leading-snug">
                Timeless Pieces, Crafted to Endure
              </h2>
            </div>

            {/* Horizontal scrollable pills on mobile */}
            <div className="w-full md:w-auto overflow-x-auto pb-1 -mx-1 px-1">
              <div className="inline-flex p-1 bg-[#EBE3D7] rounded-full space-x-1">
                {["Best Sellers", "New In", "Signature Heavyweight"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleTabChange(tab)}
                    className={`px-4 sm:px-5 py-2 text-[11px] sm:text-xs uppercase tracking-wider rounded-full font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
                      activeTab === tab
                        ? "bg-[#1A1A1A] text-white shadow-sm"
                        : "text-[#625950] hover:text-[#1A1A1A]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Responsive Product Grid: 2 Columns on Mobile, 3 on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8">
            {visibleProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const { count, avg } = getProductReviewStats(product.id);

              return (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="group bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#E8DFC8] flex flex-col transition duration-300 hover:shadow-xl cursor-pointer"
                >
                  {/* Clean Product Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE2D5]">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 sm:group-hover:opacity-0"
                    />
                    <img
                      src={product.images[1] || product.images[0]}
                      alt={`${product.name} alternate view`}
                      className="hidden sm:block absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 transform group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Wishlist Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1A1A1A] hover:text-[#BA684B] transition shadow-sm cursor-pointer"
                      aria-label="Toggle Wishlist"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                          isWishlisted ? "fill-[#BA684B] text-[#BA684B]" : ""
                        }`}
                      />
                    </button>

                    {/* Desktop Hover Bar */}
                    <div className="hidden sm:block absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 via-black/20 to-transparent translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-full py-2.5 bg-[#FAF7F2]/95 backdrop-blur-md text-[#1A1A1A] text-center text-[11px] font-medium uppercase tracking-[0.2em] rounded">
                        View Details & Sizes
                      </div>
                    </div>
                  </div>

                  {/* Mobile & Desktop Card Info */}
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#8C827A] mb-1 gap-1">
                        <span className="truncate">{product.color}</span>
                        {count > 0 ? (
                          <span className="flex items-center text-[#9B5B3E] font-medium shrink-0">
                            ★ {avg} ({count})
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#8C827A] shrink-0 hidden sm:inline">
                            New Arrival
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-sm sm:text-lg font-normal text-[#1A1A1A] group-hover:text-[#9B5B3E] transition line-clamp-1">
                        {product.name}
                      </h3>
                    </div>

                    <div className="pt-2.5 mt-2.5 sm:pt-3 sm:mt-3 border-t border-[#EFE8DE] flex items-center justify-between gap-1">
                      <div className="flex flex-wrap items-baseline gap-1.5 font-mono">
                        <span className="text-xs sm:text-base font-semibold text-[#1A1A1A]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[10px] sm:text-xs text-[#8C827A] line-through">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(product, product.sizes[0]);
                        }}
                        className="px-2 py-1 sm:p-0 rounded bg-[#EFE8DE] sm:bg-transparent text-[10px] sm:text-xs uppercase font-medium tracking-wider text-[#1A1A1A] hover:text-[#9B5B3E] transition shrink-0 cursor-pointer"
                      >
                        + Bag
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* VIEW ALL / SHOW LESS BUTTON (Automatically appears when products > 6) */}
          {hasMoreProducts && (
            <div className="mt-10 sm:mt-14 flex flex-col items-center space-y-2.5">
              <p className="text-[11px] font-mono text-[#8C827A]">
                Showing {visibleProducts.length} of {filteredProducts.length} pieces
              </p>

              <button
                type="button"
                onClick={handleToggleShowAll}
                className="px-8 py-3.5 rounded-full border border-[#1A1A1A] bg-transparent hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 inline-flex items-center space-x-2.5 cursor-pointer"
              >
                {showAllProducts ? (
                  <>
                    <span>Show Less</span>
                    <ArrowUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>View All Pieces ({filteredProducts.length})</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* MOBILE-FIRST FULL PRODUCT DETAIL SHOWCASE */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs overflow-y-auto"
          onClick={() => setSelectedProduct(null)}
        >
          <div className="min-h-screen sm:px-6 sm:py-8 flex items-end sm:items-start justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl bg-[#FAF7F2] rounded-t-2xl sm:rounded-2xl shadow-2xl border-t sm:border border-[#E6DDD0] overflow-hidden pb-20 sm:pb-0"
            >
              {/* Sticky Top Navigation Bar */}
              <div className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 sm:py-4 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EFE8DE]">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="inline-flex items-center space-x-1.5 text-xs font-medium text-[#1A1A1A] sm:hidden cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Store</span>
                </button>

                <div className="hidden sm:flex items-center space-x-2 text-[11px] uppercase tracking-widest text-[#8C827A] truncate">
                  <span>Atelier de Style</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                  <span>{selectedProduct.category}</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[#1A1A1A] font-medium truncate">
                    {selectedProduct.name}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(selectedProduct.id)}
                    className="w-9 h-9 rounded-full bg-[#EFE8DE] flex items-center justify-center text-[#1A1A1A] sm:hidden cursor-pointer"
                    aria-label="Wishlist"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        wishlist.includes(selectedProduct.id)
                          ? "fill-[#BA684B] text-[#BA684B]"
                          : ""
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="w-9 h-9 rounded-full bg-[#EFE8DE] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] flex items-center justify-center transition cursor-pointer shrink-0"
                    aria-label="Close Product Showcase"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Main Showcase Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-4 sm:p-8 lg:p-10">
                {/* Left Column: Swipeable Image Gallery */}
                <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
                  {selectedProduct.images.length > 1 && (
                    <div className="flex sm:flex-col gap-2.5 overflow-x-auto pb-1 sm:pb-0">
                      {selectedProduct.images.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          className={`w-14 h-18 sm:w-20 sm:h-24 rounded-lg overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                            activeImageIdx === idx
                              ? "border-[#1A1A1A] shadow-xs"
                              : "border-transparent opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`${selectedProduct.name} view ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  <div
                    onTouchStart={handleImageTouchStart}
                    onTouchEnd={handleImageTouchEnd}
                    className="relative flex-1 aspect-[3/4] max-h-[65vh] sm:max-h-none rounded-xl overflow-hidden bg-[#EAE2D5] border border-[#E8DFC8] select-none"
                  >
                    <img
                      src={selectedProduct.images[activeImageIdx] || selectedProduct.images[0]}
                      alt={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />

                    {selectedProduct.images.length > 1 && (
                      <div className="sm:hidden absolute bottom-3 inset-x-0 flex justify-center space-x-1.5">
                        {selectedProduct.images.map((_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all ${
                              activeImageIdx === i ? "w-5 bg-[#1A1A1A]" : "w-1.5 bg-white/80"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Info, Color, Size & CTA */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
                  <div className="space-y-4 sm:space-y-5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#8C827A] font-medium">
                        ATELIER DE STYLE • {selectedProduct.category}
                      </span>

                      <a
                        href="#product-reviews"
                        className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-[#EFE8DE] text-[11px] sm:text-xs font-medium text-[#1A1A1A]"
                      >
                        {selectedProductStats.count > 0 ? (
                          <>
                            <Star className="w-3.5 h-3.5 fill-[#BA684B] text-[#BA684B]" />
                            <span>{selectedProductStats.avg}</span>
                            <span className="text-[#8C827A]">
                              ({selectedProductStats.count})
                            </span>
                          </>
                        ) : (
                          <span className="text-[#625950]">Write a review</span>
                        )}
                      </a>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-serif text-[#1A1A1A] leading-tight">
                      {selectedProduct.name}
                    </h1>

                    <div className="pb-4 border-b border-[#EFE8DE]">
                      <div className="flex items-baseline flex-wrap gap-2.5 font-mono">
                        <span className="text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
                          ₹{selectedProduct.price.toLocaleString("en-IN")}
                        </span>
                        {selectedProduct.originalPrice && (
                          <>
                            <span className="text-sm text-[#8C827A] line-through">
                              ₹{selectedProduct.originalPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="px-2 py-0.5 text-xs font-semibold bg-[#EED9CE] text-[#7A3E26] rounded">
                              {Math.round(
                                ((selectedProduct.originalPrice - selectedProduct.price) /
                                  selectedProduct.originalPrice) *
                                  100
                              )}
                              % OFF
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#8C827A] mt-1">
                        Inclusive of all taxes • Free express shipping above ₹1,999
                      </p>
                    </div>

                    {/* Color Selector */}
                    <div className="space-y-2">
                      <span className="block text-xs uppercase tracking-wider text-[#625950] font-medium">
                        Color: <strong className="text-[#1A1A1A]">{selectedColor}</strong>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(
                          new Map(
                            [
                              { name: selectedProduct.color, hex: "#2C2623" },
                              ...COLOR_SWATCHES,
                            ].map((c) => [c.name, c])
                          ).values()
                        ).map((swatch) => (
                          <button
                            key={swatch.name}
                            type="button"
                            onClick={() => setSelectedColor(swatch.name)}
                            className={`flex items-center space-x-2 px-3 py-2 rounded-full border text-xs transition cursor-pointer ${
                              selectedColor === swatch.name
                                ? "border-[#1A1A1A] bg-[#1A1A1A] text-white"
                                : "border-[#D8CFC2] bg-white text-[#1A1A1A] hover:border-[#1A1A1A]"
                            }`}
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <span>{swatch.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size Selector */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs uppercase tracking-wider">
                        <span className="text-[#625950] font-medium">
                          Select Size: <strong className="text-[#1A1A1A]">{selectedSize}</strong>
                        </span>
                        <span className="text-[#9B5B3E] text-[11px] underline">
                          Relaxed Tailored Fit
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {selectedProduct.sizes.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setSelectedSize(sz)}
                            className={`py-3 text-xs font-mono font-medium rounded-lg border transition cursor-pointer ${
                              selectedSize === sz
                                ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs"
                                : "bg-white text-[#1A1A1A] border-[#D8CFC2] hover:border-[#1A1A1A]"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Desktop Action Buttons */}
                    <div className="hidden sm:flex pt-2 gap-3">
                      <button
                        type="button"
                        onClick={handleDetailAddToCart}
                        className="flex-1 py-4 px-6 bg-[#1A1A1A] hover:bg-[#332E2A] text-white text-xs uppercase tracking-[0.2em] font-medium rounded-lg transition flex items-center justify-center space-x-2 shadow-md cursor-pointer"
                      >
                        {addedFeedback ? (
                          <>
                            <Check className="w-4 h-4 text-[#EED9CE]" />
                            <span>Added to Bag</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-4 h-4" />
                            <span>Add to Bag — ₹{selectedProduct.price.toLocaleString("en-IN")}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleWishlist(selectedProduct.id)}
                        className="py-4 px-5 border border-[#D8CFC2] hover:border-[#1A1A1A] bg-white rounded-lg flex items-center justify-center space-x-2 text-xs uppercase tracking-wider text-[#1A1A1A] transition cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            wishlist.includes(selectedProduct.id)
                              ? "fill-[#BA684B] text-[#BA684B]"
                              : ""
                          }`}
                        />
                        <span>{wishlist.includes(selectedProduct.id) ? "Saved" : "Wishlist"}</span>
                      </button>
                    </div>

                    {/* Garment Details */}
                    <div className="pt-4 border-t border-[#EFE8DE] space-y-2 text-sm text-[#574F47]">
                      <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1A1A1A]">
                        Garment Details & Craft
                      </h4>
                      <p className="leading-relaxed text-xs sm:text-sm">
                        {selectedProduct.description ||
                          "Constructed in small batches using custom-milled, breathable natural fibres with reinforced seams for an enduring silhouette."}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs text-[#625950]">
                        <li>• Fabric: {selectedProduct.gsm || "Combed Organic Cotton"}</li>
                        <li>• Finish: Pre-shrunk & enzyme washed</li>
                        <li>• Stitching: Double-needle tailored seams</li>
                        <li>• Care: Cold gentle wash, dry flat</li>
                      </ul>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-[#EFE8DE] text-center">
                      <div className="p-2.5 rounded-lg bg-[#F3ECE2] flex flex-col items-center space-y-1">
                        <Truck className="w-4 h-4 text-[#1A1A1A]" />
                        <span className="text-[10px] sm:text-[11px] font-medium text-[#1A1A1A]">
                          Fast Dispatch
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#F3ECE2] flex flex-col items-center space-y-1">
                        <RotateCcw className="w-4 h-4 text-[#1A1A1A]" />
                        <span className="text-[10px] sm:text-[11px] font-medium text-[#1A1A1A]">
                          7-Day Exchange
                        </span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#F3ECE2] flex flex-col items-center space-y-1">
                        <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
                        <span className="text-[10px] sm:text-[11px] font-medium text-[#1A1A1A]">
                          Quality Assured
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* REAL CUSTOMER REVIEWS SECTION */}
              <div
                id="product-reviews"
                className="px-4 sm:px-8 lg:px-10 py-7 sm:py-8 bg-[#F4EDE3] border-t border-[#E6DDD0]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-serif text-[#1A1A1A]">
                      Customer Reviews
                    </h3>
                    {selectedProductStats.count > 0 ? (
                      <p className="text-xs text-[#625950] mt-0.5">
                        Rated <strong>{selectedProductStats.avg}</strong> out of 5 ({selectedProductStats.count}{" "}
                        {selectedProductStats.count === 1 ? "review" : "reviews"})
                      </p>
                    ) : (
                      <p className="text-xs text-[#8C827A] mt-0.5">
                        No reviews yet. Be the first to review this piece.
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowReviewForm((prev) => !prev)}
                    className="px-4 py-2.5 bg-[#1A1A1A] hover:bg-[#332E2A] text-white text-xs uppercase tracking-[0.16em] font-medium rounded-lg transition inline-flex items-center justify-center space-x-2 w-full sm:w-auto cursor-pointer"
                  >
                    <PenLine className="w-3.5 h-3.5" />
                    <span>{showReviewForm ? "Cancel Review" : "Write a Review"}</span>
                  </button>
                </div>

                {reviewSubmitted && (
                  <div className="mb-5 p-3 rounded-lg bg-[#E6EFE4] border border-[#BFD5BA] text-xs text-[#284B22] flex items-center space-x-2">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Thank you! Your review has been published.</span>
                  </div>
                )}

                {showReviewForm && (
                  <form
                    onSubmit={handleReviewSubmit}
                    className="mb-6 p-4 sm:p-6 rounded-xl bg-[#FAF7F2] border border-[#DFD5C5] space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]">
                        Your Rating
                      </span>
                      <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            className="p-1.5 cursor-pointer"
                            aria-label={`Rate ${star} stars`}
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= reviewRating
                                  ? "fill-[#BA684B] text-[#BA684B]"
                                  : "text-[#C9BFB2]"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#625950] mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder="e.g. Rohan Sharma"
                          className="w-full px-3.5 py-2.5 text-sm sm:text-xs bg-white border border-[#D8CFC2] rounded-lg text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#625950] mb-1">
                          Size Purchased
                        </label>
                        <select
                          value={reviewSize}
                          onChange={(e) => setReviewSize(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm sm:text-xs bg-white border border-[#D8CFC2] rounded-lg text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                        >
                          {selectedProduct.sizes.map((sz) => (
                            <option key={sz} value={sz}>
                              Size {sz}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#625950] mb-1">
                          Review Title
                        </label>
                        <input
                          type="text"
                          value={reviewTitle}
                          onChange={(e) => setReviewTitle(e.target.value)}
                          placeholder="e.g. Great fit and fabric"
                          className="w-full px-3.5 py-2.5 text-sm sm:text-xs bg-white border border-[#D8CFC2] rounded-lg text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#625950] mb-1">
                        Your Review *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share details about the fabric quality, fit, and comfort..."
                        className="w-full px-3.5 py-2.5 text-sm sm:text-xs bg-white border border-[#D8CFC2] rounded-lg text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 bg-[#1A1A1A] hover:bg-[#332E2A] text-white text-xs uppercase tracking-[0.2em] font-medium rounded-lg transition cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </form>
                )}

                {selectedProductStats.productReviews.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {selectedProductStats.productReviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#1A1A1A]">
                            {rev.author}
                          </span>
                          <span className="text-[10px] font-mono text-[#8C827A]">
                            Size {rev.size} • {rev.date}
                          </span>
                        </div>

                        <div className="flex items-center space-x-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating
                                  ? "fill-[#BA684B] text-[#BA684B]"
                                  : "text-[#D4CBBF]"
                              }`}
                            />
                          ))}
                        </div>

                        <p className="text-xs font-medium text-[#1A1A1A]">{rev.title}</p>
                        <p className="text-xs text-[#625950] leading-relaxed">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  !showReviewForm && (
                    <div className="p-5 rounded-xl bg-[#FAF7F2]/70 border border-dashed border-[#D8CFC2] text-center">
                      <p className="text-xs text-[#8C827A]">
                        No customer reviews yet for <strong>{selectedProduct.name}</strong>.
                      </p>
                    </div>
                  )
                )}
              </div>

              {/* Related Products Showcase */}
              {relatedProducts.length > 0 && (
                <div className="px-4 sm:px-8 lg:px-10 py-7 sm:py-8 bg-[#FAF7F2] border-t border-[#E6DDD0]">
                  <div className="mb-5">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C827A]">
                      COMPLETE THE WARDROBE
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif text-[#1A1A1A] mt-1">
                      Related Pieces You May Like
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
                    {relatedProducts.map((rel) => (
                      <div
                        key={rel.id}
                        onClick={() => setSelectedProduct(rel)}
                        className="group bg-white rounded-xl overflow-hidden border border-[#E8DFC8] hover:shadow-md transition cursor-pointer"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#EAE2D5]">
                          <img
                            src={rel.images[0]}
                            alt={rel.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                        </div>
                        <div className="p-3 space-y-1">
                          <p className="text-[10px] sm:text-[11px] text-[#8C827A] truncate">
                            {rel.color}
                          </p>
                          <h4 className="font-serif text-xs sm:text-sm text-[#1A1A1A] group-hover:text-[#9B5B3E] truncate">
                            {rel.name}
                          </h4>
                          <p className="text-xs font-mono font-semibold text-[#1A1A1A]">
                            ₹{rel.price.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* MOBILE STICKY BOTTOM ACTION BAR */}
              <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 px-4 py-3 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E2D8C9] flex items-center justify-between gap-3 shadow-lg">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-[#8C827A]">
                    Size {selectedSize} • {selectedColor}
                  </span>
                  <span className="text-base font-mono font-semibold text-[#1A1A1A]">
                    ₹{selectedProduct.price.toLocaleString("en-IN")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleDetailAddToCart}
                  className="px-5 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.18em] font-medium rounded-lg flex items-center space-x-2 shadow-sm active:scale-95 transition"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#EED9CE]" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};