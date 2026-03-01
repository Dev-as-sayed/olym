// components/NewArrivals.tsx
"use client";
import { useState } from "react";
import {
  useGetNewArrivalsQuery,
  useGetProductsQuery,
} from "@/store/api/productApi";
import { Filter, Grid2X2, List, RefreshCw, Sparkles } from "lucide-react";
import Image from "next/image";
import ProductCard from "../ui/ProductCard";

// Helper function to check if product is new (within last 30 days)
const isNewProduct = (createdAt: string | Date) => {
  const productDate = new Date(createdAt);
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  return productDate > thirtyDaysAgo;
};

const NewArrivals = () => {
  const { data: products = [], isLoading } = useGetNewArrivalsQuery({});

  // State for view mode
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  // State for sorting
  const [sortBy, setSortBy] = useState<
    "newest" | "price-low" | "price-high" | "popular"
  >("newest");
  // State for filter options
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  // State for price range
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter((product) => {
      // Filter by new arrivals (last 30 days)
      const isNew = isNewProduct(product.createdAt);
      if (!isNew) return false;

      // Filter by category
      if (
        selectedCategory !== "all" &&
        product.category?.slug !== selectedCategory
      ) {
        return false;
      }

      // Filter by price range
      const price = product.price * (1 - (product.discount || 0) / 100);
      if (price < priceRange[0] || price > priceRange[1]) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "price-low":
          return (
            a.price * (1 - (a.discount || 0) / 100) -
            b.price * (1 - (b.discount || 0) / 100)
          );
        case "price-high":
          return (
            b.price * (1 - (b.discount || 0) / 100) -
            a.price * (1 - (a.discount || 0) / 100)
          );
        case "popular":
          const aRating = a.reviews?.length || 0;
          const bRating = b.reviews?.length || 0;
          return bRating - aRating;
        default:
          return 0;
      }
    });

  // Get unique categories from products
  const categories = Array.from(
    new Set(
      products
        .filter((product) => isNewProduct(product.createdAt))
        .map((product) => product.category?.slug)
        .filter(Boolean),
    ),
  );

  // Get price extremes for range slider
  const allPrices = products
    .filter((product) => isNewProduct(product.createdAt))
    .map((product) => product.price * (1 - (product.discount || 0) / 100));

  const minPrice = Math.min(...allPrices, 0);
  const maxPrice = Math.max(...allPrices, 1000);

  // Loading state
  if (isLoading) {
    return (
      <section className="py-12 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-neutral-200 dark:bg-neutral-800 rounded-full animate-pulse"></div>
              <div className="w-48 h-8 bg-neutral-200 dark:bg-neutral-800 rounded-lg animate-pulse"></div>
            </div>
            <div className="w-32 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-lg animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 animate-pulse"
              >
                <div className="aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-t-xl"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
                  <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-2/3"></div>
                  <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-500/10 rounded-xl">
              <Sparkles className="text-primary-500" size={24} />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                New Arrivals
              </h2>
              <p className="text-neutral-500 dark:text-neutral-400">
                Discover our latest products just for you
              </p>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "grid"
                    ? "bg-primary-500 text-white"
                    : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                }`}
              >
                <Grid2X2 size={20} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list"
                    ? "bg-primary-500 text-white"
                    : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                }`}
              >
                <List size={20} />
              </button>
            </div>

            {/* Refresh button */}
            <button
              onClick={() => window.location.reload()}
              className="p-2 border border-neutral-200 dark:border-neutral-800 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors text-neutral-600 dark:text-neutral-400"
              title="Refresh"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-neutral-500" />
              <span className="font-medium text-neutral-700 dark:text-neutral-300">
                Filters:
              </span>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === "all"
                    ? "bg-primary-500 text-white"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                }`}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-primary-500 text-white"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                  }`}
                >
                  {category?.charAt(0).toUpperCase() + category?.slice(1)}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="lg:ml-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full lg:w-auto px-4 py-2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl text-neutral-700 dark:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </span>
              <div className="flex-1">
                <input
                  type="range"
                  min={minPrice}
                  max={maxPrice}
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([parseInt(e.target.value), priceRange[1]])
                  }
                  className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500"
                />
              </div>
              <div className="flex-1">
                <input
                  type="range"
                  min={minPrice}
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], parseInt(e.target.value)])
                  }
                  className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        {filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="text-neutral-400" size={48} />
            </div>
            <h3 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
              No New Arrivals Found
            </h3>
            <p className="text-neutral-500 dark:text-neutral-400 mb-6">
              Check back soon for new products!
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setPriceRange([0, 1000]);
                setSortBy("newest");
              }}
              className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Results Count */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-neutral-600 dark:text-neutral-400">
                Showing{" "}
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {filteredAndSortedProducts.length}
                </span>{" "}
                new products
              </p>
              <div className="text-sm text-neutral-500">
                Sorted by:{" "}
                <span className="font-medium text-primary-500">
                  {sortBy === "newest" && "Newest First"}
                  {sortBy === "price-low" && "Price: Low to High"}
                  {sortBy === "price-high" && "Price: High to Low"}
                  {sortBy === "popular" && "Most Popular"}
                </span>
              </div>
            </div>

            {/* Products Display */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAndSortedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Image */}
                      <div className="md:w-48 lg:w-56 relative aspect-square md:aspect-auto">
                        {product.images?.[0]?.url ? (
                          <Image
                            src={product.images[0].url}
                            alt={product.name}
                            fill
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                            <div className="text-neutral-400">No Image</div>
                          </div>
                        )}
                        {/* New Badge */}
                        {isNewProduct(product.createdAt) && (
                          <span className="absolute top-3 left-3 badge-new text-xs font-semibold px-3 py-1 rounded-full">
                            NEW
                          </span>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 p-6">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-xs text-neutral-500 dark:text-neutral-400 px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full">
                                {product.category?.name || "Uncategorized"}
                              </span>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <span
                                    key={star}
                                    className={`text-sm ${
                                      star <=
                                      (product.reviews?.reduce(
                                        (acc: any, r: { rating: any }) =>
                                          acc + r.rating,
                                        0,
                                      ) / product.reviews?.length || 0)
                                        ? "rating-star"
                                        : "text-neutral-300 dark:text-neutral-700"
                                    }`}
                                  >
                                    ★
                                  </span>
                                ))}
                                <span className="text-xs text-neutral-500 ml-1">
                                  ({product.reviews?.length || 0})
                                </span>
                              </div>
                            </div>

                            <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                              {product.name}
                            </h3>

                            <p className="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
                              {product.description}
                            </p>

                            <div className="flex items-center gap-4">
                              <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                                  $
                                  {(
                                    product.price *
                                    (1 - (product.discount || 0) / 100)
                                  ).toFixed(2)}
                                </span>
                                {product.discount > 0 && (
                                  <>
                                    <span className="price-original text-lg">
                                      ${product.price.toFixed(2)}
                                    </span>
                                    <span className="price-sale text-sm font-semibold px-2 py-1 bg-sale-accent/10 rounded">
                                      Save {product.discount}%
                                    </span>
                                  </>
                                )}
                              </div>

                              <span
                                className={`text-sm font-medium px-3 py-1 rounded-full ${
                                  product.stock === 0
                                    ? "bg-warning-500/10 text-warning-500"
                                    : product.stock <= 10
                                      ? "bg-warning-500/10 text-warning-500"
                                      : "bg-success-500/10 text-success-500"
                                }`}
                              >
                                {product.stock === 0
                                  ? "Out of Stock"
                                  : product.stock <= 10
                                    ? "Low Stock"
                                    : "In Stock"}
                              </span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col gap-2">
                            <button className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors flex items-center justify-center gap-2">
                              <span>Add to Cart</span>
                            </button>
                            <button className="px-6 py-3 border border-primary-500 text-primary-500 rounded-xl font-medium hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-colors">
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination/Load More */}
            {filteredAndSortedProducts.length > 8 && (
              <div className="mt-12 text-center">
                <button className="px-8 py-3 bg-white dark:bg-neutral-900 border-2 border-primary-500 text-primary-500 rounded-xl font-semibold hover:bg-primary-500 hover:text-white transition-all duration-300">
                  Load More Products
                </button>
              </div>
            )}
          </>
        )}

        {/* Stats Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">
                {products.filter((p) => isNewProduct(p.createdAt)).length}
              </div>
              <div className="text-primary-100">New Products</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">
                {Math.round(
                  products.reduce(
                    (acc, p) => acc + (p.reviews?.length || 0),
                    0,
                  ) / Math.max(products.length, 1),
                )}
              </div>
              <div className="text-primary-100">Avg. Reviews per Product</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">
                {Math.round(
                  products.reduce((acc, p) => acc + (p.discount || 0), 0) /
                    Math.max(products.length, 1),
                )}
                %
              </div>
              <div className="text-primary-100">Average Discount</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
