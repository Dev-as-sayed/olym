"use client";

import { Product } from "@/types/product";
import ProductActions from "./ProductActions";
import ProductStatus from "./ProductStatus";
import Link from "next/link";
import Image from "next/image";
import { Package, DollarSign, Hash, Tag, Calendar } from "lucide-react";

interface Props {
  products: Product[];
  loading: boolean;
}

export default function ProductTable({ products, loading }: Props) {
  if (loading) {
    return (
      <div className="p-12">
        <div className="flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-center text-gray-600 dark:text-gray-400 mt-4">
          Loading products...
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <Package className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
          No products found
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Get started by creating your first product
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 dark:bg-gray-800/50">
          <tr>
            <th className="py-4 px-6 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                <Package size={16} />
                Product
              </div>
            </th>
            <th className="py-4 px-6 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                <Tag size={16} />
                Category
              </div>
            </th>
            <th className="py-4 px-6 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                <DollarSign size={16} />
                Price
              </div>
            </th>
            <th className="py-4 px-6 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                <Hash size={16} />
                Stock
              </div>
            </th>
            <th className="py-4 px-6 text-left">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                <Calendar size={16} />
                Status
              </div>
            </th>
            <th className="py-4 px-6 text-right">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                Actions
              </span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
          {products.map((product) => (
            <tr
              key={product.id}
              className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <td className="py-4 px-6">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {product.images?.[0]?.url ? (
                      <Image
                        src={product.images[0].url}
                        alt={product.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                      {product.slug}
                    </p>
                  </div>
                </Link>
              </td>
              <td className="py-4 px-6">
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                  {product.category?.name || "Uncategorized"}
                </span>
              </td>
              <td className="py-4 px-6">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    ${product.price.toFixed(2)}
                  </p>
                  {product.discount > 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      ${(product.price + product.discount).toFixed(2)}
                    </p>
                  )}
                </div>
              </td>
              <td className="py-4 px-6">
                <ProductStatus stock={product.stock} />
              </td>
              <td className="py-4 px-6">
                <div className="space-y-1">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Created: {new Date(product.createdAt).toLocaleDateString()}
                  </div>
                  {product.updatedAt && (
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      Updated:{" "}
                      {new Date(product.updatedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </td>
              <td className="py-4 px-6 text-right">
                <ProductActions product={product} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
