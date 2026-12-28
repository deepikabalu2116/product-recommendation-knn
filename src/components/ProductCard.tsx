import React, { useState, useEffect } from "react";
import { Heart, Star, MessageSquare, Send, ExternalLink, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";
import { Product } from "../services/knnService";
import ProductVisual from "./ProductVisual";
import { useToast } from "./Toast";

interface ProductCardProps {
  product: Product;
  isWishlisted?: boolean;
  onWishlistToggle?: () => void;
  onFindSimilar?: () => void;
  similarityScore?: number;
}

export default function ProductCard({
  product,
  isWishlisted = false,
  onWishlistToggle,
  onFindSimilar,
  similarityScore,
}: ProductCardProps) {
  const { showToast } = useToast();
  const [avgRating, setAvgRating] = useState(product.rating);
  const [userRating, setUserRating] = useState(0);
  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState("");
  const [showReviews, setShowReviews] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const encoded = encodeURIComponent(product.name);
    fetch(`/api/ratings/${encoded}`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.avgRating > 0) {
          setAvgRating(data.avgRating);
        }
      })
      .catch(() => {});

    fetch(`/api/reviews/${encoded}`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setReviews(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [product.name]);

  const handleRate = async (rating: number) => {
    try {
      const res = await fetch("/api/rate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName: product.name, rating }),
        credentials: "include",
      });
      if (res.status === 401) {
        showToast("Please sign in to submit a rating.", "error");
        return;
      }
      if (res.ok) {
        setUserRating(rating);
        showToast("Rating Submitted");
        const data = await fetch(`/api/ratings/${encodeURIComponent(product.name)}`, {
          credentials: "include",
        }).then((r) => r.json());
        if (data.avgRating > 0) setAvgRating(data.avgRating);

        if (!isWishlisted && onWishlistToggle) {
          onWishlistToggle();
        }
      }
    } catch {
      showToast("Unable to submit rating right now.", "error");
    }
  };

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.trim() || submittingReview) return;
    setSubmittingReview(true);
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName: product.name, reviewText: newReview.trim() }),
        credentials: "include",
      });
      if (res.status === 401) {
        showToast("Please sign in to post a review.", "error");
        return;
      }
      if (res.ok) {
        setNewReview("");
        showToast("Review Posted");
        const data = await fetch(`/api/reviews/${encodeURIComponent(product.name)}`, {
          credentials: "include",
        }).then((r) => r.json());
        setReviews(Array.isArray(data) ? data : []);
      }
    } catch {
      showToast("Unable to post review right now.", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <article className="luxury-card overflow-hidden group flex flex-col h-full">
      {/* Studio Media Frame */}
      <div className="relative">
        <ProductVisual product={product} />

        {onWishlistToggle && (
          <button
            type="button"
            onClick={onWishlistToggle}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={cn(
              "absolute top-3 right-3 z-10 w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-150 cursor-pointer",
              isWishlisted
                ? "bg-[#0B0C0F]/90 border-[#D4AF37] text-[#D4AF37]"
                : "bg-[#0B0C0F]/75 border-white/15 text-[#F5F2EB]/70 hover:text-[#D4AF37] hover:border-[#D4AF37]/50"
            )}
          >
            <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {/* Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#9E988E]">
            <div className="flex items-center gap-1.5 truncate">
              <span className="uppercase tracking-wider font-medium text-[#D4AF37]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
            </div>
            {typeof similarityScore === "number" && (
              <span className="font-mono tabular-nums text-[11px] text-[#E6C86E] shrink-0">
                {similarityScore}% match
              </span>
            )}
          </div>

          <h3 className="text-base font-semibold text-[#F5F2EB] leading-snug line-clamp-2">
            {product.name}
          </h3>

          <p className="text-xs text-[#9E988E] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="space-y-4 pt-2 border-t border-white/[0.06]">
          {/* Price + Interactive Star Rating */}
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono tabular-nums text-lg font-semibold text-[#F5F2EB]">
              ${product.price.toFixed(2)}
            </span>

            <div className="flex items-center gap-1" role="group" aria-label={`Rate ${product.name}`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRate(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  className="p-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded"
                >
                  <Star
                    className={cn(
                      "w-3.5 h-3.5 transition-colors",
                      star <= (userRating || Math.round(avgRating))
                        ? "fill-[#D4AF37] text-[#D4AF37]"
                        : "text-white/20 hover:text-[#D4AF37]/60"
                    )}
                  />
                </button>
              ))}
              <span className="font-mono tabular-nums text-xs text-[#9E988E] ml-1">
                {avgRating.toFixed(1)}
              </span>
            </div>
          </div>

          {/* Best Deal Note + Dual Store Links */}
          <div className="space-y-2">
            <div className="text-[11px] text-[#9E988E] flex items-center justify-between">
              <span className="truncate">{product.bestDealNote}</span>
              <span className="text-[#D4AF37] font-medium shrink-0 ml-2">
                Best: {product.bestStore}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={product.amazonLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap",
                  product.bestStore === "Amazon"
                    ? "bg-[#D4AF37] text-[#0B0C0F] hover:bg-[#E6C86E]"
                    : "bg-[#1B1E24] text-[#F5F2EB] border border-white/10 hover:border-[#D4AF37]/50"
                )}
              >
                Amazon
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={product.flipkartLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap",
                  product.bestStore === "Flipkart"
                    ? "bg-[#D4AF37] text-[#0B0C0F] hover:bg-[#E6C86E]"
                    : "bg-[#1B1E24] text-[#F5F2EB] border border-white/10 hover:border-[#D4AF37]/50"
                )}
              >
                Flipkart
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Secondary Actions Row */}
          <div className="flex items-center justify-between gap-2 pt-1 text-xs">
            {onFindSimilar ? (
              <button
                type="button"
                onClick={onFindSimilar}
                className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#E6C86E] font-medium transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Find Similar
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => setShowReviews((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-[#9E988E] hover:text-[#F5F2EB] font-medium transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
            </button>
          </div>

          {/* Expandable Reviews Panel */}
          {showReviews && (
            <div className="pt-3 border-t border-white/10 space-y-3">
              <div className="max-h-28 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {reviews.length === 0 ? (
                  <p className="text-xs text-[#787268]">No reviews yet. Share the first impression.</p>
                ) : (
                  reviews.map((r, i) => (
                    <div key={i} className="text-xs leading-relaxed">
                      <span className="font-semibold text-[#F5F2EB]">{r.username}: </span>
                      <span className="text-[#9E988E]">{r.review_text}</span>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleReview} className="flex gap-2">
                <input
                  type="text"
                  value={newReview}
                  onChange={(e) => setNewReview(e.target.value)}
                  placeholder="Write a review..."
                  aria-label="Write a product review"
                  className="luxury-input flex-1 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  disabled={submittingReview || !newReview.trim()}
                  aria-label="Submit review"
                  className="px-3 py-2 rounded-xl bg-[#D4AF37] text-[#0B0C0F] hover:bg-[#E6C86E] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
