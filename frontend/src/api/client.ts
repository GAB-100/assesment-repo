import { useAuthStore } from "@/store/useAuthStore";
import type { InternalAxiosRequestConfig } from "axios";
import axios from "axios";

const API_URL = "http://localhost:3000/api";

const PUBLIC_ROUTES = ["/auth/login", "/auth/register", "/products"];

const isPublicRoute = (url: string): boolean => {
  return PUBLIC_ROUTES.some((route) => url.includes(route));
};

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (isPublicRoute(config.url || "")) {
    return config;
  }

  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export default apiClient;
