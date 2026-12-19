import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem, MenuItemAddOn, MenuItemVariant } from "@/lib/data/menu";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  variantLabel?: string;
  addOns?: MenuItemAddOn[];
  description?: string;
  weight?: string;
}

export function getMenuCartId(
  item: MenuItem,
  variant: MenuItemVariant | undefined,
  addOns: MenuItemAddOn[] = []
) {
  if (!variant && addOns.length === 0) return item.id;
  if (variant && addOns.length === 0) return `${item.id}__${variant.label}`;
  const choices = JSON.stringify([variant?.label ?? "", addOns.map((extra) => extra.id).sort()]);
  return `${item.id}__${encodeURIComponent(choices)}`;
}

export function makeCartItem(
  item: MenuItem,
  variant?: MenuItemVariant,
  addOns: MenuItemAddOn[] = []
): Omit<CartItem, "quantity"> {
  const selectedAddOns = [...addOns].sort((a, b) => a.id.localeCompare(b.id));
  const variantLabel = variant?.label;
  return {
    id: getMenuCartId(item, variant, selectedAddOns),
    name: `${item.name}${variantLabel ? ` (${variantLabel})` : ""}`,
    price: (variant?.price ?? item.price) + selectedAddOns.reduce((sum, extra) => sum + extra.price, 0),
    image: item.image,
    variantLabel,
    addOns: selectedAddOns,
    description: item.description,
    weight: item.weight || item.quantity,
  };
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const existing = get().items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, quantity: 1 }] });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((i) => i.id !== id) });
        } else {
          set({
            items: get().items.map((i) =>
              i.id === id ? { ...i, quantity } : i
            ),
          });
        }
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart",
    }
  )
);

export const selectTotalItems = (state: CartStore) =>
  state.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectTotalPrice = (state: CartStore) =>
  state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
