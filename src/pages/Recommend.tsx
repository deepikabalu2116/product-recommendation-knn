import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Loader2, Sparkles, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Product, RecommendationResult, searchProducts } from "../services/knnService";
import { useToast } from "../components/Toast";

const CATEGORIES = ["All", "Electronics", "Fashion", "Home"];
const QUICK_QUERIES = [
  { label: "AirPods & Earbuds", query: "airpods" },
  { label: "Headphones", query: "headphones" },
  { label: "Smartwatch", query: "watch" },
  { label: "Camera", query: "camera" },
  { label: "Home Appliances", query: "coffee" },
];

export default function Recommend() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState(() => searchParams.get("q") || "");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(2500);

  const [selectedProduct, setSelectedProduct] = useState(() => searchParams.get("product") || "");
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  const runPredict = async (productName: string, maxPriceVal: number = priceRange) => {
    if (!productName) return;
    setSelectedProduct(productName);
    setLoading(true);
    try {
      const res = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, maxPrice: maxPriceVal }),
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setRecommendations(Array.isArray(data) ? data : []);
      }
    } catch {
      showToast("Failed to compute recommendations.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.all([
      fetch("/api/products", { credentials: "include" }).then((res) => res.json()),
      fetch("/api/wishlist", { credentials: "include" }).then((res) => res.json()),
    ])
      .then(([productsData, wishlistData]) => {
        setAllProducts(Array.isArray(productsData) ? productsData : []);
        setWishlist(Array.isArray(wishlistData) ? wishlistData : []);
      })
      .finally(() => setInitialLoading(false));

    const initialProduct = searchParams.get("product");
    if (initialProduct) {
      runPredict(initialProduct, 2500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-filter active KNN results live when price slider changes
  useEffect(() => {
    if (selectedProduct && recommendations.length > 0) {
      runPredict(selectedProduct, priceRange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceRange]);

  const toggleWishlist = async (productName: string) => {
    const isWishlisted = wishlist.includes(productName);
    const endpoint = isWishlisted ? "/api/wishlist/remove" : "/api/wishlist/add";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName }),
        credentials: "include",
      });
      if (res.ok) {
        setWishlist((prev) =>
          isWishlisted ? prev.filter((p) => p !== productName) : [...prev, productName]
        );
        showToast(isWishlisted ? "Removed from Wishlist" : "Added to Wishlist");
      } else {
        showToast("Unable to update wishlist.", "error");
      }
    } catch {
      showToast("Network error updating wishlist.", "error");
    }
  };

  const filteredCatalog = useMemo(() => {
    // Use client-fetched products if available, falling back to local catalog search logic
    const source = allProducts.length > 0 ? allProducts : searchProducts("", "All", 2500);
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return source.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (p.price > priceRange) return false;
      if (tokens.length === 0) return true;
      const haystack = [p.name, p.brand, p.category, p.description, ...(p.keywords || [])]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });
  }, [allProducts, searchQuery, selectedCategory, priceRange]);

  const clearKnn = () => {
    setSelectedProduct("");
    setRecommendations([]);
    if (searchParams.has("product")) {
      searchParams.delete("product");
      setSearchParams(searchParams);
    }
  };

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setPriceRange(2500);
    clearKnn();
  };

  return (
    <div className="space-y-10 pb-12">
      {/* Page Header + Search Bar */}
      <section className="luxury-panel p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Catalog & KNN Finder
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
              Product Discovery & Recommendations
            </h1>
          </div>
          <p className="text-xs text-[#9E988E]">
            Search across {allProducts.length || 25} curated products or select any item for Top 5 KNN matches.
          </p>
        </div>

        {/* Live Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#9E988E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, brands, or types (e.g. airpods, boat, realme, mi, sony, camera)..."
            aria-label="Search products by name, brand, or category"
            className="luxury-input w-full pl-11 pr-10 py-3.5 text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9E988E] hover:text-[#F5F2EB] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Tabs + Quick Discovery Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-1 p-1 bg-[#0B0C0F] border border-white/10 rounded-xl w-fit overflow-x-auto max-w-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#D4AF37] text-[#0B0C0F]"
                    : "text-[#9E988E] hover:text-[#F5F2EB]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#9E988E] mr-1">Popular:</span>
            {QUICK_QUERIES.map((q) => (
              <button
                key={q.query}
                type="button"
                onClick={() => setSearchQuery(q.query)}
                className="px-3 py-1.5 rounded-lg border border-white/10 bg-[#1B1E24] text-[#F5F2EB] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors whitespace-nowrap cursor-pointer"
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-[300px_1fr] gap-8 items-start">
        {/* Sidebar: KNN Controls & Price Range */}
        <aside className="luxury-panel p-6 space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="font-display text-xl font-semibold text-[#F5F2EB]">
              KNN Parameters
            </h2>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="base-product-select" className="block text-xs font-medium text-[#9E988E]">
                Reference Product
              </label>
              <select
                id="base-product-select"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="luxury-input w-full px-3.5 py-2.5 text-sm cursor-pointer"
              >
                <option value="">Choose a base product...</option>
                {allProducts.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.brand} — {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="price-range-slider" className="font-medium text-[#9E988E]">
                  Maximum Price
                </label>
                <span className="font-mono tabular-nums font-semibold text-[#D4AF37]">
                  ${priceRange.toLocaleString()}
                </span>
              </div>
              <input
                id="price-range-slider"
                type="range"
                min="25"
                max="2500"
                step="25"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1.5 bg-[#1B1E24] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
              />
              <div className="flex justify-between font-mono text-[11px] text-[#787268]">
                <span>$25</span>
                <span>$2,500</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => runPredict(selectedProduct, priceRange)}
              disabled={!selectedProduct || loading}
              className="w-full bg-[#D4AF37] text-[#0B0C0F] px-5 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#E6C86E] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Computing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Get Top 5 KNN Matches
                </>
              )}
            </button>

            {(selectedProduct || searchQuery || selectedCategory !== "All" || priceRange < 2500) && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 text-xs font-medium text-[#9E988E] hover:text-[#F5F2EB] hover:border-white/25 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <p className="text-xs font-semibold text-[#F5F2EB]">How KNN Matching Works</p>
            <p className="text-xs text-[#9E988E] leading-relaxed">
              Euclidean distance normalizes price, user ratings, category alignment, and product
              keywords to surface the closest 5 alternatives in real time.
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="space-y-12">
          {/* Active KNN Results Section */}
          {selectedProduct && (
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                    Top 5 Nearest Neighbors
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                    Similar to {selectedProduct}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={clearKnn}
                  className="text-xs font-medium text-[#9E988E] hover:text-[#D4AF37] transition-colors self-start sm:self-auto cursor-pointer"
                >
                  Clear KNN Selection
                </button>
              </div>

              {loading ? (
                <div className="luxury-panel py-16 flex items-center justify-center gap-3 text-sm text-[#9E988E]">
                  <Loader2 className="w-5 h-5 animate-spin text-[#D4AF37]" />
                  Calculating feature vector distances...
                </div>
              ) : recommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {recommendations.map((product) => (
                    <div key={`knn-${product.id}`} className="h-full">
                      <ProductCard
                        product={product}
                        similarityScore={product.similarityScore}
                        isWishlisted={wishlist.includes(product.name)}
                        onWishlistToggle={() => toggleWishlist(product.name)}
                        onFindSimilar={() => runPredict(product.name, priceRange)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="luxury-panel p-10 text-center space-y-3">
                  <p className="text-sm text-[#F5F2EB] font-medium">
                    No similar items found within ${priceRange}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPriceRange(2500)}
                    className="text-xs font-semibold text-[#D4AF37] hover:underline cursor-pointer"
                  >
                    Expand price limit to $2,500
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Live Searchable Catalog Section */}
          <section className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
                  {searchQuery ? `Search Results for "${searchQuery}"` : "Curated Product Catalog"}
                </h2>
                <p className="text-xs text-[#9E988E]">
                  Select &ldquo;Find Similar&rdquo; on any product to run the KNN recommendation engine.
                </p>
              </div>
              <span className="font-mono tabular-nums text-xs text-[#9E988E] shrink-0">
                {filteredCatalog.length} {filteredCatalog.length === 1 ? "item" : "items"}
              </span>
            </div>

            {initialLoading ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-[#D4AF37]" />
              </div>
            ) : filteredCatalog.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCatalog.map((product) => (
                  <div key={product.id} className="h-full">
                    <ProductCard
                      product={product}
                      isWishlisted={wishlist.includes(product.name)}
                      onWishlistToggle={() => toggleWishlist(product.name)}
                      onFindSimilar={() => runPredict(product.name, priceRange)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="luxury-panel py-16 px-6 text-center space-y-4">
                <Search className="w-8 h-8 text-[#787268] mx-auto" />
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#F5F2EB]">
                    No products matched your current filters
                  </h3>
                  <p className="text-sm text-[#9E988E]">
                    Try searching a broader keyword like &ldquo;airpods&rdquo;, &ldquo;headphones&rdquo;, or raise the maximum price.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#0B0C0F] text-xs font-semibold hover:bg-[#E6C86E] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
