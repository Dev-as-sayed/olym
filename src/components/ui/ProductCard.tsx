// components/ProductCard.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Star, Tag, Truck, Zap } from "lucide-react";

interface ProductCardProps {
  product: {
    createdAt: string | number | Date;
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    discount: number;
    stock: number;
    status: string;
    category: {
      name: string;
      slug: string;
    };
    images: Array<{
      id: string;
      url: string;
    }>;
    reviews: Array<{
      rating: number;
    }>;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const calculateAverageRating = () => {
    if (!product.reviews || product.reviews.length === 0) return 0;
    const sum = product.reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / product.reviews.length;
  };

  const calculateDiscountedPrice = () => {
    return product.price * (1 - product.discount / 100);
  };

  const isNewArrival = () => {
    const createdAt = new Date(product.createdAt);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return createdAt > thirtyDaysAgo;
  };

  const getStockStatus = () => {
    if (product.stock === 0)
      return { text: "Out of Stock", color: "text-warning-500" };
    if (product.stock <= 10)
      return { text: "Low Stock", color: "text-warning-500" };
    return { text: "In Stock", color: "text-success-500" };
  };

  const averageRating = calculateAverageRating();
  const discountedPrice = calculateDiscountedPrice();
  const stockStatus = getStockStatus();
  const isNew = isNewArrival();

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-card border border-card-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-neutral-300 dark:hover:border-neutral-700">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          {product.images.length > 0 ? (
            <Image
              src={product.images[0].url}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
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
              <span className="bg-sale-gradient text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                <Tag size={12} />-{product.discount}%
              </span>
            )}
            {isNew && (
              <span className="badge-new text-xs font-semibold px-2 py-1 rounded-full">
                NEW
              </span>
            )}
            {product.stock > 50 && (
              <span className="badge-free-shipping text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                <Truck size={12} />
                Free Shipping
              </span>
            )}
          </div>

          {/* Quick Action Button */}
          <button className="absolute bottom-3 right-3 bg-primary-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary-600">
            <ShoppingBag size={20} />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <span className="text-xs text-neutral-500 dark:text-neutral-400 mb-1 block">
            {product.category.name}
          </span>

          {/* Product Name */}
          <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={14}
                  className={`${
                    star <= averageRating
                      ? "rating-star fill-current"
                      : "text-neutral-300 dark:text-neutral-700"
                  }`}
                  fill="currentColor"
                />
              ))}
            </div>
            <span className="text-xs text-neutral-500 dark:text-neutral-400 ml-1">
              ({product.reviews.length})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                ${discountedPrice.toFixed(2)}
              </span>
              {product.discount > 0 && (
                <span className="price-original text-sm">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <span className={`text-xs font-medium ${stockStatus.color}`}>
              {stockStatus.text}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
