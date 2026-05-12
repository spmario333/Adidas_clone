
export type Product = {
  id: number
  slug: string

  name: string
  description: string

  brand: string
  category: string
  subCategory: string

  gender: "men" | "women" | "kids" | "unisex"
  ageGroup: "adult" | "kids"

  sport: string

  price: number
  discountPercentage: number
  finalPrice: number

  currency: "USD"

  sizes: string[]
  colors: string[]

  stock: number

  featured: boolean
  newArrival: boolean
  bestSeller: boolean

  rating: number
  reviewsCount: number

  thumbnail: string
  images: string[]

  tags: string[]

  createdAt: string
}