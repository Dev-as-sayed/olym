"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Trash2,
  Eye,
  Share2,
  Filter,
  SortAsc,
  Grid2x2,
  List,
  X,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  removeFromWishlist,
  moveToCartFromWishlist,
  selectWishlistItemsCount,
  clearWishlist,
} from "@/store/slices/cartSlice";
import EmptyState from "@/components/ui/EmptyState";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const WishlistPage = () => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.cart.wishlistItems);
  const wishlistCount = useAppSelector(selectWishlistItemsCount);

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"date" | "price" | "name">("date");
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);

  // Sort wishlist items
  const sortedItems = [...wishlistItems].sort((a, b) => {
    switch (sortBy) {
      case "date":
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      case "price":
        return (a.discountedPrice || a.price) - (b.discountedPrice || b.price);
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Handle item selection
  const toggleItemSelection = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  // Handle moving selected items to cart
  const handleMoveSelectedToCart = () => {
    selectedItems.forEach((itemId) => {
      dispatch(moveToCartFromWishlist({ wishlistItemId: itemId }));
    });
    setSelectedItems(new Set());
  };

  // Handle removing selected items
  const handleRemoveSelected = () => {
    selectedItems.forEach((itemId) => {
      dispatch(removeFromWishlist(itemId));
    });
    setSelectedItems(new Set());
  };

  // Handle share wishlist
  const handleShareWishlist = () => {
    const itemsText = wishlistItems.map((item) => item.name).join("\n");
    const shareText = `Check out my wishlist:\n${itemsText}`;

    if (navigator.share) {
      navigator.share({
        title: "My Wishlist",
        text: shareText,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Wishlist copied to clipboard!");
    }
  };

  if (wishlistCount === 0) {
    return (
      <EmptyState
        icon={<Heart className="w-12 h-12 text-gray-400" />}
        title="Your wishlist is empty"
        description="Save items you love here for later. Start exploring our collection!"
        action={
          <Link href="/products">
            <Button variant="secondary" size="lg">
              Start Shopping
            </Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-600 mt-2">
                {wishlistCount} item{wishlistCount !== 1 ? "s" : ""} saved for
                later
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                // icon={showFilters ? <X size={18} /> : <Filter size={18} />}
              >
                <div className="flex ">
                  {showFilters ? <X size={18} /> : <Filter size={18} />}
                  {showFilters ? "Hide Filters" : "Filters"}
                </div>
              </Button>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                >
                  <option value="date">Recently Added</option>
                  <option value="price">Price: Low to High</option>
                  <option value="name">Name: A to Z</option>
                </select>
                <SortAsc
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={16}
                />
              </div>

              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-gray-900 text-white" : "bg-white text-gray-700"}`}
                >
                  <Grid2x2 size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-gray-900 text-white" : "bg-white text-gray-700"}`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Selection Actions */}
          {selectedItems.size > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={true}
                      onChange={() => setSelectedItems(new Set())}
                      className="rounded text-black focus:ring-black"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      {selectedItems.size} item
                      {selectedItems.size !== 1 ? "s" : ""} selected
                    </span>
                  </div>

                  <button
                    onClick={handleRemoveSelected}
                    className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
                  >
                    <Trash2 size={16} />
                    Remove Selected
                  </button>
                </div>

                <Button
                  onClick={handleMoveSelectedToCart}
                  variant="secondary"
                  size="sm"
                >
                  <div className="flex gap-2">
                    <ShoppingBag size={16} />
                    Move to Cart
                  </div>
                </Button>
              </div>
            </div>
          )}

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Availability
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-black mr-2"
                      />
                      <span className="text-sm">In Stock</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-black mr-2"
                      />
                      <span className="text-sm">Out of Stock</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <span className="text-gray-400">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                    <option value="">All Categories</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="home">Home & Garden</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Wishlist Items */}
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
          }
        >
          {sortedItems.map((item) => {
            const isSelected = selectedItems.has(item.id);

            return (
              <div
                key={item.id}
                className={`bg-white rounded-xl border-2 ${
                  isSelected ? "border-black" : "border-gray-200"
                } overflow-hidden hover:shadow-lg transition-all duration-300 group`}
              >
                {/* Selection Checkbox */}
                <div className="absolute top-4 left-4 z-10">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleItemSelection(item.id)}
                    className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black"
                  />
                </div>

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => dispatch(removeFromWishlist(item.id))}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
                      title="Remove"
                    >
                      <Trash2 size={18} className="text-gray-600" />
                    </button>
                    <Link
                      href={`/products/${item.productId}`}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
                      title="View Details"
                    >
                      <Eye size={18} className="text-gray-600" />
                    </Link>
                  </div>
                </div>

                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Stock Badge */}
                  {!item.inStock && (
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                      <Badge
                        variant="outline"
                        className="bg-white/95 backdrop-blur-sm"
                      >
                        Out of Stock
                      </Badge>
                    </div>
                  )}

                  {/* Discount Badge */}
                  {item.discountedPrice && (
                    <div className="absolute bottom-4 left-4">
                      <Badge variant="outline">
                        Save{" "}
                        {Math.round(
                          (1 - item.discountedPrice / item.price) * 100,
                        )}
                        %
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  {/* Category & Brand */}
                  <div className="flex items-center justify-between mb-2">
                    {item.category && (
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                        {item.category}
                      </span>
                    )}
                    {item.brand && (
                      <span className="text-xs text-gray-400">
                        {item.brand}
                      </span>
                    )}
                  </div>

                  {/* Product Name */}
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                    <Link
                      href={`/products/${item.productId}`}
                      className="hover:text-black transition-colors"
                    >
                      {item.name}
                    </Link>
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-xl font-bold text-gray-900">
                      ${(item.discountedPrice || item.price).toFixed(2)}
                    </span>
                    {item.discountedPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${item.price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button
                      onClick={() =>
                        dispatch(
                          moveToCartFromWishlist({
                            wishlistItemId: item.id,
                          }),
                        )
                      }
                      variant="secondary"
                      disabled={!item.inStock}
                    >
                      <div className="flex gap-2 my-auto">
                        <ShoppingBag size={16} />
                        {item.inStock ? "Add to Cart" : "Out of Stock"}
                      </div>
                    </Button>

                    <Button
                      onClick={() => dispatch(removeFromWishlist(item.id))}
                      variant="ghost"
                    >
                      <div className="flex gap-2">
                        <Trash2 size={16} />
                        Remove
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Wishlist Actions Footer */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Last updated:{" "}
              {new Date(
                wishlistItems[0]?.addedAt || Date.now(),
              ).toLocaleDateString()}
            </div>

            <div className="flex items-center gap-3">
              <Button onClick={handleShareWishlist} variant="outline">
                <div className="flex gap-2 my-auto">
                  <Share2 size={16} />
                  Share Wishlist
                </div>
              </Button>

              <Button
                onClick={() => {
                  if (
                    confirm(
                      "Are you sure you want to clear your entire wishlist?",
                    )
                  ) {
                    dispatch(clearWishlist());
                  }
                }}
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                <div className="flex gap-2 my-auto">
                  <Trash2 size={16} />
                  Clear All
                </div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
