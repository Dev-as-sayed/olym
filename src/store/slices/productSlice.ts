// store/slices/productSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/* ---------------- TYPES ---------------- */

export interface ProductFilters {
  page: number;
  limit: number;
  category: string;
  search: string;
  sort: string;
  minPrice: number;
  maxPrice: number;
  inStock: boolean;
  excludeOutOfStock: boolean;
  featured: boolean;
}

interface ProductState {
  filters: ProductFilters;
}

/* ---------------- INITIAL STATE ---------------- */

const initialState: ProductState = {
  filters: {
    page: 1,
    limit: 12,
    category: "",
    search: "",
    sort: "newest",
    minPrice: 0,
    maxPrice: 1000,
    inStock: true,
    excludeOutOfStock: false,
    featured: false,
  },
};

/* ---------------- SLICE ---------------- */

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },

    setCategory(state, action: PayloadAction<string>) {
      state.filters.category = action.payload;
      state.filters.page = 1;
    },

    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
      state.filters.page = 1;
    },

    setProductFilters(state, action: PayloadAction<Partial<ProductFilters>>) {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },

    resetProductFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

/* ---------------- EXPORTS ---------------- */

export const {
  setPage,
  setCategory,
  setSearch,
  setProductFilters,
  resetProductFilters,
} = productSlice.actions;

export default productSlice.reducer;
