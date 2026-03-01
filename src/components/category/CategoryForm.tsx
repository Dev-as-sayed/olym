// src/components/category/CategoryForm.tsx
"use client";

import { useEffect, useState } from "react";
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "@/store/api/categoryApi";
import { closeCategoryModal } from "@/store/slices/categorySlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { X, AlertCircle, Check, Folder } from "lucide-react";

export default function CategoryForm() {
  const dispatch = useAppDispatch();
  const { selectedCategory, isModalOpen } = useAppSelector((s) => s.category);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugError, setSlugError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const [createCategory, { isLoading: creating, error: createError }] =
    useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating, error: updateError }] =
    useUpdateCategoryMutation();

  useEffect(() => {
    if (selectedCategory) {
      setName(selectedCategory.name);
      setSlug(selectedCategory.slug);
    } else {
      setName("");
      setSlug("");
    }
    setSlugError("");
    setGeneralError("");
  }, [selectedCategory]);

  // Generate slug from name
  useEffect(() => {
    if (!selectedCategory && name.trim()) {
      const generatedSlug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setSlug(generatedSlug);
    }
  }, [name, selectedCategory]);

  if (!isModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSlugError("");
    setGeneralError("");

    // Validate slug format
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setSlugError(
        "Slug can only contain lowercase letters, numbers, and hyphens"
      );
      return;
    }

    try {
      if (selectedCategory) {
        await updateCategory({
          slug: selectedCategory.slug,
          data: { name, slug },
        }).unwrap();
      } else {
        await createCategory({ name, slug }).unwrap();
      }
      dispatch(closeCategoryModal());
    } catch (error: any) {
      if (
        error?.data?.message?.includes("slug") ||
        error?.data?.message?.includes("unique")
      ) {
        setSlugError(
          "This slug is already taken. Please choose a different one."
        );
      } else {
        setGeneralError(error?.data?.message || "An error occurred");
      }
    }
  };

  const isLoading = creating || updating;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in"
        onClick={() => !isLoading && dispatch(closeCategoryModal())}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-10 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 flex items-center justify-center">
              <Folder className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {selectedCategory ? "Edit Category" : "Create Category"}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {selectedCategory
                  ? "Update category details"
                  : "Add a new product category"}
              </p>
            </div>
          </div>
          <button
            onClick={() => !isLoading && dispatch(closeCategoryModal())}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            disabled={isLoading}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* General Error */}
          {generalError && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                <p className="text-sm text-red-600 dark:text-red-400">
                  {generalError}
                </p>
              </div>
            </div>
          )}

          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category Name *
            </label>
            <input
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g., Electronics, Clothing, Food"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          {/* Slug Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              URL Slug *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500">/categories/</span>
              </div>
              <input
                className={`w-full pl-28 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                  slugError
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 dark:border-gray-700"
                }`}
                placeholder="electronics"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase())}
                required
                disabled={isLoading}
              />
            </div>
            {slugError ? (
              <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                <AlertCircle size={14} />
                {slugError}
              </p>
            ) : (
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Lowercase letters, numbers, and hyphens only
              </p>
            )}
          </div>

          {/* Preview */}
          <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              URL Preview
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 break-all">
              https://example.com/categories/{slug || "..."}
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => dispatch(closeCategoryModal())}
              className="px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading || !name.trim() || !slug.trim()}
              className="px-5 py-2.5 rounded-xl bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {selectedCategory ? "Updating..." : "Creating..."}
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Check size={18} />
                  {selectedCategory ? "Update Category" : "Create Category"}
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
