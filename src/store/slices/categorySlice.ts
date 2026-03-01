import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Category } from "../api/categoryApi";

interface CategoryState {
  selectedCategory: Category | null;
  isModalOpen: boolean;
  search: string;
}

const initialState: CategoryState = {
  selectedCategory: null,
  isModalOpen: false,
  search: "",
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    /**
     * Select category (admin edit / product filter)
     */
    setSelectedCategory(state, action: PayloadAction<Category | null>) {
      state.selectedCategory = action.payload;
    },

    /**
     * Admin modal control
     */
    openCategoryModal(state) {
      state.isModalOpen = true;
    },

    closeCategoryModal(state) {
      state.isModalOpen = false;
      state.selectedCategory = null;
    },

    /**
     * Category search (admin table)
     */
    setCategorySearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },

    resetCategoryState() {
      return initialState;
    },
  },
});

export const {
  setSelectedCategory,
  openCategoryModal,
  closeCategoryModal,
  setCategorySearch,
  resetCategoryState,
} = categorySlice.actions;

export default categorySlice.reducer;
