"use client";

import { useState } from "react";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  openCategoryModal,
  setCategorySearch,
} from "@/store/slices/categorySlice";
import CategoryForm from "@/components/category/CategoryForm";
import {
  Plus,
  Search,
  Filter,
  Download,
  Grid,
  List,
  ChevronDown,
  BarChart3,
  TrendingUp,
  Package,
} from "lucide-react";
import CategoryTable from "@/components/category/CategoryTable";
import CategoryGrid from "@/components/category/CategoryGrid";
import MobileCategoryToolbar from "@/components/category/MobileCategoryToolbar";

export default function CategoriesPage() {
  const dispatch = useAppDispatch();
  const { search } = useAppSelector((s) => s.category);
  const { data = [], isLoading, isFetching } = useGetCategoriesQuery();
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [sortBy, setSortBy] = useState<"name" | "created">("name");

  const filtered = data
    .filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.slug.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return (
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
      );
    });

  const stats = {
    total: data.length,
    active: data.length,
    products: data.reduce(
      (acc, cat) => acc + (cat as any)?.products?.length || 0,
      0,
    ),
  };

  return (
    <div className="space-y-6">
      <CategoryForm />

      {/* Header Section */}
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Title and Button - Stack on mobile, side by side on md+ */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Categories
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Manage product categories and organization
            </p>
          </div>

          <button
            onClick={() => dispatch(openCategoryModal())}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-5 sm:py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl w-full md:w-auto"
          >
            <Plus className="w-5 h-5" />
            <span className="whitespace-nowrap">New Category</span>
          </button>
        </div>

        {/* Stats Cards - 1 column on mobile, 3 columns on md+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 dark:from-blue-500/5 dark:to-blue-600/5 p-4 sm:p-5 rounded-2xl border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Categories
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1 sm:mt-2">
                  {stats.total}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500/10 to-green-600/10 dark:from-green-500/5 dark:to-green-600/5 p-4 sm:p-5 rounded-2xl border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                  Active Categories
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1 sm:mt-2">
                  {stats.active}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 dark:from-purple-500/5 dark:to-purple-600/5 p-4 sm:p-5 rounded-2xl border border-purple-200 dark:border-purple-800 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
                  Total Products
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1 sm:mt-2">
                  {stats.products}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center">
                <Package className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Toolbar - Hidden on mobile */}
        <div className="hidden md:flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                placeholder="Search categories by name or slug..."
                className="w-full pl-12 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-0 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-500 dark:placeholder:text-gray-400"
                value={search}
                onChange={(e) => dispatch(setCategorySearch(e.target.value))}
              />
            </div>

            <button className="p-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Filter size={20} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "grid"
                    ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
                title="Grid View"
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list"
                    ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
                title="List View"
              >
                <List size={20} />
              </button>
            </div>

            <div className="relative hidden lg:block">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none pl-4 pr-10 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="name">Sort by Name</option>
                <option value="created">Sort by Date</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            <button className="p-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors hidden lg:block">
              <Download size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Toolbar Component */}
        <MobileCategoryToolbar
          search={search}
          onSearchChange={(value) => dispatch(setCategorySearch(value))}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      </div>

      {/* Content Section */}
      <div className="min-h-[400px]">
        {viewMode === "list" ? (
          <CategoryTable categories={filtered} loading={isLoading} />
        ) : (
          <CategoryGrid categories={filtered} loading={isLoading} />
        )}
      </div>

      {/* Loading State for Mobile */}
      {isLoading && (
        <div className="md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-center text-gray-600 dark:text-gray-400">
              Loading categories...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
