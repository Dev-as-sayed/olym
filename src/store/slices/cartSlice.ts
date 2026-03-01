// store/slices/cartSlice.ts
import { createSlice, PayloadAction, createSelector } from "@reduxjs/toolkit";
import { RootState } from "@/store/store";
import { useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";

/* =======================
   Types
======================= */

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  discountedPrice?: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
  maxStock: number;
  sku?: string;
  brand?: string;
  category?: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
}

export interface WishlistItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  discountedPrice?: number;
  image: string;
  inStock: boolean;
  stockCount: number;
  category?: string;
  brand?: string;
  addedAt: string;
}

interface CartState {
  cartItems: CartItem[];
  wishlistItems: WishlistItem[];
  recentlyViewed: string[]; // Product IDs
  cartTotal: number;
  cartDiscount: number;
  shippingCost: number;
  taxRate: number;
  lastUpdated: string;
}

interface UpdateQuantityPayload {
  productId: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface MoveToCartPayload {
  wishlistItemId: string;
  size?: string;
  color?: string;
  quantity?: number;
}

/* =======================
   Storage Keys
======================= */

const STORAGE_KEYS = {
  CART: "olym_cart",
  WISHLIST: "olym_wishlist",
  RECENTLY_VIEWED: "olym_recently_viewed",
  SETTINGS: "olym_cart_settings",
};

/* =======================
   Storage Helpers
======================= */

const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  if (typeof window === "undefined") return defaultValue;

  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const saveToStorage = <T>(key: string, value: T): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

/* =======================
   Helper Functions
======================= */

const calculateCartSummary = (items: CartItem[]) => {
  const subtotal = items.reduce(
    (sum, item) => sum + (item.discountedPrice || item.price) * item.quantity,
    0,
  );
  const discount = items.reduce(
    (sum, item) =>
      item.discountedPrice
        ? sum + (item.price - item.discountedPrice) * item.quantity
        : sum,
    0,
  );
  const total = subtotal;

  return { subtotal, discount, total };
};

/* =======================
   Initial State (with localStorage)
======================= */

const loadInitialState = (): CartState => {
  const cartItems = loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  const wishlistItems = loadFromStorage<WishlistItem[]>(
    STORAGE_KEYS.WISHLIST,
    [],
  );
  const recentlyViewed = loadFromStorage<string[]>(
    STORAGE_KEYS.RECENTLY_VIEWED,
    [],
  );
  const settings = loadFromStorage<Partial<CartState>>(
    STORAGE_KEYS.SETTINGS,
    {},
  );

  const { subtotal, discount } = calculateCartSummary(cartItems);

  return {
    cartItems,
    wishlistItems,
    recentlyViewed,
    cartTotal: subtotal,
    cartDiscount: discount,
    shippingCost: settings.shippingCost || 0,
    taxRate: settings.taxRate || 0.1,
    lastUpdated: new Date().toISOString(),
  };
};

/* =======================
   Slice
======================= */

const cartSlice = createSlice({
  name: "cart",
  initialState: loadInitialState(),
  reducers: {
    /* ---------- CART ---------- */

    addToCart(state, action: PayloadAction<CartItem>) {
      const existingItem = state.cartItems.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.size === action.payload.size &&
          item.color === action.payload.color,
      );

      if (existingItem) {
        const newQuantity = existingItem.quantity + action.payload.quantity;
        existingItem.quantity = Math.min(newQuantity, existingItem.maxStock);
      } else {
        state.cartItems.push({
          ...action.payload,
          id: `${action.payload.productId}-${Date.now()}`,
        });
      }

      const summary = calculateCartSummary(state.cartItems);
      state.cartTotal = summary.total;
      state.cartDiscount = summary.discount;
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      saveToStorage(STORAGE_KEYS.CART, state.cartItems);
    },

    removeFromCart(state, action: PayloadAction<string>) {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload,
      );

      const summary = calculateCartSummary(state.cartItems);
      state.cartTotal = summary.total;
      state.cartDiscount = summary.discount;
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      saveToStorage(STORAGE_KEYS.CART, state.cartItems);
    },

    updateCartQuantity(state, action: PayloadAction<UpdateQuantityPayload>) {
      const { productId, quantity, size, color } = action.payload;

      const item = state.cartItems.find(
        (i) =>
          i.productId === productId && i.size === size && i.color === color,
      );

      if (item) {
        item.quantity = Math.max(1, Math.min(quantity, item.maxStock));

        const summary = calculateCartSummary(state.cartItems);
        state.cartTotal = summary.total;
        state.cartDiscount = summary.discount;
        state.lastUpdated = new Date().toISOString();

        // Save to localStorage
        saveToStorage(STORAGE_KEYS.CART, state.cartItems);
      }
    },

    clearCart(state) {
      state.cartItems = [];
      state.cartTotal = 0;
      state.cartDiscount = 0;
      state.lastUpdated = new Date().toISOString();

      // Clear from localStorage (with SSR guard)
      if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEYS.CART);
      }
    },

    moveToCartFromWishlist(state, action: PayloadAction<MoveToCartPayload>) {
      const { wishlistItemId, size, color, quantity = 1 } = action.payload;
      const wishlistItem = state.wishlistItems.find(
        (item) => item.id === wishlistItemId,
      );

      if (wishlistItem) {
        const existingCartItem = state.cartItems.find(
          (item) =>
            item.productId === wishlistItem.productId &&
            item.size === size &&
            item.color === color,
        );

        if (existingCartItem) {
          // Ensure we don't exceed max stock
          existingCartItem.quantity = Math.min(
            existingCartItem.quantity + quantity,
            existingCartItem.maxStock,
          );
        } else {
          state.cartItems.push({
            id: `${wishlistItem.productId}-${Date.now()}`,
            productId: wishlistItem.productId,
            name: wishlistItem.name,
            price: wishlistItem.price,
            discountedPrice: wishlistItem.discountedPrice,
            image: wishlistItem.image,
            quantity,
            size,
            color,
            maxStock: wishlistItem.stockCount,
            category: wishlistItem.category,
            brand: wishlistItem.brand,
          });
        }

        state.wishlistItems = state.wishlistItems.filter(
          (item) => item.id !== wishlistItemId,
        );

        const summary = calculateCartSummary(state.cartItems);
        state.cartTotal = summary.total;
        state.cartDiscount = summary.discount;
        state.lastUpdated = new Date().toISOString();

        // Save to localStorage
        saveToStorage(STORAGE_KEYS.CART, state.cartItems);
        saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlistItems);
      }
    },

    /* ---------- WISHLIST ---------- */

    addToWishlist(state, action: PayloadAction<WishlistItem>) {
      const exists = state.wishlistItems.some(
        (item) => item.productId === action.payload.productId,
      );

      if (!exists) {
        state.wishlistItems.push({
          ...action.payload,
          id: `${action.payload.productId}-${Date.now()}`,
          addedAt: new Date().toISOString(),
        });
        state.lastUpdated = new Date().toISOString();

        // Save to localStorage
        saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlistItems);
      }
    },

    removeFromWishlist(state, action: PayloadAction<string>) {
      // Remove by productId for consistency
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item.productId !== action.payload,
      );
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlistItems);
    },

    removeWishlistItemById(state, action: PayloadAction<string>) {
      // Alternative: Remove by wishlist item ID
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item.id !== action.payload,
      );
      state.lastUpdated = new Date().toISOString();

      // Save to localStorage
      saveToStorage(STORAGE_KEYS.WISHLIST, state.wishlistItems);
    },

    clearWishlist(state) {
      state.wishlistItems = [];
      state.lastUpdated = new Date().toISOString();

      // Clear from localStorage (with SSR guard)
      if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEYS.WISHLIST);
      }
    },

    /* ---------- RECENTLY VIEWED ---------- */

    addToRecentlyViewed(state, action: PayloadAction<string>) {
      const productId = action.payload;
      state.recentlyViewed = [
        productId,
        ...state.recentlyViewed.filter((id) => id !== productId).slice(0, 9),
      ];

      // Save to localStorage
      saveToStorage(STORAGE_KEYS.RECENTLY_VIEWED, state.recentlyViewed);
    },

    clearRecentlyViewed(state) {
      state.recentlyViewed = [];

      // Clear from localStorage (with SSR guard)
      if (typeof window !== "undefined") {
        localStorage.removeItem(STORAGE_KEYS.RECENTLY_VIEWED);
      }
    },

    /* ---------- SETTINGS ---------- */

    setShippingCost(state, action: PayloadAction<number>) {
      state.shippingCost = action.payload;
      state.lastUpdated = new Date().toISOString();

      // Save settings to localStorage
      const settings = {
        shippingCost: state.shippingCost,
        taxRate: state.taxRate,
      };
      saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    },

    setTaxRate(state, action: PayloadAction<number>) {
      state.taxRate = action.payload;
      state.lastUpdated = new Date().toISOString();

      // Save settings to localStorage
      const settings = {
        shippingCost: state.shippingCost,
        taxRate: state.taxRate,
      };
      saveToStorage(STORAGE_KEYS.SETTINGS, settings);
    },

    /* ---------- SYNC ---------- */

    syncCartFromStorage(state) {
      const cartItems = loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, []);
      const wishlistItems = loadFromStorage<WishlistItem[]>(
        STORAGE_KEYS.WISHLIST,
        [],
      );
      const recentlyViewed = loadFromStorage<string[]>(
        STORAGE_KEYS.RECENTLY_VIEWED,
        [],
      );
      const settings = loadFromStorage<Partial<CartState>>(
        STORAGE_KEYS.SETTINGS,
        {},
      );

      state.cartItems = cartItems;
      state.wishlistItems = wishlistItems;
      state.recentlyViewed = recentlyViewed;
      state.shippingCost = settings.shippingCost || 0;
      state.taxRate = settings.taxRate || 0.1;

      const summary = calculateCartSummary(cartItems);
      state.cartTotal = summary.total;
      state.cartDiscount = summary.discount;
      state.lastUpdated = new Date().toISOString();
    },

    resetCartState(state) {
      // Reset to initial empty state
      state.cartItems = [];
      state.wishlistItems = [];
      state.recentlyViewed = [];
      state.cartTotal = 0;
      state.cartDiscount = 0;
      state.shippingCost = 0;
      state.taxRate = 0.1;
      state.lastUpdated = new Date().toISOString();

      // Clear all localStorage (with SSR guard)
      if (typeof window !== "undefined") {
        Object.values(STORAGE_KEYS).forEach((key) => {
          localStorage.removeItem(key);
        });
      }
    },
  },
});

/* =======================
   Selectors
======================= */

export const selectCartItemsCount = createSelector(
  [(state: RootState) => state.cart.cartItems],
  (cartItems) => cartItems.reduce((total, item) => total + item.quantity, 0),
);

export const selectWishlistItemsCount = createSelector(
  [(state: RootState) => state.cart.wishlistItems],
  (wishlistItems) => wishlistItems.length,
);

export const selectCartSubtotal = createSelector(
  [(state: RootState) => state.cart.cartItems],
  (cartItems) =>
    cartItems.reduce(
      (sum, item) => sum + (item.discountedPrice || item.price) * item.quantity,
      0,
    ),
);

export const selectTotalDiscount = createSelector(
  [(state: RootState) => state.cart.cartItems],
  (cartItems) =>
    cartItems.reduce(
      (sum, item) =>
        item.discountedPrice
          ? sum + (item.price - item.discountedPrice) * item.quantity
          : sum,
      0,
    ),
);

export const selectTotalPrice = createSelector(
  [
    selectCartSubtotal,
    (state: RootState) => state.cart.shippingCost,
    (state: RootState) => state.cart.taxRate,
  ],
  (subtotal, shippingCost, taxRate) => {
    const tax = subtotal * taxRate;
    return subtotal + shippingCost + tax;
  },
);

export const selectIsInWishlist = (productId: string) =>
  createSelector(
    [(state: RootState) => state.cart.wishlistItems],
    (wishlistItems) =>
      wishlistItems.some((item) => item.productId === productId),
  );

export const selectIsInCart = (
  productId: string,
  size?: string,
  color?: string,
) =>
  createSelector([(state: RootState) => state.cart.cartItems], (cartItems) =>
    cartItems.some(
      (item) =>
        item.productId === productId &&
        item.size === size &&
        item.color === color,
    ),
  );

/* =======================
   Custom Hooks for localStorage Sync
======================= */

export const useCartSync = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Sync on mount
    dispatch(cartSlice.actions.syncCartFromStorage());

    // Listen for storage events from other tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (
        e.key === STORAGE_KEYS.CART ||
        e.key === STORAGE_KEYS.WISHLIST ||
        e.key === STORAGE_KEYS.RECENTLY_VIEWED ||
        e.key === STORAGE_KEYS.SETTINGS
      ) {
        dispatch(cartSlice.actions.syncCartFromStorage());
      }
    };

    if (typeof window !== "undefined") {
      window.addEventListener("storage", handleStorageChange);

      return () => {
        window.removeEventListener("storage", handleStorageChange);
      };
    }
  }, [dispatch]);
};

/* =======================
   Exports
======================= */

export const {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
  moveToCartFromWishlist,
  addToWishlist,
  removeFromWishlist,
  removeWishlistItemById,
  clearWishlist,
  addToRecentlyViewed,
  clearRecentlyViewed,
  setShippingCost,
  setTaxRate,
  syncCartFromStorage,
  resetCartState,
} = cartSlice.actions;

export default cartSlice.reducer;
