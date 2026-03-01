// src/components/category/CategoryActions.tsx
"use client";

import { Category } from "@/store/api/categoryApi";
import {
  openCategoryModal,
  setSelectedCategory,
} from "@/store/slices/categorySlice";
import DeleteCategory from "./DeleteCategory";
import { useAppDispatch } from "@/store/hooks";
import { Edit2, MoreVertical, Eye } from "lucide-react";
import { useState } from "react";

export default function CategoryActions({ category }: { category: Category }) {
  const dispatch = useAppDispatch();
  const [showMenu, setShowMenu] = useState(false);

  const handleEdit = () => {
    dispatch(setSelectedCategory(category));
    dispatch(openCategoryModal());
    setShowMenu(false);
  };

  return (
    <div className="relative">
      {/* Desktop Actions */}
      <div className="hidden sm:flex items-center gap-2">
        <button
          onClick={() => {
            window.open(`/categories/${category.slug}`, "_blank");
          }}
          className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
          title="View Category"
        >
          <Eye size={18} />
        </button>
        <button
          onClick={handleEdit}
          className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
          title="Edit Category"
        >
          <Edit2 size={18} />
        </button>
        <DeleteCategory slug={category.slug} />
      </div>

      {/* Mobile Menu */}
      <div className="sm:hidden">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <MoreVertical size={20} />
        </button>

        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-20 animate-in slide-in-from-top-5">
              <button
                onClick={() => {
                  window.open(`/categories/${category.slug}`, "_blank");
                  setShowMenu(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
              >
                <Eye size={16} />
                View Category
              </button>
              <button
                onClick={handleEdit}
                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
              >
                <Edit2 size={16} />
                Edit Category
              </button>
              <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
                <DeleteCategory slug={category.slug} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
