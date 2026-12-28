import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart, Search, ShoppingBag, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Product, searchProducts } from "../services/knnService";
import { useToast } from "../components/Toast";

const SUGGESTED_SEARCHES = ["airpods", "boat", "realme", "mi", "sony"];

export default function Wishlist() {
  const { showToast } = useToast();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [wishlistNames, setWishlistNames] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlistAndCatalog = async () => {
      try {
        const [wishlistRes, productsRes] = await Promise.all([
          fetch("/api/wishlist", { credentials: "include" }),
          fetch("/api/products", { credentials: "include" }),
        ]);

        const names = await wishlistRes.json();
        const catalog = await productsRes.json();

        setWishlistNames(Array.isArray(names) ? names : []);
        setAllProducts(Array.isArray(catalog) ? catalog : []);
      } catch {
        showToast("Failed to load wishlist.", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistAndCatalog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleWishlist = async (productName: string) => {
    const isSaved = wishlistNames.includes(productName);
    const endpoint = isSaved ? "/api/wishlist/remove" : "/api/wishlist/add";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName }),
        credentials: "include",
      });
      if (res.ok) {
        setWishlistNames((prev) =>
          isSaved ? prev.filter((p) => p !== productName) : [...prev, productName]
        );
        showToast(isSaved ? "Removed from Wishlist" : "Added to Wishlist");
      }
    } catch {
      showToast("Unable to update wishlist.", "error");
    }
  };

  const savedProducts = useMemo(
    () => allProducts.filter((p) => wishlistNames.includes(p.name)),
    [allProducts, wishlistNames]
  );

  const matchingProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return savedProducts;
    const tokens = q.split(/\s+/).filter(Boolean);
    return savedProducts.filter((item) => {
      const haystack = [
        item.name,
        item.brand,
        item.category,
        item.description,
        ...(item.keywords || []),
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });
  }, [savedProducts, searchQuery]);

  // Surface matching catalog items (e.g., Apple, boAt, Realme, Mi, OnePlus when searching "airpods")
  // so users can compare brands and add directly to wishlist
  const catalogDiscoveryMatches = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return [];
    const matches =
      allProducts.length > 0
        ? allProducts.filter((item) => {
            const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
            const haystack = [
              item.name,
              item.brand,
              item.category,
              item.description,
              ...(item.keywords || []),
            ]
              .join(" ")
              .toLowerCase();
            return tokens.every((t) => haystack.includes(t));
          })
        : searchProducts(q);

    return matches.filter((item) => !wishlistNames.includes(item.name));
  }, [allProducts, searchQuery, wishlistNames]);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#D4AF37]" />
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-12">
      {/* Header + Search Controls */}
      <section className="luxury-panel p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Personal Curation
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
              Your Wishlist
            </h1>
            <p className="text-sm text-[#9E988E]">
              Manage saved items or search across brands like AirPods, boAt, Realme, and Mi with direct Amazon and Flipkart links.
            </p>
          </div>

          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0B0C0F] border border-white/10 text-sm font-medium shrink-0 self-start md:self-auto">
            <Heart className="w-4 h-4 text-[#D4AF37] fill-current" />
            <span className="font-mono tabular-nums text-[#F5F2EB]">
              {savedProducts.length}
            </span>
            <span className="text-[#9E988E]">
              {savedProducts.length === 1 ? "Saved Item" : "Saved Items"}
            </span>
          </div>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#9E988E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved wishlist or discover brands (try: airpods, boat, realme, mi)..."
            aria-label="Search wishlist and brand catalog"
            className="luxury-input w-full pl-11 pr-10 py-3.5 text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear wishlist search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9E988E] hover:text-[#F5F2EB] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#9E988E] mr-1">Quick Brand Search:</span>
          {SUGGESTED_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setSearchQuery(term)}
              className={`px-3 py-1.5 rounded-lg border transition-colors capitalize cursor-pointer ${
                searchQuery.toLowerCase() === term
                  ? "bg-[#D4AF37] text-[#0B0C0F] border-[#D4AF37] font-semibold"
                  : "bg-[#1B1E24] text-[#F5F2EB] border-white/10 hover:border-[#D4AF37]/60"
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      {/* Saved Wishlist Items */}
      {matchingProducts.length > 0 ? (
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
              {searchQuery ? `Saved Matches for "${searchQuery}"` : "Saved Collection"}
            </h2>
            <span className="font-mono tabular-nums text-xs text-[#9E988E]">
              {matchingProducts.length} {matchingProducts.length === 1 ? "item" : "items"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingProducts.map((product) => (
              <div key={product.id} className="h-full">
                <ProductCard
                  product={product}
                  isWishlisted={true}
                  onWishlistToggle={() => toggleWishlist(product.name)}
                />
              </div>
            ))}
          </div>
        </section>
      ) : !searchQuery ? (
        <section className="luxury-panel py-20 px-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#1B1E24] border border-white/10 flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7 text-[#9E988E]" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
              Your wishlist is currently empty
            </h2>
            <p className="text-sm text-[#9E988E]">
              Explore recommendations or search above (for example, &ldquo;airpods&rdquo;) to compare brands and save favorites.
            </p>
          </div>
          <Link
            to="/recommend"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0B0C0F] px-7 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#E6C86E] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Explore Catalog
          </Link>
        </section>
      ) : null}

      {/* Cross-Brand Catalog Search Results inside Wishlist */}
      {searchQuery.trim() && (
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
                Catalog Brands Matching &ldquo;{searchQuery}&rdquo;
              </h2>
              <p className="text-xs text-[#9E988E]">
                Compare competing brands and save items directly to your wishlist or open Amazon / Flipkart.
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs text-[#9E988E] shrink-0">
              {catalogDiscoveryMatches.length} additional
            </span>
          </div>

          {catalogDiscoveryMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {catalogDiscoveryMatches.map((product) => (
                <div key={`catalog-${product.id}`} className="h-full">
                  <ProductCard
                    product={product}
                    isWishlisted={false}
                    onWishlistToggle={() => toggleWishlist(product.name)}
                  />
                </div>
              ))}
            </div>
          ) : matchingProducts.length === 0 ? (
            <div className="luxury-panel py-14 px-6 text-center space-y-3">
              <p className="text-sm text-[#F5F2EB] font-medium">
                No saved or catalog products matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-xs font-semibold text-[#D4AF37] hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </div>
          ) : null}
        </section>
      )}
    </div>
  );
}
