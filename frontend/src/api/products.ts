import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";
import type { ProductsData, ProductWithReviews } from "@/types/product";

export const getProducts = async (): Promise<ApiResponse<ProductsData>> => {
  const response = await apiClient.get<ApiResponse<ProductsData>>("/products");
  return response.data;
};

export const getProduct = async (
  id: string
): Promise<ApiResponse<ProductWithReviews>> => {
  const response = await apiClient.get<ApiResponse<ProductWithReviews>>(
    `/products/${id}`
  );
  return response.data;
};
