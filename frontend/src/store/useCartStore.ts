import { create } from "zustand";
import type { CartItem, CartData } from "@/types/cart";

interface CartState {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  setCart: (data: CartData) => void;
  addItem: (item: CartItem) => void;
  updateItem: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  itemCount: 0,
  subtotal: 0,

  setCart: (data: CartData) => {
    set({
      items: data.items,
      itemCount: data.itemCount,
      subtotal: data.subtotal,
    });
  },

  addItem: (item: CartItem) => {
    set((state) => {
      const existingItem = state.items.find(
        (i) => i.productId === item.productId
      );
      if (existingItem) {
        const updatedItems = state.items.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
        const newSubtotal = updatedItems.reduce(
          (sum, i) => sum + (i.product?.price || 0) * i.quantity,
          0
        );
        return {
          items: updatedItems,
          itemCount: updatedItems.length,
          subtotal: parseFloat(newSubtotal.toFixed(2)),
        };
      } else {
        const newItems = [...state.items, item];
        const newSubtotal = newItems.reduce(
          (sum, i) => sum + (i.product?.price || 0) * i.quantity,
          0
        );
        return {
          items: newItems,
          itemCount: newItems.length,
          subtotal: parseFloat(newSubtotal.toFixed(2)),
        };
      }
    });
  },

  updateItem: (productId: string, quantity: number) => {
    set((state) => {
      const updatedItems = state.items.map((i) =>
        i.productId === productId ? { ...i, quantity } : i
      );
      const newSubtotal = updatedItems.reduce(
        (sum, i) => sum + (i.product?.price || 0) * i.quantity,
        0
      );
      return {
        items: updatedItems,
        itemCount: updatedItems.length,
        subtotal: parseFloat(newSubtotal.toFixed(2)),
      };
    });
  },

  removeItem: (productId: string) => {
    set((state) => {
      const updatedItems = state.items.filter((i) => i.productId !== productId);
      const newSubtotal = updatedItems.reduce(
        (sum, i) => sum + (i.product?.price || 0) * i.quantity,
        0
      );
      return {
        items: updatedItems,
        itemCount: updatedItems.length,
        subtotal: parseFloat(newSubtotal.toFixed(2)),
      };
    });
  },

  clearCart: () => {
    set({
      items: [],
      itemCount: 0,
      subtotal: 0,
    });
  },
}));
