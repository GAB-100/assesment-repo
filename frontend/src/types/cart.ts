export interface CartProduct {
  id: string;
  name: string;
  price: number;
  images: string[];
  stock: number;
}

export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  addedAt: string;
  product: CartProduct | null;
}

export interface CartData {
  items: CartItem[];
  subtotal: number;
  itemCount: number;
}

export interface AddToCartRequest {
  productId: string;
  quantity?: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}
