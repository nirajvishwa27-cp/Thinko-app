import { create } from "zustand";

type CartStore = {
  items: number[];
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
};

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addToCart: (id) =>
    set((state) => ({ items: [...state.items, id] })),
  removeFromCart: (id) =>
    set((state) => ({ items: state.items.filter((item) => item !== id) })),
}));
