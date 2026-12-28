import React, { useState } from "react";
import {
  Headphones,
  Watch,
  Speaker,
  Mouse,
  Keyboard,
  Monitor,
  Camera,
  Footprints,
  Shirt,
  ShoppingBag,
  Glasses,
  Coffee,
  Wind,
  Lamp,
  Sparkles,
  Utensils,
} from "lucide-react";
import { Product } from "../services/knnService";

interface ProductVisualProps {
  product: Pick<Product, "name" | "brand" | "category" | "image" | "visualKey">;
  className?: string;
}

function getStudioVector(visualKey: string) {
  switch (visualKey) {
    case "earbuds":
    case "headphones":
      return Headphones;
    case "watch":
      return Watch;
    case "speaker":
      return Speaker;
    case "mouse":
      return Mouse;
    case "keyboard":
      return Keyboard;
    case "monitor":
      return Monitor;
    case "camera":
      return Camera;
    case "sneakers":
      return Footprints;
    case "jacket":
    case "jeans":
    case "shirt":
      return Shirt;
    case "backpack":
      return ShoppingBag;
    case "sunglasses":
      return Glasses;
    case "coffee":
    case "kettle":
      return Coffee;
    case "purifier":
    case "vacuum":
      return Wind;
    case "lamp":
      return Lamp;
    case "mixer":
    case "cooker":
      return Utensils;
    default:
      return Sparkles;
  }
}

export default function ProductVisual({ product, className = "" }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = getStudioVector(product.visualKey);

  if (product.image && !imgFailed) {
    return (
      <div className={`relative w-full aspect-[4/3] bg-[#0E1014] overflow-hidden ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/60 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[4/3] bg-[#101217] overflow-hidden flex flex-col items-center justify-center border-b border-white/[0.06] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.14), rgba(16, 18, 23, 0) 68%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <div className="w-16 h-16 rounded-2xl border border-[#D4AF37]/30 bg-[#171A21] flex items-center justify-center shadow-inner transition-transform duration-300 group-hover:scale-105">
          <Icon className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.5} />
        </div>
        <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#9E988E]">
          {product.brand}
        </div>
      </div>
    </div>
  );
}
