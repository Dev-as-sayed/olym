"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Grid,
  List,
  ChevronDown,
  X,
  SlidersHorizontal,
} from "lucide-react";

interface MobileCategoryToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  sortBy: "name" | "created";
  onSortChange: (sort: "name" | "created") => void;
}

export default function MobileCategoryToolbar({
  search,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
}: MobileCategoryToolbarProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  return (
    <>
      {/* Mobile Toolbar - Hidden on md+ */}
      <div className="md:hidden flex items-center justify-between bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-3">
        {/* Left: Search toggle and View mode */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSearch(true)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Search className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            <button
              onClick={() => onViewModeChange("grid")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "grid"
                  ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "list"
                  ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Filter and Sort */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(true)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showSearch && (
        <div className="md:hidden fixed inset-0 z-50 bg-white dark:bg-gray-900">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowSearch(false)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search categories..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-0 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Search by category name or slug
            </p>
          </div>
        </div>
      )}

      {/* Mobile Filters Overlay */}
      {showFilters && (
        <div className="md:hidden fixed inset-0 z-50 bg-white dark:bg-gray-900">
          <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Filters & Sort
            </h3>
            <button
              onClick={() => setShowFilters(false)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          <div className="p-4 space-y-6">
            {/* Sort Options */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Sort By
              </h4>
              <div className="space-y-2">
                {[
                  { value: "name", label: "Name (A-Z)" },
                  { value: "created", label: "Date Created (Newest)" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onSortChange(option.value as "name" | "created");
                      setShowFilters(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-colors ${
                      sortBy === option.value
                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                View Mode
              </h4>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onViewModeChange("grid");
                    setShowFilters(false);
                  }}
                  className={`flex-1 px-4 py-3 rounded-xl border transition-colors ${
                    viewMode === "grid"
                      ? "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
                      : "border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Grid className="w-5 h-5" />
                    <span className="text-sm">Grid</span>
                  </div>
                </button>
                <button
                  onClick={() => {
                    onViewModeChange("list");
                    setShowFilters(false);
                  }}
                  className={`flex-1 px-4 py-3 rounded-xl border transition-colors ${
                    viewMode === "list"
                      ? "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
                      : "border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <List className="w-5 h-5" />
                    <span className="text-sm">List</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
              <button
                onClick={() => setShowFilters(false)}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
