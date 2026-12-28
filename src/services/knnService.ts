export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  keywords: string[];
  visualKey: string;
  image: string;
  buyLink: string;
  amazonLink: string;
  flipkartLink: string;
  bestStore: "Amazon" | "Flipkart";
  bestDealNote: string;
}

export interface RecommendationResult extends Product {
  similarityScore: number;
  distance: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Sony WH-1000XM5 Wireless Headphones",
    brand: "Sony",
    category: "Electronics",
    price: 349.99,
    rating: 4.8,
    description: "Flagship active noise-canceling over-ear headphones with 30-hour battery life.",
    keywords: ["sony", "headphones", "anc", "wireless", "audio", "studio", "noise cancelling"],
    visualKey: "headphones",
    image: "/src/assets/images/product_studio_headphones_1798454197877.jpg",
    buyLink: "https://www.amazon.com/s?k=Sony+WH-1000XM5",
    amazonLink: "https://www.amazon.in/s?k=Sony+WH-1000XM5",
    flipkartLink: "https://www.flipkart.com/search?q=Sony+WH-1000XM5",
    bestStore: "Amazon",
    bestDealNote: "Best Bundle & Warranty on Amazon",
  },
  {
    id: 2,
    name: "Apple Watch Series 9",
    brand: "Apple",
    category: "Electronics",
    price: 399.99,
    rating: 4.7,
    description: "Precision aluminum and titanium wearable with S9 SiP and health telemetry.",
    keywords: ["apple", "watch", "smartwatch", "wearable", "fitness", "timepiece"],
    visualKey: "watch",
    image: "/src/assets/images/product_smartwatch_titanium_1798454198986.jpg",
    buyLink: "https://www.amazon.com/s?k=Apple+Watch+Series+9",
    amazonLink: "https://www.amazon.in/s?k=Apple+Watch+Series+9",
    flipkartLink: "https://www.flipkart.com/search?q=Apple+Watch+Series+9",
    bestStore: "Flipkart",
    bestDealNote: "Instant Bank Discount on Flipkart",
  },
  {
    id: 3,
    name: "Bose SoundLink Revolve+ II",
    brand: "Bose",
    category: "Electronics",
    price: 299.99,
    rating: 4.6,
    description: "360-degree portable acoustic speaker crafted in seamless anodized aluminum.",
    keywords: ["bose", "speaker", "bluetooth", "audio", "portable", "soundlink"],
    visualKey: "speaker",
    image: "",
    buyLink: "https://www.amazon.com/s?k=Bose+SoundLink+Revolve+II",
    amazonLink: "https://www.amazon.in/s?k=Bose+SoundLink+Revolve+II",
    flipkartLink: "https://www.flipkart.com/search?q=Bose+SoundLink+Revolve+II",
    bestStore: "Amazon",
    bestDealNote: "Lowest Price Verified on Amazon",
  },
  {
    id: 4,
    name: "Logitech G502 HERO Gaming Mouse",
    brand: "Logitech",
    category: "Electronics",
    price: 49.99,
    rating: 4.8,
    description: "High-precision 25K DPI optical sensor with tunable weight architecture.",
    keywords: ["logitech", "mouse", "gaming", "peripheral", "pc", "hero"],
    visualKey: "mouse",
    image: "",
    buyLink: "https://www.amazon.com/s?k=Logitech+G502+HERO",
    amazonLink: "https://www.amazon.in/s?k=Logitech+G502+HERO",
    flipkartLink: "https://www.flipkart.com/search?q=Logitech+G502+HERO",
    bestStore: "Amazon",
    bestDealNote: "Top Seller Deal on Amazon",
  },
  {
    id: 5,
    name: "Razer BlackWidow V4 Keyboard",
    brand: "Razer",
    category: "Electronics",
    price: 169.99,
    rating: 4.5,
    description: "Mechanical tactile switches paired with machined aluminum top plate.",
    keywords: ["razer", "keyboard", "mechanical", "gaming", "rgb", "pc"],
    visualKey: "keyboard",
    image: "",
    buyLink: "https://www.amazon.com/s?k=Razer+BlackWidow+V4",
    amazonLink: "https://www.amazon.in/s?k=Razer+BlackWidow+V4",
    flipkartLink: "https://www.flipkart.com/search?q=Razer+BlackWidow+V4",
    bestStore: "Amazon",
    bestDealNote: "Authorized Store on Amazon",
  },
  {
    id: 6,
    name: "Nike Air Zoom Pegasus 40",
    brand: "Nike",
    category: "Fashion",
    price: 130.0,
    rating: 4.6,
    description: "Responsive dual Zoom Air cushioning engineered for daily road mileage.",
    keywords: ["nike", "shoes", "sneakers", "running", "footwear", "pegasus"],
    visualKey: "sneakers",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Nike+Air+Zoom+Pegasus+40",
    amazonLink: "https://www.amazon.in/s?k=Nike+Air+Zoom+Pegasus+40",
    flipkartLink: "https://www.flipkart.com/search?q=Nike+Air+Zoom+Pegasus+40",
    bestStore: "Flipkart",
    bestDealNote: "Best Seasonal Offer on Flipkart",
  },
  {
    id: 7,
    name: "Levi's Faux Leather Moto Jacket",
    brand: "Levi's",
    category: "Fashion",
    price: 89.99,
    rating: 4.4,
    description: "Tailored asymmetrical zip silhouette with matte hardware detailing.",
    keywords: ["levis", "jacket", "leather", "outerwear", "fashion", "moto"],
    visualKey: "jacket",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Levis+Faux+Leather+Moto+Jacket",
    amazonLink: "https://www.amazon.in/s?k=Levis+Faux+Leather+Moto+Jacket",
    flipkartLink: "https://www.flipkart.com/search?q=Levis+Moto+Jacket",
    bestStore: "Amazon",
    bestDealNote: "Direct Brand Fulfillment on Amazon",
  },
  {
    id: 8,
    name: "Levi's 501 Original Fit Jeans",
    brand: "Levi's",
    category: "Fashion",
    price: 69.5,
    rating: 4.5,
    description: "Signature straight-leg heavyweight cotton denim with button fly.",
    keywords: ["levis", "jeans", "denim", "trousers", "apparel", "501"],
    visualKey: "jeans",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Levis+501+Original+Fit+Jeans",
    amazonLink: "https://www.amazon.in/s?k=Levis+501+Original+Fit+Jeans",
    flipkartLink: "https://www.flipkart.com/search?q=Levis+501+Jeans",
    bestStore: "Flipkart",
    bestDealNote: "Multi-Size Stock & Offer on Flipkart",
  },
  {
    id: 9,
    name: "Adidas Essentials Trefoil Tee",
    brand: "Adidas",
    category: "Fashion",
    price: 30.0,
    rating: 4.7,
    description: "Combed single-jersey cotton crewneck with minimalist archival crest.",
    keywords: ["adidas", "tshirt", "tee", "shirt", "apparel", "cotton"],
    visualKey: "shirt",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Adidas+Essentials+Trefoil+Tee",
    amazonLink: "https://www.amazon.in/s?k=Adidas+Essentials+Trefoil+Tee",
    flipkartLink: "https://www.flipkart.com/search?q=Adidas+Essentials+Trefoil+Tee",
    bestStore: "Flipkart",
    bestDealNote: "Best Combo Price on Flipkart",
  },
  {
    id: 10,
    name: "The North Face Borealis Backpack",
    brand: "The North Face",
    category: "Fashion",
    price: 99.0,
    rating: 4.8,
    description: "28L commuter pack with FlexVent suspension and padded laptop sleeve.",
    keywords: ["north face", "backpack", "bag", "travel", "commuter", "laptop bag"],
    visualKey: "backpack",
    image: "",
    buyLink: "https://www.amazon.in/s?k=The+North+Face+Borealis+Backpack",
    amazonLink: "https://www.amazon.in/s?k=The+North+Face+Borealis+Backpack",
    flipkartLink: "https://www.flipkart.com/search?q=The+North+Face+Borealis+Backpack",
    bestStore: "Amazon",
    bestDealNote: "Verified Import Stock on Amazon",
  },
  {
    id: 11,
    name: "Keurig K-Elite Coffee Maker",
    brand: "Keurig",
    category: "Home",
    price: 189.99,
    rating: 4.5,
    description: "Brushed slate single-serve brewer with strong-brew temperature control.",
    keywords: ["keurig", "coffee", "espresso", "brewer", "kitchen", "appliance"],
    visualKey: "coffee",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Keurig+K-Elite",
    amazonLink: "https://www.amazon.in/s?k=Keurig+K-Elite",
    flipkartLink: "https://www.flipkart.com/search?q=Keurig+Coffee+Maker",
    bestStore: "Amazon",
    bestDealNote: "Best Appliance Price on Amazon",
  },
  {
    id: 12,
    name: "Dyson Purifier Cool TP07",
    brand: "Dyson",
    category: "Home",
    price: 649.99,
    rating: 4.7,
    description: "HEPA H13 sealed air purifier and bladeless architectural tower fan.",
    keywords: ["dyson", "purifier", "air", "fan", "home", "hepa"],
    visualKey: "purifier",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Dyson+Purifier+Cool+TP07",
    amazonLink: "https://www.amazon.in/s?k=Dyson+Purifier+Cool+TP07",
    flipkartLink: "https://www.flipkart.com/search?q=Dyson+Purifier+Cool+TP07",
    bestStore: "Flipkart",
    bestDealNote: "No-Cost EMI Offer on Flipkart",
  },
  {
    id: 13,
    name: "Philips Hue Go Portable Lamp",
    brand: "Philips",
    category: "Home",
    price: 89.99,
    rating: 4.4,
    description: "Sculpted rechargeable smart ambient luminaire with 16M warm-to-cool tones.",
    keywords: ["philips", "hue", "lamp", "lighting", "smart home", "ambient"],
    visualKey: "lamp",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Philips+Hue+Go",
    amazonLink: "https://www.amazon.in/s?k=Philips+Hue+Go",
    flipkartLink: "https://www.flipkart.com/search?q=Philips+Hue+Go",
    bestStore: "Amazon",
    bestDealNote: "Fast Delivery & Deal on Amazon",
  },
  {
    id: 14,
    name: "Shark Navigator Lift-Away Vacuum",
    brand: "Shark",
    category: "Home",
    price: 199.99,
    rating: 4.6,
    description: "Detachable canister upright vacuum with anti-allergen complete seal.",
    keywords: ["shark", "vacuum", "cleaner", "home", "appliance"],
    visualKey: "vacuum",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Shark+Navigator+Lift-Away",
    amazonLink: "https://www.amazon.in/s?k=Shark+Navigator+Lift-Away",
    flipkartLink: "https://www.flipkart.com/search?q=Shark+Vacuum+Cleaner",
    bestStore: "Amazon",
    bestDealNote: "Best Price on Amazon",
  },
  {
    id: 15,
    name: "Cuisinart PerfecTemp Electric Kettle",
    brand: "Cuisinart",
    category: "Home",
    price: 99.95,
    rating: 4.8,
    description: "6-preset stainless steel gooseneck precision kettle for specialty teas.",
    keywords: ["cuisinart", "kettle", "tea", "kitchen", "electric"],
    visualKey: "kettle",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Cuisinart+PerfecTemp+Electric+Kettle",
    amazonLink: "https://www.amazon.in/s?k=Cuisinart+PerfecTemp+Electric+Kettle",
    flipkartLink: "https://www.flipkart.com/search?q=Cuisinart+Electric+Kettle",
    bestStore: "Amazon",
    bestDealNote: "Kitchen Bestseller on Amazon",
  },
  {
    id: 16,
    name: 'Samsung 32" Odyssey G5 Gaming Monitor',
    brand: "Samsung",
    category: "Electronics",
    price: 329.99,
    rating: 4.5,
    description: "1000R curved QHD 165Hz display engineered for crisp studio and gaming clarity.",
    keywords: ["samsung", "monitor", "display", "odyssey", "screen", "gaming"],
    visualKey: "monitor",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Samsung+Odyssey+G5",
    amazonLink: "https://www.amazon.in/s?k=Samsung+Odyssey+G5",
    flipkartLink: "https://www.flipkart.com/search?q=Samsung+Odyssey+G5",
    bestStore: "Flipkart",
    bestDealNote: "Exchange & Card Discount on Flipkart",
  },
  {
    id: 17,
    name: "Canon EOS R6 Mark II Camera",
    brand: "Canon",
    category: "Electronics",
    price: 2499.0,
    rating: 4.9,
    description: "Full-frame 24.2MP mirrorless body with 40fps burst and 6K oversampled video.",
    keywords: ["canon", "camera", "mirrorless", "photography", "eos", "lens"],
    visualKey: "camera",
    image: "/src/assets/images/product_camera_flagship_1798454200393.jpg",
    buyLink: "https://www.amazon.in/s?k=Canon+EOS+R6+Mark+II",
    amazonLink: "https://www.amazon.in/s?k=Canon+EOS+R6+Mark+II",
    flipkartLink: "https://www.flipkart.com/search?q=Canon+EOS+R6+Mark+II",
    bestStore: "Amazon",
    bestDealNote: "Official Pro Dealer on Amazon",
  },
  {
    id: 18,
    name: "Ray-Ban Classic Aviator Sunglasses",
    brand: "Ray-Ban",
    category: "Fashion",
    price: 163.0,
    rating: 4.7,
    description: "Gold-tone metal frame paired with polarized G-15 crystal glass lenses.",
    keywords: ["ray-ban", "rayban", "sunglasses", "eyewear", "aviator", "fashion"],
    visualKey: "sunglasses",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Ray-Ban+Aviator",
    amazonLink: "https://www.amazon.in/s?k=Ray-Ban+Aviator",
    flipkartLink: "https://www.flipkart.com/search?q=Ray-Ban+Aviator+Sunglasses",
    bestStore: "Flipkart",
    bestDealNote: "Seasonal Luxury Offer on Flipkart",
  },
  {
    id: 19,
    name: "KitchenAid Artisan Series Mixer",
    brand: "KitchenAid",
    category: "Home",
    price: 449.99,
    rating: 4.9,
    description: "Die-cast 5-quart tilt-head stand mixer with 10 planetary speed settings.",
    keywords: ["kitchenaid", "mixer", "baking", "kitchen", "appliance"],
    visualKey: "mixer",
    image: "",
    buyLink: "https://www.amazon.in/s?k=KitchenAid+Artisan+Mixer",
    amazonLink: "https://www.amazon.in/s?k=KitchenAid+Artisan+Mixer",
    flipkartLink: "https://www.flipkart.com/search?q=KitchenAid+Artisan+Mixer",
    bestStore: "Amazon",
    bestDealNote: "Color Variants in Stock on Amazon",
  },
  {
    id: 20,
    name: "Instant Pot Duo 7-in-1 Cooker",
    brand: "Instant Pot",
    category: "Home",
    price: 99.95,
    rating: 4.7,
    description: "Stainless steel multi-use programmable pressure and slow cooker.",
    keywords: ["instant pot", "cooker", "kitchen", "pressure cooker", "home"],
    visualKey: "cooker",
    image: "",
    buyLink: "https://www.amazon.in/s?k=Instant+Pot+Duo",
    amazonLink: "https://www.amazon.in/s?k=Instant+Pot+Duo",
    flipkartLink: "https://www.flipkart.com/search?q=Instant+Pot+Duo",
    bestStore: "Amazon",
    bestDealNote: "Lowest Everyday Price on Amazon",
  },
  // Wireless Earbuds / AirPods & Cross-Brand Alternatives
  {
    id: 21,
    name: "Apple AirPods Pro (2nd Gen)",
    brand: "Apple",
    category: "Electronics",
    price: 249.0,
    rating: 4.9,
    description: "H2 chip active noise cancellation, adaptive audio, and USB-C MagSafe case.",
    keywords: ["apple", "airpods", "earbuds", "tws", "wireless", "bluetooth", "audio", "anc"],
    visualKey: "earbuds",
    image: "/src/assets/images/product_wireless_earbuds_1798454197945.jpg",
    buyLink: "https://www.amazon.in/s?k=Apple+AirPods+Pro+2nd+Gen",
    amazonLink: "https://www.amazon.in/s?k=Apple+AirPods+Pro+2nd+Gen",
    flipkartLink: "https://www.flipkart.com/search?q=Apple+AirPods+Pro+2nd+Gen",
    bestStore: "Flipkart",
    bestDealNote: "Best Bank Cashback on Flipkart",
  },
  {
    id: 22,
    name: "boAt Airdopes 141 Bluetooth Earbuds",
    brand: "boAt",
    category: "Electronics",
    price: 19.99,
    rating: 4.2,
    description: "42-hour playback TWS earbuds with ENx environmental noise cancellation.",
    keywords: ["boat", "airdopes", "airpods", "earbuds", "tws", "wireless", "bluetooth", "budget"],
    visualKey: "earbuds",
    image: "/src/assets/images/product_wireless_earbuds_1798454197945.jpg",
    buyLink: "https://www.amazon.in/s?k=boAt+Airdopes+141",
    amazonLink: "https://www.amazon.in/s?k=boAt+Airdopes+141",
    flipkartLink: "https://www.flipkart.com/search?q=boAt+Airdopes+141",
    bestStore: "Flipkart",
    bestDealNote: "Flash Price Advantage on Flipkart",
  },
  {
    id: 23,
    name: "Realme Buds Air 5 Pro",
    brand: "Realme",
    category: "Electronics",
    price: 59.99,
    rating: 4.5,
    description: "50dB flagship active noise cancellation with coaxial dual drivers and LDAC.",
    keywords: ["realme", "buds", "airpods", "earbuds", "tws", "wireless", "bluetooth", "anc"],
    visualKey: "earbuds",
    image: "/src/assets/images/product_wireless_earbuds_1798454197945.jpg",
    buyLink: "https://www.amazon.in/s?k=Realme+Buds+Air+5+Pro",
    amazonLink: "https://www.amazon.in/s?k=Realme+Buds+Air+5+Pro",
    flipkartLink: "https://www.flipkart.com/search?q=Realme+Buds+Air+5+Pro",
    bestStore: "Flipkart",
    bestDealNote: "Official Launch Partner on Flipkart",
  },
  {
    id: 24,
    name: "Xiaomi Redmi Buds 4 Active",
    brand: "Mi / Xiaomi",
    category: "Electronics",
    price: 24.99,
    rating: 4.1,
    description: "12mm dynamic bass drivers with Bluetooth 5.3 and Google Fast Pair.",
    keywords: ["mi", "xiaomi", "redmi", "buds", "airpods", "earbuds", "tws", "wireless", "bluetooth"],
    visualKey: "earbuds",
    image: "/src/assets/images/product_wireless_earbuds_1798454197945.jpg",
    buyLink: "https://www.amazon.in/s?k=Redmi+Buds+4+Active",
    amazonLink: "https://www.amazon.in/s?k=Redmi+Buds+4+Active",
    flipkartLink: "https://www.flipkart.com/search?q=Xiaomi+Redmi+Buds+4+Active",
    bestStore: "Amazon",
    bestDealNote: "Lowest Everyday Price on Amazon",
  },
  {
    id: 25,
    name: "OnePlus Buds Pro 2",
    brand: "OnePlus",
    category: "Electronics",
    price: 149.0,
    rating: 4.7,
    description: "Dynaudio-tuned dual drivers with spatial audio and 48dB adaptive ANC.",
    keywords: ["oneplus", "buds", "airpods", "earbuds", "tws", "wireless", "bluetooth", "audio"],
    visualKey: "earbuds",
    image: "/src/assets/images/product_wireless_earbuds_1798454197945.jpg",
    buyLink: "https://www.amazon.in/s?k=OnePlus+Buds+Pro+2",
    amazonLink: "https://www.amazon.in/s?k=OnePlus+Buds+Pro+2",
    flipkartLink: "https://www.flipkart.com/search?q=OnePlus+Buds+Pro+2",
    bestStore: "Amazon",
    bestDealNote: "Exclusive Bundle Offer on Amazon",
  },
];

export function searchProducts(
  query: string,
  category: string = "All",
  maxPrice: number = 2500
): Product[] {
  const normalizedQuery = query.trim().toLowerCase();
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return products.filter((product) => {
    if (category !== "All" && product.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    if (product.price > maxPrice) {
      return false;
    }
    if (tokens.length === 0) {
      return true;
    }

    const haystack = [
      product.name,
      product.brand,
      product.category,
      product.description,
      ...product.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });
}

export function getRecommendations(
  targetProduct: Product,
  k: number = 5,
  maxPrice?: number
): RecommendationResult[] {
  const maxCatalogPrice = Math.max(...products.map((p) => p.price));
  const maxRating = 5;

  const candidates = products.filter((p) => {
    if (p.id === targetProduct.id) return false;
    if (typeof maxPrice === "number" && p.price > maxPrice) return false;
    return true;
  });

  const distances = candidates.map((p) => {
    const p1 = targetProduct.price / maxCatalogPrice;
    const r1 = targetProduct.rating / maxRating;
    const p2 = p.price / maxCatalogPrice;
    const r2 = p.rating / maxRating;

    const categoryWeight = targetProduct.category === p.category ? 0 : 0.45;
    // Bonus proximity when products share product-type keywords (e.g. airpods/earbuds)
    const sharedKeywords = p.keywords.filter((kw) => targetProduct.keywords.includes(kw)).length;
    const keywordBonus = Math.min(sharedKeywords * 0.04, 0.16);

    const rawDistance = Math.sqrt(
      Math.pow(p1 - p2, 2) + Math.pow(r1 - r2, 2) + Math.pow(categoryWeight, 2)
    );
    const distance = Math.max(0.01, Number((rawDistance - keywordBonus).toFixed(4)));
    const similarityScore = Math.max(10, Math.min(99, Math.round((1 / (1 + distance)) * 100)));

    return {
      ...p,
      distance,
      similarityScore,
    };
  });

  return distances.sort((a, b) => a.distance - b.distance).slice(0, k);
}
