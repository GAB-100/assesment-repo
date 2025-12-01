import { redirect } from "react-router";
import { useAuthStore } from "@/store/useAuthStore";

export const authLoader = async () => {
  const token = useAuthStore.getState().token;
  if (!token) {
    return redirect("/login");
  }
  return null;
};

export const loginLoader = async () => {
  const token = useAuthStore.getState().token;
  if (token) {
    return redirect("/");
  }
  return null;
};
