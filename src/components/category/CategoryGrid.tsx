"use client";

import { Category } from "@/store/api/categoryApi";
import CategoryActions from "./CategoryActions";
import { Folder, Package, Calendar } from "lucide-react";

interface Props {
  categories: Category[];
  loading: boolean;
}

export default function CategoryGrid({ categories, loading }: Props) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="animate-pulse bg-gray-200 dark:bg-gray-800 rounded-2xl h-40"
          />
        ))}
      </div>
    );
  }

  if (!categories.length) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <Folder className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
          No categories found
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Get started by creating your first category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {categories.map((category) => (
        <div
          key={category.id}
          className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 md:p-5 hover:shadow-xl transition-all duration-300"
        >
          {/* Gradient Corner - Hidden on mobile to save space */}
          <div className="hidden md:block absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-transparent rounded-tr-2xl" />

          <div className="flex items-start justify-between mb-3 md:mb-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Folder className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="scale-90 md:scale-100">
              <CategoryActions category={category} />
            </div>
          </div>

          <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {category.name}
          </h3>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-3 md:mb-4 break-all">
            {category.slug}
          </p>

          <div className="flex items-center justify-between text-xs md:text-sm">
            <span className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-400">
              <Package className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden sm:inline">
                {(category as any)?.products?.length || 0} products
              </span>
              <span className="sm:hidden">
                {(category as any)?.products?.length || 0}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-gray-500 dark:text-gray-500">
              <Calendar className="w-3 h-3 md:w-4 md:h-4" />
              {category.createdAt
                ? new Date(category.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "—"}
            </span>
          </div>

          {/* Hover effect - Only on desktop */}
          <div className="hidden md:block absolute inset-0 border-2 border-transparent group-hover:border-blue-500/20 rounded-2xl transition-colors pointer-events-none" />
        </div>
      ))}
    </div>
  );
}
