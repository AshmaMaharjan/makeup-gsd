export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: "lips" | "eyes" | "face";
  subcategory: string;
  brand: string;
  imageUrl: string;
  createdAt: string;
}

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: string;
}

export interface CartItem {
  id: number;
  userId: number;
  productId: number;
  quantity: number;
  createdAt: string;
}

export interface Order {
  id: number;
  userId: number;
  status: string;
  totalAmount: number;
  shippingName: string;
  shippingAddress: string;
  shippingCity: string;
  shippingZip: string;
  createdAt: string;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  priceAtPurchase: number;
}
