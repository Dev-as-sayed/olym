"use client";

import { ShoppingBag, Heart, Star, Eye, Package, Check } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToCart,
  addToWishlist,
  removeFromWishlist,
  removeFromCart,
  updateCartQuantity,
  selectIsInWishlist,
  selectIsInCart,
} from "@/store/slices/cartSlice";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount: number;
  stock: number;
  images: Array<{
    id: string;
    url: string;
  }>;
  category?: {
    name: string;
    slug: string;
  };
  reviews?: Array<{
    rating: number;
  }>;
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  // Optional computed fields
  totalReviews?: number;
  averageRating?: number;
  totalSold?: number;
  isNew?: boolean;
  discountedPrice?: number;
  views?: number;
}

interface ProductDisplayProps {
  products: Product[];
  view: "grid" | "list";
  isLoading?: boolean;
  showCategory?: boolean;
  showStats?: boolean;
  showActions?: boolean;
  className?: string;
}

const ProductDisplay = ({
  products,
  view,
  isLoading = false,
  showCategory = true,
  showStats = true,
  showActions = true,
  className = "",
}: ProductDisplayProps) => {
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.cart.wishlistItems);
  const cartItems = useAppSelector((state) => state.cart.cartItems);

  const [quickView, setQuickView] = useState<string | null>(null);
  const [showCartSuccess, setShowCartSuccess] = useState<string | null>(null);

  // Calculate additional product metrics
  const getProductMetrics = (product: Product) => {
    const reviews = product.reviews || [];
    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? reviews.reduce((sum, r) => r.rating, 0) / totalReviews
        : 0;

    const discountedPrice = product.price * (1 - product.discount / 100);
    const isNew = product.isNew || false;
    const totalSold = product.totalSold || 0;
    const views = product.views || 0;

    return {
      totalReviews,
      averageRating,
      discountedPrice,
      isNew,
      totalSold,
      views,
    };
  };

  // Check if product is in wishlist
  const isInWishlist = (productId: string) => {
    return wishlistItems.some((item) => item.productId === productId);
  };

  // Check if product is in cart
  const isInCart = (productId: string) => {
    return cartItems.some((item) => item.productId === productId);
  };

  // Get cart quantity for product
  const getCartQuantity = (productId: string) => {
    const item = cartItems.find((item) => item.productId === productId);
    return item ? item.quantity : 0;
  };

  // Handle add to cart
  const handleAddToCart = (product: Product) => {
    const metrics = getProductMetrics(product);

    dispatch(
      addToCart({
        id: `${product.id}-${Date.now()}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        discountedPrice: metrics.discountedPrice,
        image: product.images?.[0]?.url || "/placeholder-product.jpg",
        quantity: 1,
        maxStock: product.stock,
        category: product.category?.name,
        brand: product.brand,
        sku: product.sku,
      }),
    );

    // Show success feedback
    setShowCartSuccess(product.id);
    setTimeout(() => setShowCartSuccess(null), 2000);
  };

  // Handle toggle wishlist
  const handleToggleWishlist = (product: Product) => {
    const metrics = getProductMetrics(product);

    if (isInWishlist(product.id)) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(
        addToWishlist({
          id: `${product.id}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          discountedPrice: metrics.discountedPrice,
          image: product.images?.[0]?.url || "/placeholder-product.jpg",
          inStock: product.stock > 0,
          stockCount: product.stock,
          category: product.category?.name,
          brand: product.brand,
          addedAt: new Date().toISOString(),
        }),
      );
    }
  };

  // Handle quantity update
  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    dispatch(
      updateCartQuantity({
        productId,
        quantity: newQuantity,
      }),
    );
  };

  // Loading skeleton for grid view
  const GridSkeleton = () => (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 animate-pulse">
      <div className="aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-t-xl"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
        <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-2/3"></div>
        <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-1/2"></div>
      </div>
    </div>
  );

  // Loading skeleton for list view
  const ListSkeleton = () => (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl animate-pulse">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-64 lg:w-80 aspect-square md:aspect-auto bg-neutral-200 dark:bg-neutral-800"></div>
        <div className="flex-1 p-6">
          <div className="space-y-4">
            <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-1/4"></div>
            <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4"></div>
            <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full"></div>
            <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-2/3"></div>
            <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded w-1/3"></div>
          </div>
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className={className}>
        {view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <GridSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {[...Array(4)].map((_, i) => (
              <ListSkeleton key={i} />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
        <div className="w-20 h-20 mx-auto mb-6 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center">
          <Package className="text-neutral-400" size={40} />
        </div>
        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
          No Products Found
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400">
          Try adjusting your search criteria
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      {view === "grid" ? (
        // Grid View
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => {
            const metrics = getProductMetrics(product);
            const inWishlist = isInWishlist(product.id);
            const inCart = isInCart(product.id);
            const cartQuantity = getCartQuantity(product.id);

            return (
              <div
                key={product.id}
                className="group relative bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 overflow-hidden hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300"
              >
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  {product.images?.[0]?.url ? (
                    <Image
                      src={product.images[0].url}
                      alt={product.name}
                      fill
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag className="w-12 h-12 text-neutral-400" />
                    </div>
                  )}

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.discount > 0 && (
                      <Badge variant="outline" size="sm">
                        -{product.discount}%
                      </Badge>
                    )}
                    {metrics.isNew && (
                      <Badge variant="default" size="sm">
                        NEW
                      </Badge>
                    )}
                    {product.stock <= 10 && product.stock > 0 && (
                      <Badge variant="secondary" size="sm">
                        Only {product.stock} left
                      </Badge>
                    )}
                    {product.stock === 0 && (
                      <Badge variant="secondary" size="sm">
                        Out of Stock
                      </Badge>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleToggleWishlist(product)}
                        className="p-2 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform"
                        title={
                          inWishlist
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        <Heart
                          size={18}
                          className={
                            inWishlist
                              ? "fill-red-500 text-red-500"
                              : "text-neutral-600"
                          }
                        />
                      </button>
                      <button
                        onClick={() => setQuickView(product.id)}
                        className="p-2 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform"
                        title="Quick view"
                      >
                        <Eye size={18} className="text-neutral-600" />
                      </button>
                    </div>
                  </div>

                  {/* Quick View Overlay */}
                  {quickView === product.id && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                      <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl max-w-md w-full mx-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-lg">Quick View</h3>
                          <button
                            onClick={() => setQuickView(null)}
                            className="text-neutral-500 hover:text-neutral-700"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="space-y-4">
                          <div className="aspect-square relative">
                            <Image
                              src={
                                product.images?.[0]?.url ||
                                "/placeholder-product.jpg"
                              }
                              alt={product.name}
                              fill
                              className="object-cover rounded-lg"
                            />
                          </div>
                          <h4 className="font-semibold">{product.name}</h4>
                          <p className="text-sm text-neutral-600 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-xl font-bold">
                              ${metrics.discountedPrice.toFixed(2)}
                            </span>
                            <Button
                              onClick={() => handleAddToCart(product)}
                              disabled={product.stock === 0}
                              variant="secondary"
                              size="sm"
                            >
                              {inCart ? "Add More" : "Add to Cart"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  {/* Category */}
                  {showCategory && product.category && (
                    <span className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-2 block">
                      {product.category.name}
                    </span>
                  )}

                  {/* Product Name */}
                  <h3 className="font-semibold text-neutral-900 dark:text-white mb-2 line-clamp-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-primary-600 transition-colors"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  {/* Rating */}
                  {showStats && (
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={12}
                            className={`${
                              star <= metrics.averageRating
                                ? "text-yellow-400 fill-current"
                                : "text-neutral-300 dark:text-neutral-700"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-neutral-500">
                        ({metrics.totalReviews})
                      </span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-neutral-900 dark:text-white">
                        ${metrics.discountedPrice.toFixed(2)}
                      </span>
                      {product.discount > 0 && (
                        <span className="text-sm text-neutral-500 line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Stock Status */}
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        product.stock === 0
                          ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                          : product.stock <= 10
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {product.stock === 0 ? "Out of stock" : "In stock"}
                    </span>
                  </div>

                  {/* Cart Actions */}
                  {showActions && (
                    <div className="mt-4">
                      {inCart ? (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleUpdateQuantity(
                                  product.id,
                                  cartQuantity - 1,
                                )
                              }
                              disabled={cartQuantity <= 1}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-medium">
                              {cartQuantity}
                            </span>
                            <button
                              onClick={() =>
                                handleUpdateQuantity(
                                  product.id,
                                  cartQuantity + 1,
                                )
                              }
                              disabled={cartQuantity >= product.stock}
                              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50"
                            >
                              +
                            </button>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const cartItem = cartItems.find(
                                (item) => item.productId === product.id,
                              );
                              if (cartItem) {
                                dispatch(removeFromCart(cartItem.id));
                              }
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      ) : (
                        <Button
                          onClick={() => handleAddToCart(product)}
                          variant="default"
                          disabled={product.stock === 0}
                          className="relative"
                        >
                          {showCartSuccess === product.id ? (
                            <>
                              <Check className="w-4 h-4 mr-2" />
                              Added!
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4 mr-2" />
                              Add to Cart
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // List View
        <div className="space-y-6">
          {products.map((product) => {
            const metrics = getProductMetrics(product);
            const inWishlist = isInWishlist(product.id);
            const inCart = isInCart(product.id);
            const cartQuantity = getCartQuantity(product.id);

            return (
              <div
                key={product.id}
                className="group bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  <div className="md:w-64 lg:w-80 relative aspect-square md:aspect-auto">
                    <Link href={`/products/${product.slug}`}>
                      {product.images?.[0]?.url ? (
                        <Image
                          fill
                          src={product.images[0].url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                          <ShoppingBag className="w-16 h-16 text-neutral-400" />
                        </div>
                      )}
                    </Link>

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.discount > 0 && (
                        <Badge variant="secondary" size="sm">
                          -{product.discount}%
                        </Badge>
                      )}
                      {metrics.isNew && (
                        <Badge variant="default" size="sm">
                          NEW
                        </Badge>
                      )}
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => handleToggleWishlist(product)}
                          className="p-2 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-full shadow-lg"
                          title={
                            inWishlist
                              ? "Remove from wishlist"
                              : "Add to wishlist"
                          }
                        >
                          <Heart
                            size={18}
                            className={
                              inWishlist
                                ? "fill-red-500 text-red-500"
                                : "text-neutral-600"
                            }
                          />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between h-full">
                      <div className="flex-1">
                        {/* Category & Rating */}
                        <div className="flex items-center gap-4 mb-3">
                          {showCategory && product.category && (
                            <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                              {product.category.name}
                            </span>
                          )}
                          {showStats && (
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={14}
                                  className={`${
                                    star <= metrics.averageRating
                                      ? "text-yellow-400 fill-current"
                                      : "text-neutral-300 dark:text-neutral-700"
                                  }`}
                                />
                              ))}
                              <span className="text-sm text-neutral-500 ml-1">
                                ({metrics.totalReviews})
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Product Name */}
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                          <Link
                            href={`/products/${product.slug}`}
                            className="hover:text-primary-600 transition-colors"
                          >
                            {product.name}
                          </Link>
                        </h3>

                        {/* Description */}
                        <p className="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        {/* Stats */}
                        {showStats && (
                          <div className="flex items-center gap-6 mb-4">
                            <div className="flex items-center gap-2">
                              <ShoppingBag
                                size={16}
                                className="text-neutral-400"
                              />
                              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                                {metrics.totalSold} sold
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Eye size={16} className="text-neutral-400" />
                              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                                {metrics.views} views
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Package size={16} className="text-neutral-400" />
                              <span
                                className={`text-sm ${
                                  product.stock === 0
                                    ? "text-red-600"
                                    : product.stock <= 10
                                      ? "text-amber-600"
                                      : "text-emerald-600"
                                }`}
                              >
                                {product.stock === 0
                                  ? "Out of stock"
                                  : `${product.stock} in stock`}
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Price */}
                        <div className="flex items-baseline gap-3 mb-6">
                          <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                            ${metrics.discountedPrice.toFixed(2)}
                          </span>
                          {product.discount > 0 && (
                            <>
                              <span className="text-lg text-neutral-500 line-through">
                                ${product.price.toFixed(2)}
                              </span>
                              <Badge variant="secondary" size="sm">
                                Save {product.discount}%
                              </Badge>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      {showActions && (
                        <div className="flex flex-col gap-3 mt-4 lg:mt-0 lg:ml-6 min-w-50">
                          {inCart ? (
                            <>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">
                                  In cart:
                                </span>
                                <span className="font-bold">
                                  {cartQuantity} item
                                  {cartQuantity !== 1 ? "s" : ""}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 mb-3">
                                <button
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      product.id,
                                      cartQuantity - 1,
                                    )
                                  }
                                  disabled={cartQuantity <= 1}
                                  className="flex-1 py-2 border border-gray-300 rounded-lg disabled:opacity-50"
                                >
                                  -
                                </button>
                                <span className="w-12 text-center font-medium">
                                  {cartQuantity}
                                </span>
                                <button
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      product.id,
                                      cartQuantity + 1,
                                    )
                                  }
                                  disabled={cartQuantity >= product.stock}
                                  className="flex-1 py-2 border border-gray-300 rounded-lg disabled:opacity-50"
                                >
                                  +
                                </button>
                              </div>
                              <Button
                                variant="outline"
                                onClick={() => {
                                  const cartItem = cartItems.find(
                                    (item) => item.productId === product.id,
                                  );
                                  if (cartItem) {
                                    dispatch(removeFromCart(cartItem.id));
                                  }
                                }}
                                className="text-red-600 border-red-200 hover:bg-red-50"
                              >
                                Remove from Cart
                              </Button>
                            </>
                          ) : (
                            <Button
                              onClick={() => handleAddToCart(product)}
                              variant="secondary"
                              size="lg"
                              disabled={product.stock === 0}
                              className="relative"
                            >
                              {showCartSuccess === product.id ? (
                                <>
                                  <Check className="w-5 h-5 mr-2" />
                                  Added to Cart!
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-5 h-5 mr-2" />
                                  Add to Cart
                                </>
                              )}
                            </Button>
                          )}

                          <div className="flex gap-2">
                            <Button
                              onClick={() => handleToggleWishlist(product)}
                              variant="outline"
                              className="flex-1"
                            >
                              {inWishlist ? (
                                <>
                                  <Heart className="w-4 h-4 mr-2 fill-red-500 text-red-500" />
                                  Remove
                                </>
                              ) : (
                                <>
                                  <Heart className="w-4 h-4 mr-2" />
                                  Wishlist
                                </>
                              )}
                            </Button>
                            <Link
                              href={`/products/${product.slug}`}
                              className="flex-1"
                            >
                              <Button variant="outline" className="w-full">
                                <Eye className="w-4 h-4 mr-2" />
                                View
                              </Button>
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductDisplay;
