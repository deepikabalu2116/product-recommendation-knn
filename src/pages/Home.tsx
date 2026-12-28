import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Layers, ShieldCheck } from "lucide-react";
import { products } from "../services/knnService";
import ProductVisual from "../components/ProductVisual";

const FEATURED_IDS = [21, 1, 17];

export default function Home() {
  const featuredProducts = products.filter((p) => FEATURED_IDS.includes(p.id));

  return (
    <div className="space-y-24 pb-8">
      {/* Split Architectural Hero */}
      <section className="luxury-panel overflow-hidden">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Curated Discovery · K-Nearest Neighbors
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F2EB] leading-[1.08]"
                style={{ textWrap: "balance" }}
              >
                Intelligent product matching with editorial precision.
              </h1>

              <p className="text-base text-[#9E988E] leading-relaxed max-w-xl">
                Compare flagship electronics, audio gear, fashion, and home essentials across
                trusted brands. Our normalized Euclidean KNN engine surfaces the closest matches
                by price, rating, and category alongside direct marketplace links.
              </p>
            </motion.div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/recommend"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#0B0C0F] text-sm font-semibold hover:bg-[#E6C86E] transition-colors whitespace-nowrap"
              >
                Get Recommendations
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-6 py-3.5 rounded-xl border border-white/15 text-sm font-medium text-[#F5F2EB] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                How KNN Works
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[500px] bg-[#0E1014]">
            <img
              src="/src/assets/images/hero_luxury_atelier_1798454197403.jpg"
              alt="Curated wireless headphones, smartwatch, and wireless earbuds on dark basalt stone"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#14161B]/60 lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* Featured Showcase Collection */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Featured Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
              Reference Flagships
            </h2>
          </div>
          <Link
            to="/recommend"
            className="text-sm font-medium text-[#D4AF37] hover:text-[#E6C86E] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            Browse full catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {featuredProducts.map((item) => (
            <Link
              key={item.id}
              to={`/recommend?product=${encodeURIComponent(item.name)}`}
              className="luxury-card overflow-hidden group flex flex-col"
            >
              <ProductVisual product={item} />
              <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="text-xs text-[#9E988E] flex items-center gap-1.5">
                    <span className="uppercase tracking-wider font-medium text-[#D4AF37]">
                      {item.brand}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F2EB] group-hover:text-[#D4AF37] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#9E988E] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-sm">
                  <span className="font-mono tabular-nums font-semibold text-[#F5F2EB]">
                    ${item.price.toFixed(2)}
                  </span>
                  <span className="text-xs font-medium text-[#D4AF37] inline-flex items-center gap-1">
                    Find similar
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Architectural Pillars */}
      <section className="grid md:grid-cols-3 gap-6 lg:gap-8">
        <div className="luxury-panel p-8 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#1B1E24] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold text-[#F5F2EB]">Multi-Brand Discovery</h3>
          <p className="text-sm text-[#9E988E] leading-relaxed">
            Search any product type—such as AirPods, headphones, or smartwatches—to instantly
            compare alternatives across Apple, boAt, Realme, Xiaomi, OnePlus, and Sony.
          </p>
        </div>

        <div className="luxury-panel p-8 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#1B1E24] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold text-[#F5F2EB]">Euclidean KNN Scoring</h3>
          <p className="text-sm text-[#9E988E] leading-relaxed">
            Normalized price, user ratings, and category proximity ensure recommendations stay
            accurate across budget tiers up to $2,500.
          </p>
        </div>

        <div className="luxury-panel p-8 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#1B1E24] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold text-[#F5F2EB]">Verified Storefront Links</h3>
          <p className="text-sm text-[#9E988E] leading-relaxed">
            Every recommendation highlights the best marketplace between Amazon and Flipkart,
            alongside private wishlists, star ratings, and community reviews.
          </p>
        </div>
      </section>
    </div>
  );
}
