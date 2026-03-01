"use client";

import { Category } from "@/store/api/categoryApi";
import CategoryActions from "./CategoryActions";
import { Folder, Package, Calendar, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Props {
  categories: Category[];
  loading: boolean;
}

export default function CategoryTable({ categories, loading }: Props) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400">
            Loading categories...
          </p>
        </div>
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
    <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              <th className="py-4 px-6 text-left text-sm font-semibold text-gray-900 dark:text-white">
                <div className="flex items-center gap-2">
                  <Folder size={16} />
                  Category
                </div>
              </th>
              <th className="py-4 px-6 text-left text-sm font-semibold text-gray-900 dark:text-white">
                <div className="flex items-center gap-2">
                  <Package size={16} />
                  Products
                </div>
              </th>
              <th className="py-4 px-6 text-left text-sm font-semibold text-gray-900 dark:text-white">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  Created
                </div>
              </th>
              <th className="py-4 px-6 text-right text-sm font-semibold text-gray-900 dark:text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {categories.map((category) => (
              <tr
                key={category.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500/20 to-blue-600/20 flex items-center justify-center">
                      <Folder className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {category.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {category.slug}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    {(category as any)?.products?.length || 0} products
                  </span>
                </td>
                <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                  {category.createdAt
                    ? new Date(category.createdAt).toLocaleDateString()
                    : "—"}
                </td>
                <td className="py-4 px-6 text-right">
                  <CategoryActions category={category} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile List */}
      <div className="md:hidden space-y-2 p-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                  <Folder className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {category.slug}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="inline-flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                      <Package size={14} />
                      {(category as any)?.products?.length || 0} products
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar size={14} />
                      {category.createdAt
                        ? new Date(category.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            }
                          )
                        : "—"}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() =>
                  setExpandedRow(
                    expandedRow === category.id ? null : category.id
                  )
                }
                className="p-2"
              >
                <ChevronRight
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    expandedRow === category.id ? "rotate-90" : ""
                  }`}
                />
              </button>
            </div>

            {expandedRow === category.id && (
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <CategoryActions category={category} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
