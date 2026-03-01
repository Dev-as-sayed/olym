"use client";

import { useMemo } from "react";
import { useGetProductsQuery } from "@/store/api/productApi";
import ProductDisplay from "@/components/products/ProductDisplay";
import { Flame, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BestSelling() {
  const { data, isLoading } = useGetProductsQuery({
    page: 1,
    limit: 20,
    sort: "bestsellers", // if backend supports
  });

  const products = data?.products ?? [];

  const bestSellingProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];

    return products
      .map((product: any) => {
        const sold =
          product.soldCount ??
          product.orderCount ??
          product.reviews?.length ??
          Math.floor(2 * 50);

        return {
          ...product,
          bestScore: sold,
        };
      })
      .sort((a: any, b: any) => b.bestScore - a.bestScore)
      .slice(0, 8);
  }, [products]);

  if (!isLoading && bestSellingProducts.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
              <Flame className="text-orange-500" size={32} />
              Best Selling Products
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Customer favorites you don’t want to miss
            </p>
          </div>

          <Link
            href="/shop?sort=bestsellers"
            className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:underline"
          >
            View all
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Products */}
        <ProductDisplay
          products={bestSellingProducts}
          view="grid"
          isLoading={isLoading}
          showCategory={true}
          showStats={true}
          showActions={true}
        />
      </div>
    </section>
  );
}
