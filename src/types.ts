export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number; // average rating
  ratingCount: number;
  description: string;
  materials: string;
  impact: string;
  image: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface RatingData {
  productId: number;
  averageRating: number;
  ratingCount: number;
}
