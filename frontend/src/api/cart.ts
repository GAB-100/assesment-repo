import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";
import type {
  CartData,
  AddToCartRequest,
  UpdateCartItemRequest,
  CartItem,
} from "@/types/cart";

export const getCart = async (): Promise<ApiResponse<CartData>> => {
  const response = await apiClient.get<ApiResponse<CartData>>("/cart");
  return response.data;
};

export const addToCart = async (
  data: AddToCartRequest
): Promise<ApiResponse<CartItem>> => {
  const response = await apiClient.post<ApiResponse<CartItem>>("/cart", data);
  return response.data;
};

export const updateCartItem = async (
  productId: string,
  data: UpdateCartItemRequest
): Promise<ApiResponse<CartItem>> => {
  const response = await apiClient.put<ApiResponse<CartItem>>(
    `/cart/${productId}`,
    data
  );
  return response.data;
};

export const removeFromCart = async (
  productId: string
): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>(
    `/cart/${productId}`
  );
  return response.data;
};

export const clearCart = async (): Promise<ApiResponse<null>> => {
  const response = await apiClient.delete<ApiResponse<null>>("/cart");
  return response.data;
};
