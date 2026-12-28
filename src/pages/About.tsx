import { motion } from "motion/react";
import { BrainCircuit, Layers, Database, Code2 } from "lucide-react";

const PIPELINE_STEPS = [
  {
    number: "01.",
    title: "Data Preprocessing",
    body: "Product attributes (name, brand, category, price, and rating) are loaded and normalized to [0, 1] so high-ticket items do not skew Euclidean distance calculations.",
  },
  {
    number: "02.",
    title: "Feature Engineering",
    body: "Category alignment and shared product-type keywords (such as TWS earbuds or noise-canceling audio) apply structured proximity weighting.",
  },
  {
    number: "03.",
    title: "Euclidean Distance Computation",
    body: "When a reference product is chosen, the engine computes multi-dimensional distance vectors between the target and every eligible catalog item.",
  },
  {
    number: "04.",
    title: "Top-K Ranking & Filtering",
    body: "Candidates are sorted by ascending feature distance and filtered by your selected maximum price ceiling to return the Top 5 nearest neighbors.",
  },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto space-y-16 pb-12">
      <section className="space-y-4 border-b border-white/10 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Methodology & Architecture
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#F5F2EB]"
          style={{ textWrap: "balance" }}
        >
          Behind the Recommendation Engine
        </motion.h1>
        <p className="text-base text-[#9E988E] leading-relaxed max-w-2xl">
          How our Product Recommender pairs normalized K-Nearest Neighbors similarity scoring with
          cross-brand search and marketplace comparison.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="luxury-panel p-8 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#1B1E24] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
            What is a Recommendation System?
          </h2>
          <p className="text-sm text-[#9E988E] leading-relaxed">
            A recommendation system is an information filtering engine designed to predict the
            relevance or preference a buyer assigns to an item. Rather than forcing manual lookup
            across dozens of listings, it surfaces comparable alternatives tailored to budget and
            quality expectations.
          </p>
        </div>

        <div className="luxury-panel p-8 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#1B1E24] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
            The K-Nearest Neighbors Algorithm
          </h2>
          <p className="text-sm text-[#9E988E] leading-relaxed">
            K-Nearest Neighbors (KNN) measures proximity in a multi-dimensional feature space. By
            mapping each product by normalized price, average customer rating, category, and brand
            intent, Euclidean distance identifies the closest five alternatives in milliseconds.
          </p>
        </div>
      </div>

      <section className="luxury-panel p-8 sm:p-10 space-y-8">
        <div className="flex items-center gap-3">
          <Code2 className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="font-display text-3xl font-semibold text-[#F5F2EB]">
            Four-Stage Matching Pipeline
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {PIPELINE_STEPS.map((step) => (
            <div key={step.number} className="space-y-2 border-t border-white/10 pt-5">
              <div className="text-xs font-mono font-semibold text-[#D4AF37]">
                {step.number}
              </div>
              <h3 className="text-base font-semibold text-[#F5F2EB]">{step.title}</h3>
              <p className="text-sm text-[#9E988E] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="luxury-panel p-8 flex flex-col sm:flex-row items-start gap-6">
        <div className="w-12 h-12 rounded-xl bg-[#1B1E24] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
          <Database className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#F5F2EB]">
            Full-Stack Architecture
          </h2>
          <p className="text-sm text-[#9E988E] leading-relaxed">
            Built with React, TypeScript, and Tailwind CSS on the client, backed by an Express REST
            API, JWT HTTP-only session authentication, bcrypt password hashing, and SQLite
            persistence for user wishlists, 5-star ratings, and reviews.
          </p>
        </div>
      </section>
    </div>
  );
}
