"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useGetProductsQuery } from "@/store/api/productApi";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import {
  Grid2X2,
  List,
  Filter,
  X,
  Search,
  ChevronDown,
  SlidersHorizontal,
  ShoppingBag,
  Package,
  Truck,
  CheckCircle,
  Gem,
  Hammer,
  Sparkles,
  Award,
} from "lucide-react";
import ProductDisplay from "@/components/products/ProductDisplay";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setProductFilters } from "@/store/slices/productSlice";

const ShopPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get initial values from URL or Redux
  const dispatch = useAppDispatch();
  const productState = useAppSelector((state) => state.product);

  // State from URL params with defaults
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const areFiltersEqual = (a: any, b: any) =>
    JSON.stringify(a) === JSON.stringify(b);

  // Filter states
  const [localFilters, setLocalFilters] = useState({
    page: Number(searchParams.get("page")) || 1,
    limit: Number(searchParams.get("limit")) || 12,
    category: searchParams.get("category") || "",
    search: searchParams.get("q") || "",
    sort: searchParams.get("sort") || "newest",
    minPrice: Number(searchParams.get("minPrice")) || 0,
    maxPrice: Number(searchParams.get("maxPrice")) || 1000,
    inStock: searchParams.get("inStock") !== "false",
    excludeOutOfStock: searchParams.get("excludeOutOfStock") === "true",
    featured: searchParams.get("featured") === "true",
    metalType: searchParams.get("metalType") || "", // New filter for metal type
    finish: searchParams.get("finish") || "", // New filter for finish
  });

  // Fetch products with filters
  const {
    data: productData = {
      products: [],
      pagination: {},
      filters: {},
    },
    isLoading,
    isFetching,
  } = useGetProductsQuery(localFilters);

  const { products = [], pagination = {} } = productData as any;

  // Fetch categories for filter dropdown
  const { data: categories = [], isLoading: isLoadingCategories } =
    useGetCategoriesQuery();

  // Metal types specific to the business
  const metalTypes = [
    { value: "brass", label: "Brass", count: 42 },
    { value: "copper", label: "Copper", count: 28 },
    { value: "bronze", label: "Bronze", count: 35 },
  ];

  // Finish options
  const finishOptions = [
    { value: "polished", label: "Polished" },
    { value: "antique", label: "Antique" },
    { value: "hammered", label: "Hammered" },
    { value: "brushed", label: "Brushed" },
    { value: "patina", label: "Patina" },
  ];

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();

    if (localFilters.page > 1) params.set("page", localFilters.page.toString());
    if (localFilters.limit !== 12)
      params.set("limit", localFilters.limit.toString());
    if (localFilters.category) params.set("category", localFilters.category);
    if (localFilters.search) params.set("q", localFilters.search);
    if (localFilters.sort !== "newest") params.set("sort", localFilters.sort);
    if (localFilters.minPrice > 0)
      params.set("minPrice", localFilters.minPrice.toString());
    if (localFilters.maxPrice < 1000)
      params.set("maxPrice", localFilters.maxPrice.toString());
    if (!localFilters.inStock) params.set("inStock", "false");
    if (localFilters.excludeOutOfStock) params.set("excludeOutOfStock", "true");
    if (localFilters.featured) params.set("featured", "true");
    if (localFilters.metalType) params.set("metalType", localFilters.metalType);
    if (localFilters.finish) params.set("finish", localFilters.finish);

    const newUrl = `/shop?${params.toString()}`;

    // ✅ PREVENT LOOP
    if (newUrl !== `/shop?${searchParams.toString()}`) {
      router.push(newUrl, { scroll: false });
    }

    // Update Redux store
    dispatch(setProductFilters(localFilters));
  }, [localFilters, router, dispatch, searchParams]);

  useEffect(() => {
    const urlFilters = {
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 12,
      category: searchParams.get("category") || "",
      search: searchParams.get("q") || "",
      sort: searchParams.get("sort") || "newest",
      minPrice: Number(searchParams.get("minPrice")) || 0,
      maxPrice: Number(searchParams.get("maxPrice")) || 1000,
      inStock: searchParams.get("inStock") !== "false",
      excludeOutOfStock: searchParams.get("excludeOutOfStock") === "true",
      featured: searchParams.get("featured") === "true",
      metalType: searchParams.get("metalType") || "",
      finish: searchParams.get("finish") || "",
    };

    // ✅ Only update if different
    if (!areFiltersEqual(urlFilters, localFilters)) {
      setLocalFilters(urlFilters);
    }
  }, [localFilters, searchParams]);

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalFilters((prev) => ({ ...prev, page: 1 })); // Reset to first page on new search
  };

  // Handle filter changes
  const handleFilterChange = (key: string, value: any) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key !== "page" ? 1 : value, // Reset to page 1 on filter changes
    }));
  };

  // Clear all filters
  const clearFilters = () => {
    setLocalFilters({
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
      metalType: "",
      finish: "",
    });
  };

  // Sort options
  const sortOptions = [
    { value: "newest", label: "Newest Arrivals" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "popular", label: "Most Popular" },
    { value: "bestsellers", label: "Best Sellers" },
    { value: "discount", label: "Biggest Discount" },
  ];

  // Price range options
  const priceRanges = [
    { label: "Under $50", min: 0, max: 50 },
    { label: "$50 - $100", min: 50, max: 100 },
    { label: "$100 - $250", min: 100, max: 250 },
    { label: "$250 - $500", min: 250, max: 500 },
    { label: "Over $500", min: 500, max: 1000 },
  ];

  // Calculate product stats
  const stats = {
    inStock: products.filter((p: any) => p.stock > 0).length,
  };

  // Check if any filters are active
  const hasActiveFilters =
    localFilters.category ||
    localFilters.search ||
    localFilters.sort !== "newest" ||
    localFilters.minPrice > 0 ||
    localFilters.maxPrice < 1000 ||
    !localFilters.inStock ||
    localFilters.excludeOutOfStock ||
    localFilters.featured ||
    localFilters.metalType ||
    localFilters.finish;

  return (
    <div className="min-h-screen bg-linear-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      {/* Header with metal gradient */}
      <div className="bg-linear-to-r from-amber-600/20 via-amber-500/10 to-amber-600/20 border-b border-amber-200 dark:border-amber-900/50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-7xl py-3 mx-auto">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-amber-500/20 rounded-lg">
                <Gem className="text-amber-600 dark:text-amber-400" size={28} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-amber-900 dark:text-amber-300">
                Artisan Metal Collection
              </h1>
            </div>
            <p className="text-lg text-amber-700 dark:text-amber-400">
              Discover {pagination.total || 0} handcrafted brass, copper, and
              bronze masterpieces
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar - Search & Controls */}
          <div className="flex flex-col pt-3 lg:flex-row gap-6 mb-8">
            {/* Search Bar */}
            <div className="flex-1">
              <form onSubmit={handleSearch} className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                  <Search className="text-amber-400" size={20} />
                </div>
                <input
                  type="text"
                  value={localFilters.search}
                  onChange={(e) => handleFilterChange("search", e.target.value)}
                  placeholder="Search metal pieces..."
                  className="w-full pl-12 pr-6 py-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-800 rounded-xl text-amber-900 dark:text-amber-100 placeholder-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                {localFilters.search && (
                  <button
                    type="button"
                    onClick={() => handleFilterChange("search", "")}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    <X
                      className="text-amber-400 hover:text-amber-600"
                      size={20}
                    />
                  </button>
                )}
              </form>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={localFilters.sort}
                  onChange={(e) => handleFilterChange("sort", e.target.value)}
                  className="appearance-none pl-4 pr-10 py-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-800 rounded-xl text-amber-900 dark:text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-amber-500"
                  size={20}
                />
              </div>

              {/* View Toggle */}
              <div className="flex items-center bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-800 rounded-xl p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-amber-500 text-white"
                      : "text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                  }`}
                >
                  <Grid2X2 size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-amber-500 text-white"
                      : "text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
                  }`}
                >
                  <List size={20} />
                </button>
              </div>

              {/* Filter Toggle (Mobile) */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden p-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-800 rounded-xl text-amber-600"
              >
                <Filter size={20} />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div
              className={`lg:w-72 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}
            >
              {/* Metal Types - New Section */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                <h3 className="font-bold text-lg text-amber-800 dark:text-amber-300 mb-4 flex items-center gap-2">
                  <Hammer size={20} />
                  Metal Type
                </h3>
                <div className="space-y-2">
                  {metalTypes.map((metal) => (
                    <button
                      key={metal.value}
                      onClick={() =>
                        handleFilterChange(
                          "metalType",
                          metal.value === localFilters.metalType
                            ? ""
                            : metal.value,
                        )
                      }
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                        localFilters.metalType === metal.value
                          ? "bg-amber-100 dark:bg-amber-900/50 border border-amber-300 dark:border-amber-700"
                          : "hover:bg-amber-50 dark:hover:bg-amber-950/50"
                      }`}
                    >
                      <span className="font-medium text-amber-900 dark:text-amber-300">
                        {metal.label}
                      </span>
                      <span className="text-sm text-amber-500 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/50 px-2 py-1 rounded-full">
                        {metal.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                <h3 className="font-bold text-lg text-amber-800 dark:text-amber-300 mb-4 flex items-center gap-2">
                  <SlidersHorizontal size={20} />
                  Categories
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleFilterChange("category", "")}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                      !localFilters.category
                        ? "bg-amber-100 dark:bg-amber-900/50 border border-amber-300 dark:border-amber-700"
                        : "hover:bg-amber-50 dark:hover:bg-amber-950/50"
                    }`}
                  >
                    <span className="text-amber-900 dark:text-amber-300">
                      All Categories
                    </span>
                    <span className="text-sm text-amber-500 dark:text-amber-400">
                      ({pagination.total || 0})
                    </span>
                  </button>
                  {categories.map((cat: any) => (
                    <button
                      key={cat.id}
                      onClick={() => handleFilterChange("category", cat.slug)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                        localFilters.category === cat.slug
                          ? "bg-amber-100 dark:bg-amber-900/50 border border-amber-300 dark:border-amber-700"
                          : "hover:bg-amber-50 dark:hover:bg-amber-950/50"
                      }`}
                    >
                      <span className="text-amber-900 dark:text-amber-300">
                        {cat.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Finish Options - New Section */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                <h3 className="font-bold text-lg text-amber-800 dark:text-amber-300 mb-4 flex items-center gap-2">
                  <Sparkles size={20} />
                  Finish
                </h3>
                <div className="flex flex-wrap gap-2">
                  {finishOptions.map((finish) => (
                    <button
                      key={finish.value}
                      onClick={() =>
                        handleFilterChange(
                          "finish",
                          finish.value === localFilters.finish
                            ? ""
                            : finish.value,
                        )
                      }
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        localFilters.finish === finish.value
                          ? "bg-amber-500 text-white shadow-md"
                          : "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 border border-amber-200 dark:border-amber-800"
                      }`}
                    >
                      {finish.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                <h3 className="font-bold text-lg text-amber-800 dark:text-amber-300 mb-4">
                  Price Range
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-amber-600 dark:text-amber-400">
                    <span>${localFilters.minPrice}</span>
                    <span>${localFilters.maxPrice}</span>
                  </div>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={localFilters.minPrice}
                      onChange={(e) =>
                        handleFilterChange("minPrice", parseInt(e.target.value))
                      }
                      className="w-full h-2 bg-amber-200 dark:bg-amber-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={localFilters.maxPrice}
                      onChange={(e) =>
                        handleFilterChange("maxPrice", parseInt(e.target.value))
                      }
                      className="w-full h-2 bg-amber-200 dark:bg-amber-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {priceRanges.map((range, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          handleFilterChange("minPrice", range.min);
                          handleFilterChange("maxPrice", range.max);
                        }}
                        className={`px-3 py-2 text-sm rounded-lg transition-all ${
                          localFilters.minPrice === range.min &&
                          localFilters.maxPrice === range.max
                            ? "bg-amber-500 text-white"
                            : "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900 border border-amber-200 dark:border-amber-800"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stock Status */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                <h3 className="font-bold text-lg text-amber-800 dark:text-amber-300 mb-4">
                  Availability
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localFilters.inStock}
                      onChange={(e) =>
                        handleFilterChange("inStock", e.target.checked)
                      }
                      className="w-4 h-4 text-amber-500 rounded border-amber-300 focus:ring-amber-500"
                    />
                    <span className="text-amber-700 dark:text-amber-300">
                      In Stock Only
                    </span>
                    <span className="ml-auto text-sm text-amber-500 bg-amber-100 dark:bg-amber-900/50 px-2 py-1 rounded-full">
                      ({stats.inStock})
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={localFilters.excludeOutOfStock}
                      onChange={(e) =>
                        handleFilterChange(
                          "excludeOutOfStock",
                          e.target.checked,
                        )
                      }
                      className="w-4 h-4 text-amber-500 rounded border-amber-300 focus:ring-amber-500"
                    />
                    <span className="text-amber-700 dark:text-amber-300">
                      Exclude Out of Stock
                    </span>
                  </label>
                </div>
              </div>

              {/* Featured Products */}
              <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localFilters.featured}
                    onChange={(e) =>
                      handleFilterChange("featured", e.target.checked)
                    }
                    className="w-4 h-4 text-amber-500 rounded border-amber-300 focus:ring-amber-500"
                  />
                  <div>
                    <div className="font-bold text-amber-800 dark:text-amber-300">
                      Featured Pieces
                    </div>
                    <div className="text-sm text-amber-600 dark:text-amber-400">
                      Show only featured items
                    </div>
                  </div>
                </label>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-900 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg text-amber-800 dark:text-amber-300">
                      Active Filters
                    </h3>
                    <button
                      onClick={clearFilters}
                      className="text-sm text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {localFilters.metalType && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-full text-sm border border-amber-300 dark:border-amber-700">
                        Metal: {localFilters.metalType}
                        <button
                          onClick={() => handleFilterChange("metalType", "")}
                        >
                          <X size={14} className="hover:text-amber-800" />
                        </button>
                      </span>
                    )}
                    {localFilters.finish && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-full text-sm border border-amber-300 dark:border-amber-700">
                        Finish: {localFilters.finish}
                        <button
                          onClick={() => handleFilterChange("finish", "")}
                        >
                          <X size={14} className="hover:text-amber-800" />
                        </button>
                      </span>
                    )}
                    {localFilters.category && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-full text-sm border border-amber-300 dark:border-amber-700">
                        Category:{" "}
                        {
                          categories.find(
                            (c: any) => c.slug === localFilters.category,
                          )?.name
                        }
                        <button
                          onClick={() => handleFilterChange("category", "")}
                        >
                          <X size={14} />
                        </button>
                      </span>
                    )}
                    {localFilters.search && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-full text-sm border border-amber-300 dark:border-amber-700">
                        Search: {localFilters.search}
                        <button
                          onClick={() => handleFilterChange("search", "")}
                        >
                          <X size={14} />
                        </button>
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-linear-to-r from-amber-500/10 to-amber-600/10 rounded-xl p-6 border border-amber-200 dark:border-amber-800">
                <div className="space-y-4">
                  <button className="w-full px-4 py-3 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 transition-colors flex items-center justify-center gap-2">
                    <Award size={20} />
                    Best Sellers
                  </button>
                  <button className="w-full px-4 py-3 border border-amber-500 text-amber-500 font-semibold rounded-xl hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-colors flex items-center justify-center gap-2">
                    <Truck size={20} />
                    Free Shipping
                  </button>
                </div>
              </div>
            </div>

            {/* Products & Pagination */}
            <div className="flex-1">
              {/* Products Count & Pagination Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="text-amber-700 dark:text-amber-400">
                  Showing {products.length} of {pagination.total || 0} artisan
                  pieces
                  {hasActiveFilters && " (filtered)"}
                </div>
                {pagination.totalPages > 1 && (
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-amber-600 dark:text-amber-500">
                      Page {localFilters.page} of {pagination.totalPages || 1}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          handleFilterChange("page", localFilters.page - 1)
                        }
                        disabled={localFilters.page <= 1}
                        className="p-2 rounded-lg border border-amber-300 dark:border-amber-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors text-amber-600"
                      >
                        <ChevronDown className="rotate-90" size={20} />
                      </button>
                      <button
                        onClick={() =>
                          handleFilterChange("page", localFilters.page + 1)
                        }
                        disabled={
                          localFilters.page >= (pagination.totalPages || 1)
                        }
                        className="p-2 rounded-lg border border-amber-300 dark:border-amber-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors text-amber-600"
                      >
                        <ChevronDown className="-rotate-90" size={20} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Products Display */}
              <ProductDisplay
                products={products}
                view={viewMode}
                isLoading={isLoading || isFetching}
                showCategory={true}
                showStats={true}
                showActions={true}
                className="min-h-125"
              />

              {/* Pagination */}
              {products.length > 0 && pagination.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center">
                  <nav className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        handleFilterChange("page", localFilters.page - 1)
                      }
                      disabled={localFilters.page <= 1}
                      className="p-3 rounded-xl border border-amber-300 dark:border-amber-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors text-amber-600"
                    >
                      <ChevronDown className="rotate-90" size={20} />
                    </button>

                    {[...Array(Math.min(5, pagination.totalPages || 1))].map(
                      (_, i) => {
                        let pageNum = i + 1;
                        if (
                          localFilters.page > 3 &&
                          pagination.totalPages > 5
                        ) {
                          if (localFilters.page <= pagination.totalPages - 2) {
                            pageNum = localFilters.page - 2 + i;
                          } else {
                            pageNum = pagination.totalPages - 4 + i;
                          }
                        }
                        if (pageNum > pagination.totalPages) return null;

                        return (
                          <button
                            key={pageNum}
                            onClick={() => handleFilterChange("page", pageNum)}
                            className={`w-10 h-10 rounded-xl font-semibold transition-all ${
                              localFilters.page === pageNum
                                ? "bg-amber-500 text-white shadow-md"
                                : "border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      },
                    )}

                    <button
                      onClick={() =>
                        handleFilterChange("page", localFilters.page + 1)
                      }
                      disabled={
                        localFilters.page >= (pagination.totalPages || 1)
                      }
                      className="p-3 rounded-xl border border-amber-300 dark:border-amber-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors text-amber-600"
                    >
                      <ChevronDown className="-rotate-90" size={20} />
                    </button>
                  </nav>
                </div>
              )}

              {/* No Results */}
              {products.length === 0 && !isLoading && (
                <div className="text-center py-20">
                  <div className="w-24 h-24 mx-auto mb-6 bg-amber-100 dark:bg-amber-950/50 rounded-full flex items-center justify-center border border-amber-300 dark:border-amber-800">
                    <Package className="text-amber-500" size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-300 mb-3">
                    No Pieces Found
                  </h3>
                  <p className="text-amber-600 dark:text-amber-400 mb-6 max-w-md mx-auto">
                    Try adjusting your filters or search criteria to find your
                    perfect piece.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="px-8 py-3 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 transition-colors inline-flex items-center gap-2"
                  >
                    <CheckCircle size={20} />
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={() => setShowFilters(false)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-80 bg-white dark:bg-neutral-900 p-6 overflow-y-auto border-l border-amber-200 dark:border-amber-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-amber-800 dark:text-amber-300">
                Filters
              </h2>
              <button
                onClick={() => setShowFilters(false)}
                className="text-amber-600"
              >
                <X size={24} />
              </button>
            </div>
            {/* Mobile filter content would go here - you can reuse the sidebar content */}
            <div className="space-y-6">
              {/* Add filter sections here for mobile */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopPage;
