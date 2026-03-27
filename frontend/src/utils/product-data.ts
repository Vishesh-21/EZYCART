import type { Product } from "../types/product-data";

export const products: Product[] = [
  {
    id: "1",
    title: "Premium Running Sneakers",
    price: 129.99,
    description: "Lightweight and breathable sneakers for everyday performance.",
    category: "Footwear",
    subcategory: "Running Shoes",
    bestseller: true,
    sizes: ["7", "8", "9", "10", "11"],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
    ],
    stock: 25,
    date: "2026-02-01",
  },
  {
    id: "2",
    title: "Classic White Sneakers",
    price: 99.99,
    description: "Minimal white sneakers perfect for casual outfits.",
    category: "Footwear",
    subcategory: "Casual Shoes",
    bestseller: false,
    sizes: ["6", "7", "8", "9", "10"],
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
      "https://images.unsplash.com/photo-1528701800489-20be9c0b3f0f"
    ],
    stock: 18,
    date: "2026-01-28",
  },
  {
    id: "3",
    title: "Denim Jacket",
    price: 89.99,
    description: "Stylish denim jacket with a modern fit.",
    category: "Fashion",
    subcategory: "Outerwear",
    bestseller: true,
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1520975916090-3105956dac38",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5"
    ],
    stock: 30,
    date: "2026-02-03",
  },
  {
    id: "4",
    title: "Cotton T-Shirt",
    price: 29.99,
    description: "Soft and breathable cotton t-shirt for daily wear.",
    category: "Fashion",
    subcategory: "T-Shirts",
    bestseller: false,
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
    ],
    stock: 50,
    date: "2026-01-15",
  },
  {
    id: "5",
    title: "Leather Wallet",
    price: 49.99,
    description: "Slim leather wallet with RFID protection.",
    category: "Accessories",
    subcategory: "Wallets",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1601597111158-2fceff292cdc",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505"
    ],
    stock: 40,
    date: "2026-01-10",
  },
  {
    id: "6",
    title: "Travel Backpack",
    price: 179.99,
    description: "Spacious backpack for travel and daily commute.",
    category: "Accessories",
    subcategory: "Bags",
    bestseller: false,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
    ],
    stock: 20,
    date: "2026-01-18",
  },
  {
    id: "7",
    title: "Wireless Headphones",
    price: 199.99,
    description: "Noise-cancelling headphones with premium sound.",
    category: "Electronics",
    subcategory: "Audio",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1518441902117-14cdb1f81a9f",
      "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
    ],
    stock: 15,
    date: "2026-02-02",
  },
  {
    id: "8",
    title: "Mechanical Keyboard",
    price: 119.99,
    description: "RGB mechanical keyboard with tactile switches.",
    category: "Electronics",
    subcategory: "Computer Accessories",
    bestseller: false,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
      "https://images.unsplash.com/photo-1518770660439-4636190af475"
    ],
    stock: 22,
    date: "2026-01-25",
  },
  {
    id: "9",
    title: "Smart Fitness Watch",
    price: 149.99,
    description: "Track workouts, heart rate and daily activity.",
    category: "Electronics",
    subcategory: "Wearables",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a"
    ],
    stock: 28,
    date: "2026-02-04",
  },
  {
    id: "10",
    title: "Gaming Mouse",
    price: 59.99,
    description: "High precision gaming mouse with RGB lighting.",
    category: "Electronics",
    subcategory: "Computer Accessories",
    bestseller: false,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7"
    ],
    stock: 35,
    date: "2026-01-30",
  },

  // 11–20 (Home + Furniture + More Fashion)

  {
    id: "11",
    title: "Ergonomic Office Chair",
    price: 249.99,
    description: "Comfortable adjustable chair for long working hours.",
    category: "Furniture",
    subcategory: "Office",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8",
      "https://images.unsplash.com/photo-1505798577917-a65157d3320a"
    ],
    stock: 12,
    date: "2026-01-12",
  },
  {
    id: "12",
    title: "Wooden Study Desk",
    price: 299.99,
    description: "Minimal wooden desk for modern workspace.",
    category: "Furniture",
    subcategory: "Office",
    bestseller: false,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4",
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
    ],
    stock: 10,
    date: "2026-01-08",
  },
  {
    id: "13",
    title: "Table Lamp",
    price: 59.99,
    description: "Modern LED lamp for bedside and desks.",
    category: "Home Decor",
    subcategory: "Lighting",
    bestseller: false,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9"
    ],
    stock: 45,
    date: "2026-01-22",
  },
  {
    id: "14",
    title: "Ceramic Mug Set",
    price: 34.99,
    description: "Elegant ceramic coffee mug set of 4.",
    category: "Home Decor",
    subcategory: "Kitchen",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
    ],
    stock: 60,
    date: "2026-01-19",
  },
  {
    id: "15",
    title: "Bluetooth Speaker",
    price: 69.99,
    description: "Portable speaker with deep bass and long battery life.",
    category: "Electronics",
    subcategory: "Audio",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      "https://images.unsplash.com/photo-1589003077984-894e133dabab"
    ],
    stock: 27,
    date: "2026-02-05",
  },
  {
    id: "16",
    title: "Sports Shorts",
    price: 39.99,
    description: "Breathable workout shorts for active lifestyle.",
    category: "Fashion",
    subcategory: "Sportswear",
    bestseller: false,
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1593032465171-8f0f0c1e2b1e",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
    ],
    stock: 33,
    date: "2026-01-27",
  },
  {
    id: "17",
    title: "Hooded Sweatshirt",
    price: 79.99,
    description: "Cozy hoodie made from premium cotton blend.",
    category: "Fashion",
    subcategory: "Hoodies",
    bestseller: true,
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531"
    ],
    stock: 26,
    date: "2026-02-06",
  },
  {
    id: "18",
    title: "Sunglasses",
    price: 59.99,
    description: "UV-protected stylish sunglasses.",
    category: "Accessories",
    subcategory: "Eyewear",
    bestseller: false,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4"
    ],
    stock: 38,
    date: "2026-01-14",
  },
  {
    id: "19",
    title: "Smartphone 5G Pro",
    price: 799.99,
    description: "Flagship smartphone with pro-grade camera.",
    category: "Electronics",
    subcategory: "Mobile Phones",
    bestseller: true,
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      "https://images.unsplash.com/photo-1580913428735-bd3c269d6a82"
    ],
    stock: 14,
    date: "2026-02-05",
  },
  {
    id: "20",
    title: "Leather Belt",
    price: 44.99,
    description: "Premium leather belt with metal buckle.",
    category: "Accessories",
    subcategory: "Belts",
    bestseller: false,
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7",
      "https://images.unsplash.com/photo-1589987607627-6c91b7f77c6b"
    ],
    stock: 42,
    date: "2026-01-16",
  }
];
