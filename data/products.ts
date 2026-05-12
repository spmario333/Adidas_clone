import { Product } from "@/types/product";


export const product: Product[]=[
     {
    id: 1,
    slug: "ultraboost-light-black",

    name: "Ultraboost Light",
    description:
      "High-performance running shoes with responsive cushioning.",

    brand: "Adidas",

    category: "Shoes",
    subCategory: "Running",

    gender: "men",
    ageGroup: "adult",

    sport: "Running",

    price: 190,
    discountPercentage: 15,
    finalPrice: 161.5,

    currency: "USD",

    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "White"],

    stock: 14,

    featured: true,
    newArrival: true,
    bestSeller: true,

    rating: 4.8,
    reviewsCount: 234,

    thumbnail: "/products/ultraboost-black/main.jpg",

    images: [
      "/products/ultraboost-black/1.jpg",
      "/products/ultraboost-black/2.jpg",
      "/products/ultraboost-black/3.jpg",
    ],

    tags: ["running", "comfort", "boost", "premium"],

    createdAt: "2026-05-01",
  },

  {
    id: 2,
    slug: "essentials-hoodie-gray",

    name: "Essentials Hoodie",
    description:
      "Soft fleece hoodie for everyday comfort and streetwear style.",

    brand: "Adidas",

    category: "Clothing",
    subCategory: "Hoodies",

    gender: "unisex",
    ageGroup: "adult",

    sport: "Lifestyle",

    price: 75,
    discountPercentage: 20,
    finalPrice: 60,

    currency: "USD",

    sizes: ["S", "M", "L", "XL"],
    colors: ["Gray", "Black"],

    stock: 30,

    featured: true,
    newArrival: false,
    bestSeller: true,

    rating: 4.5,
    reviewsCount: 98,

    thumbnail: "/products/hoodie-gray/main.jpg",

    images: [
      "/products/hoodie-gray/1.jpg",
      "/products/hoodie-gray/2.jpg",
    ],

    tags: ["hoodie", "streetwear", "casual"],

    createdAt: "2026-04-15",
  },

  {
    id: 3,
    slug: "predator-elite-fg",

    name: "Predator Elite FG",
    description:
      "Elite football boots designed for precision and control.",

    brand: "Adidas",

    category: "Shoes",
    subCategory: "Football",

    gender: "men",
    ageGroup: "adult",

    sport: "Football",

    price: 260,
    discountPercentage: 10,
    finalPrice: 234,

    currency: "USD",

    sizes: ["8", "9", "10", "11"],
    colors: ["Red", "Black"],

    stock: 8,

    featured: true,
    newArrival: true,
    bestSeller: false,

    rating: 4.9,
    reviewsCount: 321,

    thumbnail: "/products/predator/main.jpg",

    images: [
      "/products/predator/1.jpg",
      "/products/predator/2.jpg",
    ],

    tags: ["football", "elite", "boots"],

    createdAt: "2026-05-03",
  },

  {
    id: 4,
    slug: "kids-training-set-blue",

    name: "Kids Training Set",
    description:
      "Comfortable two-piece training outfit for active kids.",

    brand: "Adidas",

    category: "Clothing",
    subCategory: "Training",

    gender: "kids",
    ageGroup: "kids",

    sport: "Training",

    price: 55,
    discountPercentage: 5,
    finalPrice: 52.25,

    currency: "USD",

    sizes: ["XS", "S", "M"],
    colors: ["Blue", "White"],

    stock: 22,

    featured: false,
    newArrival: true,
    bestSeller: false,

    rating: 4.4,
    reviewsCount: 43,

    thumbnail: "/products/kids-set/main.jpg",

    images: [
      "/products/kids-set/1.jpg",
      "/products/kids-set/2.jpg",
    ],

    tags: ["kids", "training", "comfort"],

    createdAt: "2026-04-29",
  },
]