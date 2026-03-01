"use client";

import { useState } from "react";
import { useGetProductsQuery } from "@/store/api/productApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCategory,
  setSearch,
  setPage,
  resetProductFilters,
} from "@/store/slices/productSlice";

import { Plus, Filter, RefreshCw, Download, Upload } from "lucide-react";
import Link from "next/link";
import ProductFilters from "@/components/products/ProductFilters";
import ProductTable from "@/components/products/ProductTable";

export default function ProductsPage() {
  const dispatch = useAppDispatch();
  // Access the nested filters object
  const { filters } = useAppSelector((state) => state.product);
  const { page, limit, category, search } = filters;

  const { data: response, isLoading, isFetching } = useGetProductsQuery({});

  const [showFilters, setShowFilters] = useState(false);

  // Extract products array from response
  const products = response?.products || [];
  const pagination = response?.pagination;

  console.log("API Response:", response);

  // Filter products (client-side filtering - consider moving this to API)
  const filteredProducts = products.filter((product: any) => {
    if (category && product.categoryId !== category) return false;
    if (search && !product.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  // Use either API pagination or client-side pagination
  const totalPages =
    pagination?.totalPages || Math.ceil(filteredProducts.length / limit);
  const startIndex = (page - 1) * limit;
  const paginatedProducts = pagination
    ? products // If API handles pagination, use products directly
    : filteredProducts.slice(startIndex, startIndex + limit); // Otherwise do client-side pagination

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Products
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your product catalog and inventory
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
            <Upload size={18} />
            Import
          </button>
          <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
            <Download size={18} />
            Export
          </button>
          <Link
            href="/admin/products/create"
            className="px-5 py-2.5 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            New Product
          </Link>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products by name, SKU, or description..."
                value={search || ""}
                onChange={(e) => dispatch(setSearch(e.target.value))}
                className="w-full pl-12 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-colors ${
                showFilters || category
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                  : "border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              <Filter size={18} />
              Filters
              {category && (
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              )}
            </button>

            <button
              onClick={() => dispatch(resetProductFilters())}
              className="p-2.5 rounded-xl border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              title="Reset filters"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <ProductFilters
              currentCategory={category}
              // Fix: Convert undefined to empty string for the dispatch
              onCategoryChange={(cat) => dispatch(setCategory(cat || ""))}
            />
          </div>
        )}
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <ProductTable
          products={paginatedProducts}
          loading={isLoading || isFetching}
        />
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {startIndex + 1}-
            {Math.min(
              startIndex + limit,
              pagination?.total || filteredProducts.length,
            )}{" "}
            of {pagination?.total || filteredProducts.length} products
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => dispatch(setPage(Math.max(1, page - 1)))}
              disabled={page === 1}
              className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => dispatch(setPage(pageNum))}
                    className={`w-10 h-10 rounded-lg ${
                      page === pageNum
                        ? "bg-blue-600 text-white"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => dispatch(setPage(Math.min(totalPages, page + 1)))}
              disabled={page === totalPages}
              className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
