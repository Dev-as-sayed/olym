"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ShoppingBag,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  Check,
  Minus,
  Plus,
  Zap,
} from "lucide-react";
import Link from "next/link";

// Mock data - replace with actual API call
const productData = {
  id: "7dbd6b16-d488-4014-a3f0-e2f97682d3f5",
  name: "Premium Wireless Headphones",
  slug: "premium-wireless-headphones",
  description:
    "Experience premium sound quality with our latest wireless headphones featuring noise cancellation, 30-hour battery life, and comfortable over-ear design perfect for all-day use.",
  price: 199.99,
  discount: 15,
  stock: 19,
  status: "ACTIVE",
  categoryId: "081c7239-22c6-4569-98e3-ca8f869541bf",
  createdAt: new Date("2026-01-13T05:11:37.146Z"),
  updatedAt: new Date("2026-01-13T05:11:37.146Z"),
  images: [
    { id: "1", url: "/headphones-1.jpg" },
    { id: "2", url: "/headphones-2.jpg" },
    { id: "3", url: "/headphones-3.jpg" },
    { id: "4", url: "/headphones-4.jpg" },
  ],
  category: {
    id: "081c7239-22c6-4569-98e3-ca8f869541bf",
    name: "Electronics",
    slug: "electronics",
  },
  reviews: [
    {
      id: "1",
      rating: 5,
      comment: "Excellent sound quality!",
      user: { name: "Alex Johnson" },
      createdAt: new Date(),
    },
    {
      id: "2",
      rating: 4,
      comment: "Very comfortable",
      user: { name: "Sam Wilson" },
      createdAt: new Date(),
    },
    {
      id: "3",
      rating: 5,
      comment: "Best purchase this year",
      user: { name: "Taylor Smith" },
      createdAt: new Date(),
    },
  ],
};

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const calculateDiscountedPrice = () => {
    return productData.price * (1 - productData.discount / 100);
  };

  const calculateAverageRating = () => {
    if (!productData.reviews || productData.reviews.length === 0) return 0;
    const sum = productData.reviews.reduce(
      (acc, review) => acc + review.rating,
      0,
    );
    return sum / productData.reviews.length;
  };

  const getStockStatus = () => {
    if (productData.stock === 0)
      return {
        text: "Out of Stock",
        color: "text-warning-500 bg-warning-500/10",
      };
    if (productData.stock <= 10)
      return { text: "Low Stock", color: "text-warning-500 bg-warning-500/10" };
    return { text: "In Stock", color: "text-success-500 bg-success-500/10" };
  };

  const discountedPrice = calculateDiscountedPrice();
  const averageRating = calculateAverageRating();
  const stockStatus = getStockStatus();

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <nav className="container mx-auto px-4 py-4">
        <ol className="flex items-center text-sm text-neutral-500">
          <li className="hover:text-primary-600 transition-colors">
            <Link href="/">Home</Link>
          </li>
          <ChevronRight size={16} className="mx-2" />
          <li className="hover:text-primary-600 transition-colors">
            <Link href={`/categories/${productData.category.slug}`}>
              {productData.category.name}
            </Link>
          </li>
          <ChevronRight size={16} className="mx-2" />
          <li className="text-neutral-900 dark:text-neutral-100 font-medium">
            {productData.name}
          </li>
        </ol>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 mb-4">
              {productData.images.length > 0 ? (
                <Image
                  src={productData.images[selectedImage].url}
                  alt={productData.name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="w-24 h-24 text-neutral-400" />
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {productData.discount > 0 && (
                  <span className="bg-sale-gradient text-white font-semibold px-3 py-1.5 rounded-full">
                    -{productData.discount}% OFF
                  </span>
                )}
                <span className="badge-new font-semibold px-3 py-1.5 rounded-full">
                  NEW ARRIVAL
                </span>
              </div>

              {/* Favorite Button */}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm hover:bg-white dark:hover:bg-neutral-800 transition-colors"
              >
                <Heart
                  size={24}
                  className={
                    isFavorite
                      ? "fill-warning-500 text-warning-500"
                      : "text-neutral-400"
                  }
                />
              </button>
            </div>

            {/* Thumbnails */}
            {productData.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto py-2">
                {productData.images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={`relative shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-primary-500"
                        : "border-transparent hover:border-neutral-300"
                    }`}
                  >
                    <Image
                      src={image.url}
                      alt={`${productData.name} - View ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {/* Category */}
            <span className="inline-block px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full text-sm mb-4">
              {productData.category.name}
            </span>

            {/* Product Name */}
            <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              {productData.name}
            </h1>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      className={`${
                        star <= averageRating
                          ? "rating-star fill-current"
                          : "text-neutral-300 dark:text-neutral-700"
                      }`}
                      fill="currentColor"
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">
                  {averageRating.toFixed(1)}
                </span>
              </div>
              <span className="text-neutral-500 dark:text-neutral-400">
                ({productData.reviews.length} reviews)
              </span>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                Write a review
              </button>
            </div>

            {/* Description */}
            <p className="text-neutral-600 dark:text-neutral-400 text-lg mb-8 leading-relaxed">
              {productData.description}
            </p>

            {/* Price Section */}
            <div className="mb-8">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                  ${discountedPrice.toFixed(2)}
                </span>
                {productData.discount > 0 && (
                  <>
                    <span className="price-original text-2xl">
                      ${productData.price.toFixed(2)}
                    </span>
                    <span className="price-sale text-xl font-semibold">
                      Save ${(productData.price - discountedPrice).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              <span
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${stockStatus.color}`}
              >
                <Check size={16} />
                {stockStatus.text} • {productData.stock} units available
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-neutral-300 dark:border-neutral-700 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus size={20} />
                  </button>
                  <span className="px-6 py-3 text-lg font-semibold min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(productData.stock, quantity + 1))
                    }
                    className="p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    disabled={quantity >= productData.stock}
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="text-sm text-neutral-500">
                  Only {productData.stock} items left
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="button-add-to-cart flex-1 py-4 px-8 rounded-xl font-semibold text-lg flex items-center justify-center gap-3">
                <ShoppingBag size={24} />
                Add to Cart
              </button>
              <button className="button-buy-now flex-1 py-4 px-8 rounded-xl font-semibold text-lg flex items-center justify-center gap-3">
                <Zap size={24} />
                Buy Now
              </button>
              <button className="p-4 border border-neutral-300 dark:border-neutral-700 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                <Share2
                  size={24}
                  className="text-neutral-600 dark:text-neutral-400"
                />
              </button>
            </div>

            {/* Features & Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              <div className="flex items-center gap-3 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                <div className="p-2 bg-primary-500/10 rounded-lg">
                  <Truck className="text-primary-500" size={24} />
                </div>
                <div>
                  <div className="font-semibold">Free Shipping</div>
                  <div className="text-sm text-neutral-500">
                    On orders over $50
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                <div className="p-2 bg-success-500/10 rounded-lg">
                  <RotateCcw className="text-success-500" size={24} />
                </div>
                <div>
                  <div className="font-semibold">30-Day Returns</div>
                  <div className="text-sm text-neutral-500">
                    No questions asked
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                <div className="p-2 bg-secondary-500/10 rounded-lg">
                  <Shield className="text-secondary-500" size={24} />
                </div>
                <div>
                  <div className="font-semibold">2-Year Warranty</div>
                  <div className="text-sm text-neutral-500">Full coverage</div>
                </div>
              </div>
            </div>

            {/* SKU & Categories */}
            <div className="text-sm text-neutral-500 space-y-2">
              <div>SKU: {productData.id}</div>
              <div>
                Category:{" "}
                <span className="text-neutral-900 dark:text-neutral-100">
                  {productData.category.name}
                </span>
              </div>
              <div>
                Status:{" "}
                <span className="text-success-500 font-medium">
                  {productData.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Rating Summary */}
            <div className="md:col-span-1 bg-card border border-card-border rounded-2xl p-6">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold mb-2">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex justify-center mb-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      className={`${
                        star <= averageRating
                          ? "rating-star fill-current"
                          : "text-neutral-300 dark:text-neutral-700"
                      }`}
                      fill="currentColor"
                    />
                  ))}
                </div>
                <div className="text-neutral-500">
                  Based on {productData.reviews.length} reviews
                </div>
              </div>
              <button className="w-full button-add-to-cart py-3 rounded-xl font-semibold">
                Write a Review
              </button>
            </div>

            {/* Reviews List */}
            <div className="md:col-span-2 space-y-6">
              {productData.reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-card border border-card-border rounded-2xl p-6"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-semibold mb-1">
                        {review.user.name}
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={`${
                              star <= review.rating
                                ? "rating-star fill-current"
                                : "text-neutral-300 dark:text-neutral-700"
                            }`}
                            fill="currentColor"
                          />
                        ))}
                      </div>
                    </div>
                    <div className="text-sm text-neutral-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
