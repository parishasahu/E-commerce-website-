import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/data/mockData';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  coupon: string | null;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  getSubtotal: () => number;
  getDiscount: () => number;
  getTaxes: () => number;
  getShipping: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      addItem: (product) => {
        const items = get().items;
        const existingItem = items.find((i) => i.product.id === product.id);
        if (existingItem) {
          set({
            items: items.map((i) =>
              i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...items, { product, quantity: 1 }] });
        }
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((i) => i.product.id !== productId) });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        });
      },
      clearCart: () => set({ items: [], coupon: null }),
      applyCoupon: (code) => {
        // Mock coupon logic: LUXURY10 for 10% off
        if (code.toUpperCase() === 'LUXURY10') {
          set({ coupon: 'LUXURY10' });
        } else {
          // You could throw or return false in a real app
          set({ coupon: null });
        }
      },
      removeCoupon: () => set({ coupon: null }),
      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },
      getDiscount: () => {
        const subtotal = get().getSubtotal();
        if (get().coupon === 'LUXURY10') return subtotal * 0.1;
        return 0;
      },
      getTaxes: () => {
        // Assume 5% tax on subtotal after discount
        const taxable = get().getSubtotal() - get().getDiscount();
        return taxable * 0.05;
      },
      getShipping: () => {
        const subtotal = get().getSubtotal();
        if (subtotal === 0) return 0;
        return subtotal > 500 ? 0 : 25; // Free shipping over 500
      },
      getTotal: () => {
        return get().getSubtotal() - get().getDiscount() + get().getTaxes() + get().getShipping();
      },
    }),
    {
      name: 'luxury-cart-storage',
    }
  )
);
