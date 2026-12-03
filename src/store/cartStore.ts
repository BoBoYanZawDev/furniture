import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartState {
  carts: CartItem[];
}

interface CartActions {
  getTotalItems: () => number;
  getTotalPrice: () => number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}

const initialState: CartState = {
  carts: [],
};

export const useCartStore = create<CartState & CartActions>()(
  persist(
    immer((set, get) => ({
        ...initialState,
        getTotalItems: () => {
          return get().carts.reduce((total, item) => total + item.quantity, 0);
        },
        getTotalPrice: () => {
          return get().carts.reduce(
            (total, item) => total + item.price * item.quantity,
            0
          );
        },
        addToCart: (item: CartItem) => {
          const existingItem = get().carts.find((cartItem) => cartItem.id === item.id);
          if (existingItem) {
            set((state) => {
              const index = state.carts.findIndex((cartItem) => cartItem.id === item.id);
              if (index !== -1) {
                state.carts[index].quantity += item.quantity;
              }
            });
          } else {
            set((state) => {
              state.carts.push({...item , quantity: item.quantity || 1});
            });
          }
        },
        removeFromCart: (id: number) => {
          set((state) => {
            state.carts = state.carts.filter((item) => item.id !== id);
          });
        },
        updateQuantity: (id: number, quantity: number) => {
          set((state) => {
            const index = state.carts.findIndex((item) => item.id === id);
            if (index !== -1) {
              state.carts[index].quantity = quantity;
            }
          });
        },
    })),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
